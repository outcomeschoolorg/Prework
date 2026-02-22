import { useSelector } from 'react-redux';

export default function HomePage() {
  const { token, user } = useSelector((state) => state.auth);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="rounded-2xl bg-gradient-to-br from-brand-800 to-brand-900 px-8 py-16 text-center text-white shadow-lg">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Outcome School
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-100">
          Empowering the next generation of professionals through structured
          assessment, career guidance, and community engagement.
        </p>
        {token && (
          <p className="mt-6 text-sm text-brand-200">
            Welcome back, <span className="font-semibold text-white">{user?.fullName || user?.email}</span>. Use the navigation above to continue.
          </p>
        )}
      </section>

      {/* Value Propositions */}
      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: '📋',
            title: 'Prework Assessment',
            desc: 'A comprehensive 200-question evaluation covering key professional traits, administered under a timed 4-hour format.',
          },
          {
            icon: '🎯',
            title: 'Career Guidance',
            desc: 'Data-driven career quizzes and one-on-one mentorship designed to align your strengths with the right opportunities.',
          },
          {
            icon: '🤝',
            title: 'Community & Outreach',
            desc: 'Volunteer programs, events, and networking channels that connect students with industry professionals.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="card flex flex-col items-start gap-3"
          >
            <span className="text-3xl">{item.icon}</span>
            <h3 className="text-lg font-semibold text-slate-800">{item.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* How It Works */}
      <section className="card">
        <h2 className="text-xl font-bold text-slate-800">How It Works</h2>
        <ol className="mt-4 space-y-3 text-sm text-slate-700">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">1</span>
            <span><span className="font-semibold">Register</span> — Create your student account through the Register page.</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">2</span>
            <span><span className="font-semibold">Log In</span> — Sign in to access the assessment and all platform features.</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">3</span>
            <span><span className="font-semibold">Take the Assessment</span> — Complete the 200-question prework test within the 4-hour window.</span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">4</span>
            <span><span className="font-semibold">Review Results</span> — View your per-trait breakdown and overall score immediately upon submission.</span>
          </li>
        </ol>
      </section>

      {/* Footer Note */}
      <section className="text-center text-xs text-slate-400">
        <p>&copy; {new Date().getFullYear()} Outcome School. All rights reserved.</p>
      </section>
    </div>
  );
}
