import SectionTitle from '../components/SectionTitle';

const traits = [
  'Curiosity',
  'Grit + resilience',
  'Critical thinking',
  'Attention to detail',
  'Growth mindset + coachability',
];

export default function MindsetPage() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Outcome School Mindset" subtitle="Trait-focused view from assessment context" />
      <div className="card">
        <p className="text-sm text-slate-700">
          This page summarizes the mindset dimensions used across the provided assessment and is intended as a companion to the 200-question flow.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {traits.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="mt-4 text-xs text-amber-700">
          Note: automatic text extraction from the `Decoding_The_Outcome_School_Mindset.pdf` was not available in this environment,
          so this section is implemented as a trait companion page tied to the assessment dimensions.
        </p>
      </div>
    </div>
  );
}
