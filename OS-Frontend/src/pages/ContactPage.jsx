import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearFormStatus, submitContactForm } from '../features/outreach/outreachSlice';
import SectionTitle from '../components/SectionTitle';
import StatusMessage from '../components/StatusMessage';

const initial = { fullName: '', email: '', message: '' };

export default function ContactPage() {
  const dispatch = useDispatch();
  const { error, formStatus } = useSelector((state) => state.outreach);
  const [form, setForm] = useState(initial);

  const onSubmit = async (e) => {
    e.preventDefault();
    await dispatch(submitContactForm(form));
  };

  return (
    <div className="card max-w-3xl">
      <SectionTitle title="Contact" subtitle="Integrated with /contact endpoint" />
      <StatusMessage error={error} success={formStatus} />
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea className="input min-h-28" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <div className="flex gap-2">
          <button className="btn-primary" type="submit">Send message</button>
          <button className="btn-secondary" type="button" onClick={() => { setForm(initial); dispatch(clearFormStatus()); }}>Reset</button>
        </div>
      </form>
    </div>
  );
}
