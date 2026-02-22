import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearFormStatus, submitCareerQuizForm } from '../features/outreach/outreachSlice';
import SectionTitle from '../components/SectionTitle';
import StatusMessage from '../components/StatusMessage';

const initial = {
  fullName: '',
  email: '',
  phoneNumber: '',
  challenge: '',
  goal: '',
  techComfort: '',
  timeCommitment: '',
  idealJob: '',
  age: 'yes',
};

export default function CareerQuizPage() {
  const dispatch = useDispatch();
  const { error, formStatus } = useSelector((state) => state.outreach);
  const [form, setForm] = useState(initial);

  const onSubmit = async (e) => {
    e.preventDefault();
    await dispatch(submitCareerQuizForm(form));
  };

  return (
    <div className="card">
      <SectionTitle title="Career Quiz" subtitle="Integrated with /CareerQuiz endpoint" />
      <StatusMessage error={error} success={formStatus} />
      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
        <input className="input" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Phone number" value={form.phoneNumber} onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} />
        <input className="input" placeholder="Biggest challenge" value={form.challenge} onChange={(e) => setForm({ ...form, challenge: e.target.value })} />
        <input className="input" placeholder="Primary goal" value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} />
        <input className="input" placeholder="Tech comfort" value={form.techComfort} onChange={(e) => setForm({ ...form, techComfort: e.target.value })} />
        <input className="input" placeholder="Weekly time commitment" value={form.timeCommitment} onChange={(e) => setForm({ ...form, timeCommitment: e.target.value })} />
        <input className="input" placeholder="Ideal job" value={form.idealJob} onChange={(e) => setForm({ ...form, idealJob: e.target.value })} />
        <select className="input" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })}>
          <option value="yes">Above 18 (yes)</option>
          <option value="no">Below 18 (no)</option>
        </select>
        <div className="flex gap-2 md:col-span-2">
          <button className="btn-primary" type="submit">Submit career quiz</button>
          <button className="btn-secondary" type="button" onClick={() => { setForm(initial); dispatch(clearFormStatus()); }}>Reset</button>
        </div>
      </form>
    </div>
  );
}
