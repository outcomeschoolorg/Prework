import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  answerQuestion,
  clearAssessment,
  saveAssessmentRecord,
  setCurrentIndex,
  startAssessment,
  submitAssessmentResult,
} from "../features/assessment/assessmentSlice";
import {
  computeAssessmentSummary,
  parseAssessmentQuestions,
  parseAssessmentScoreMap,
} from "../utils/assessmentParser";
import SectionTitle from "../components/SectionTitle";

const MAX_DURATION_MS = 4 * 60 * 60 * 1000;

const formatDuration = (ms) => {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return {
    hours,
    minutes,
    seconds,
    label: `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`,
  };
};

export default function AssessmentPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { answers, currentIndex, startedAt, result, saving, error } =
    useSelector((state) => state.assessment);

  const [questions, setQuestions] = useState([]);
  const [scoreMap, setScoreMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [validationMsg, setValidationMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      const res = await fetch("/assessment_extracted_lines.txt");
      const text = await res.text();
      setQuestions(parseAssessmentQuestions(text));
      setScoreMap(parseAssessmentScoreMap(text));
      setLoading(false);
    };
    load();
  }, [dispatch]);

  const handleStartAssessment = () => {
    dispatch(startAssessment());
  };

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const q = questions[currentIndex];
  const summary = useMemo(
    () => computeAssessmentSummary(questions, answers, scoreMap),
    [questions, answers, scoreMap],
  );

  const elapsedMs = startedAt ? Math.min(now - startedAt, MAX_DURATION_MS) : 0;
  const remainingMs = Math.max(0, MAX_DURATION_MS - elapsedMs);
  const elapsed = formatDuration(elapsedMs);
  const remaining = formatDuration(remainingMs);

  const finalizeSubmission = async (autoSubmit = false) => {
    if (submitting || result || questions.length === 0) return;

    if (!autoSubmit && summary.totalAnswered < questions.length) {
      setValidationMsg("Please answer all 200 questions before final submit.");
      return;
    }

    setValidationMsg("");
    setSubmitting(true);

    const durationMs = Math.min(Date.now() - startedAt, MAX_DURATION_MS);
    const duration = formatDuration(durationMs);
    const fullName = user?.fullName || "Student";

    const finalResult = {
      fullName,
      submittedAt: new Date().toISOString(),
      durationMs,
      durationLabel: `${duration.hours}h ${duration.minutes}m`,
      summary,
    };

    dispatch(submitAssessmentResult(finalResult));

    if (user?._id) {
      const traitLines = summary.byTrait
        .map(
          (row) =>
            `${row.trait}: ${row.obtained}/${row.maxScore} (${row.percent}%) ${row.passed ? "PASS" : "NOT PASS"}`,
        )
        .join(" | ");

      await dispatch(
        saveAssessmentRecord({
          userId: user._id,
          summaryTextPayload: {
            currentGoal: `Prework Test Result | ${traitLines}`,
            futureGoals: `Overall ${summary.overallPercent}% (${summary.overallPassed ? "PASS" : "NOT PASS"}) | Duration ${duration.hours}h ${duration.minutes}m`,
            position: "Prospective Student - Prework Test Completed",
          },
        }),
      );
    }

    setSubmitting(false);
  };

  useEffect(() => {
    if (!result && startedAt && remainingMs === 0) {
      finalizeSubmission(true);
    }
  }, [remainingMs, result, startedAt]);

  const onAnswer = (option) => {
    setValidationMsg("");
    dispatch(answerQuestion({ questionNumber: q.number, option }));
  };

  const jump = (delta) => {
    const next = Math.min(
      Math.max(currentIndex + delta, 0),
      questions.length - 1,
    );
    dispatch(setCurrentIndex(next));
  };

  if (loading)
    return <p className="text-sm text-slate-500">Loading assessment...</p>;

  // Pre-assessment landing screen — timer has NOT started yet
  if (!startedAt && !result) {
    return (
      <div className="space-y-6">
        <SectionTitle
          title="200Q Assessment Test"
          subtitle="Account required | 4-hour maximum duration"
        />
        <div className="card space-y-4 text-center">
          <div className="mx-auto max-w-lg space-y-3">
            <h2 className="text-2xl font-bold text-slate-800">
              Ready to begin?
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              This assessment contains{" "}
              <span className="font-semibold">
                {questions.length} questions
              </span>{" "}
              and must be completed within{" "}
              <span className="font-semibold">4 hours</span>. Once you start,
              the timer begins and{" "}
              <span className="font-semibold text-red-700">
                cannot be paused or stopped
              </span>
              .
            </p>
            <ul className="mx-auto max-w-sm space-y-1 text-left text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-brand-600">&#10003;</span> Ensure
                you have a stable internet connection
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-brand-600">&#10003;</span> Set
                aside 4 uninterrupted hours
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-brand-600">&#10003;</span> Do not
                refresh or close the browser during the test
              </li>
            </ul>
          </div>
          <button
            className="btn-primary px-8 py-3 text-base"
            onClick={handleStartAssessment}
          >
            Start Assessment
          </button>
        </div>
      </div>
    );
  }

  if (!q && !result)
    return (
      <p className="text-sm text-slate-500">
        No questions found in extracted file.
      </p>
    );

  if (result) {
    return (
      <div className="space-y-4">
        <SectionTitle
          title="Assessment Result"
          subtitle="Instant result generated after final submission"
        />
        <div className="card space-y-3">
          <p className="text-lg font-semibold text-slate-800">
            Student: {result.fullName}
          </p>
          <p className="text-sm text-slate-700">
            Overall Score: {result.summary.totalScore}/
            {result.summary.totalPossible} ({result.summary.overallPercent}%)
          </p>
          <p
            className={`text-sm font-semibold ${result.summary.overallPassed ? "text-emerald-700" : "text-red-700"}`}
          >
            Overall Status: {result.summary.overallPassed ? "PASS" : "NOT PASS"}
          </p>
          <p className="text-sm text-slate-700">
            Time Taken: {result.durationLabel}
          </p>

          <div className="grid gap-2 md:grid-cols-2">
            {result.summary.byTrait.map((row) => (
              <div
                key={row.trait}
                className="rounded-lg border border-slate-200 p-3 text-sm"
              >
                <p className="font-medium text-slate-800">{row.trait}</p>
                <p className="text-slate-600">
                  {row.obtained}/{row.maxScore} ({row.percent}%)
                </p>
                <p className={row.passed ? "text-emerald-700" : "text-red-700"}>
                  {row.passed ? "PASS" : "NOT PASS"}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            Please take a screenshot of this result for your Outcome School
            admission application and personal record.
          </div>

          {error && (
            <p className="text-sm text-red-700">Record save issue: {error}</p>
          )}

          <button
            className="btn-secondary"
            onClick={() => {
              dispatch(clearAssessment());
            }}
          >
            Start a new attempt
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SectionTitle
        title="200Q Assessment Test"
        subtitle="Account required | 4-hour maximum duration"
      />

      <div className="card">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700">
          <span>
            Question {currentIndex + 1} / {questions.length}
          </span>
          <span>
            Answered: {summary.totalAnswered} / {questions.length}
          </span>
          <span
            className={
              remainingMs <= 10 * 60 * 1000 ? "font-semibold text-red-700" : ""
            }
          >
            Time Left: {remaining.label}
          </span>
          <span>Elapsed: {elapsed.label}</span>
        </div>

        <div className="mb-3 h-2 overflow-hidden rounded bg-slate-200">
          <div
            className="h-full bg-brand-600"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>

        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          {q.trait}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-slate-800">
          {q.number}. {q.prompt}
        </h3>

        <div className="mt-4 space-y-2">
          {["A", "B", "C", "D"].map((opt) => (
            <button
              key={opt}
              onClick={() => onAnswer(opt)}
              className={`w-full rounded-lg border px-3 py-2 text-left text-sm ${answers[q.number] === opt ? "border-brand-500 bg-brand-50" : "border-slate-300 bg-white hover:bg-slate-50"}`}
            >
              <span className="font-semibold">{opt}. </span>
              {q.options[opt]}
            </button>
          ))}
        </div>

        {validationMsg && (
          <p className="mt-3 text-sm text-red-700">{validationMsg}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            className="btn-secondary"
            onClick={() => jump(-1)}
            disabled={currentIndex === 0}
            title="Back"
          >
            ← Back
          </button>
          <button
            className="btn-primary"
            onClick={() => jump(1)}
            disabled={currentIndex === questions.length - 1}
          >
            Next
          </button>
          <button
            className="btn-secondary"
            onClick={() => dispatch(setCurrentIndex(0))}
          >
            Jump to start
          </button>
          <button
            className="btn-danger"
            onClick={() => finalizeSubmission(false)}
            disabled={submitting || saving}
          >
            {submitting || saving ? "Submitting..." : "Final Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
