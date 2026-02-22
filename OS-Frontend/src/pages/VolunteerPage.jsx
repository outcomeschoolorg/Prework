import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearFormStatus, submitVolunteerForm } from '../features/outreach/outreachSlice';
import SectionTitle from '../components/SectionTitle';
import StatusMessage from '../components/StatusMessage';

const initial = {
  fullName: '',
  preferredName: '',
  pronouns: '',
  email: '',
  volunteeringType: '',
  recommendedProgram: '',
  languages: '',
  expertise: '',
  portfolio: '',
};

export default function VolunteerPage() {
  const dispatch = useDispatch();
  const { error, formStatus } = useSelector((state) => state.outreach);
  const [form, setForm] = useState(initial);

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      languages: form.languages.split(',').map((v) => v.trim()).filter(Boolean),
      expertise: form.expertise.split(',').map((v) => v.trim()).filter(Boolean),
    };
    await dispatch(submitVolunteerForm(payload));
  };

  return (
    <div className="card">
      <SectionTitle title="Volunteer Application" subtitle="Integrated with /volunteers endpoint" />
      <StatusMessage error={error} success={formStatus} />
      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
        <input className="input" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <input className="input" placeholder="Preferred name" value={form.preferredName} onChange={(e) => setForm({ ...form, preferredName: e.target.value })} />
        <input className="input" placeholder="Pronouns" value={form.pronouns} onChange={(e) => setForm({ ...form, pronouns: e.target.value })} />
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Volunteering type" value={form.volunteeringType} onChange={(e) => setForm({ ...form, volunteeringType: e.target.value })} />
        <input className="input" placeholder="Recommended program" value={form.recommendedProgram} onChange={(e) => setForm({ ...form, recommendedProgram: e.target.value })} />
        <input className="input md:col-span-2" placeholder="Languages (comma separated)" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} />
        <input className="input md:col-span-2" placeholder="Expertise (comma separated)" value={form.expertise} onChange={(e) => setForm({ ...form, expertise: e.target.value })} />
        <input className="input md:col-span-2" placeholder="Portfolio URL" value={form.portfolio} onChange={(e) => setForm({ ...form, portfolio: e.target.value })} />
        <div className="flex gap-2 md:col-span-2">
          <button className="btn-primary" type="submit">Submit volunteer form</button>
          <button className="btn-secondary" type="button" onClick={() => { setForm(initial); dispatch(clearFormStatus()); }}>Reset</button>
        </div>
      </form>
    </div>
  );
}
