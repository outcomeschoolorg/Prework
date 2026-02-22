const cleanText = (text) =>
  text
    .replace(/\\222/g, "'")
    .replace(/\\226/g, '-')
    .replace(/\\177/g, '|')
    .replace(/\s+/g, ' ')
    .trim();

export const parseAssessmentQuestions = (rawText) => {
  const stopMarker = 'Answer Key & Scoring Reference';
  const trimmedRaw = rawText.includes(stopMarker) ? rawText.split(stopMarker)[0] : rawText;
  const lines = trimmedRaw
    .split('\n')
    .map((line) => cleanText(line))
    .filter((line) => line && !line.startsWith('Page '));

  const questions = [];
  let current = null;
  let currentOption = null;

  const pushCurrent = () => {
    if (current && current.options?.A && current.options?.B && current.options?.C && current.options?.D) {
      questions.push(current);
    }
  };

  for (const line of lines) {
    if (/^\d+\.\s*\(.+\)/.test(line)) {
      pushCurrent();
      const match = line.match(/^(\d+)\.\s*\(([^)]+)\)\s*(.+)$/);
      if (!match) continue;
      current = {
        number: Number(match[1]),
        trait: match[2],
        prompt: match[3],
        options: {},
      };
      currentOption = null;
      continue;
    }

    const optionMatch = line.match(/^([A-D])\.\s*(.+)$/);
    if (optionMatch && current) {
      current.options[optionMatch[1]] = optionMatch[2];
      currentOption = optionMatch[1];
      continue;
    }

    if (current) {
      if (currentOption) {
        current.options[currentOption] = `${current.options[currentOption]} ${line}`.trim();
      } else {
        current.prompt = `${current.prompt} ${line}`.trim();
      }
    }
  }

  pushCurrent();
  return questions
    .filter((q) => q.number >= 1 && q.number <= 200)
    .sort((a, b) => a.number - b.number);
};

export const parseAssessmentScoreMap = (rawText) => {
  const stopMarker = 'Answer Key & Scoring Reference';
  if (!rawText.includes(stopMarker)) return {};

  const scoreSection = rawText.split(stopMarker)[1] || '';
  const cleaned = scoreSection
    .replace(/Page\s+\d+/g, ' ')
    .replace(/Q#/g, ' ')
    .replace(/\s+/g, ' ');

  const scoreMap = {};
  const pattern = /(\d{1,3})\s+([A-Za-z+\s&-]+?)\s+([ABCD])\s+([0-3])\s+([0-3])\s+([0-3])\s+([0-3])/g;
  let match = pattern.exec(cleaned);

  while (match) {
    const qNo = Number(match[1]);
    if (qNo >= 1 && qNo <= 200) {
      scoreMap[qNo] = {
        A: Number(match[4]),
        B: Number(match[5]),
        C: Number(match[6]),
        D: Number(match[7]),
      };
    }
    match = pattern.exec(cleaned);
  }

  return scoreMap;
};

const textScore = (optionText = '') => {
  const text = optionText.toLowerCase();
  if (text.includes('avoid') || text.includes('give up') || text.includes('unless it\'s required')) return 0;
  if (text.includes('wait for someone') || text.includes('until someone')) return 0;
  if (text.includes('follow a guide') || text.includes('step-by-step') || text.includes('minimum')) return 2;
  if (text.includes('explore') || text.includes('experiment') || text.includes('reflect') || text.includes('iterate')) return 3;
  return 1;
};

export const computeAssessmentSummary = (questions = [], answers = {}, scoreMap = {}, passPercent = 65) => {
  const safeAnswers = answers || {};
  const totals = {};
  const questionCounts = {};

  questions.forEach((q) => {
    if (!totals[q.trait]) totals[q.trait] = { score: 0, answered: 0 };
    questionCounts[q.trait] = (questionCounts[q.trait] || 0) + 1;

    const picked = safeAnswers[q.number];
    const score = picked ? (scoreMap[q.number]?.[picked] ?? textScore(q.options[picked])) : 0;
    totals[q.trait].score += score;
    if (picked) totals[q.trait].answered += 1;
  });

  const byTrait = Object.entries(totals)
    .map(([trait, value]) => {
      const maxScore = (questionCounts[trait] || 0) * 3;
      const percent = maxScore ? (value.score / maxScore) * 100 : 0;
      return {
        trait,
        obtained: value.score,
        maxScore,
        percent: Number(percent.toFixed(2)),
        passed: percent >= passPercent,
        answered: value.answered,
      };
    })
    .sort((a, b) => b.percent - a.percent);

  const totalAnswered = Object.keys(safeAnswers).length;
  const totalPossible = questions.length * 3;
  const totalScore = byTrait.reduce((acc, row) => acc + row.obtained, 0);
  const overallPercent = totalPossible ? (totalScore / totalPossible) * 100 : 0;

  return {
    totalAnswered,
    completion: questions.length ? Math.round((totalAnswered / questions.length) * 100) : 0,
    totalScore,
    totalPossible,
    overallPercent: Number(overallPercent.toFixed(2)),
    overallPassed: byTrait.length > 0 && byTrait.every((row) => row.passed),
    byTrait,
  };
};
