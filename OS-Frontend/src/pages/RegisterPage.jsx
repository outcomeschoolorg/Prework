import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../features/auth/authSlice';
import StatusMessage from '../components/StatusMessage';
import SectionTitle from '../components/SectionTitle';

const initial = {
  fullName: '',
  email: '',
  password: '',
  role: 'student',
  education: '',
  job: '',
  hobbies: '',
  currentGoal: '',
  futureGoals: '',
  position: '',
};

export default function RegisterPage() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState(initial);

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser({ ...form, role: 'student' }));
    if (registerUser.fulfilled.match(result)) {
      setSuccess('Registration successful');
      setForm(initial);
    }
  };

  return (
    <div className="card">
      <SectionTitle title="Create Student Account" subtitle="Required before starting the assessment test" />
      <StatusMessage error={error} success={success} />
      <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-2">
        <input className="input" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input className="input" value="student" disabled />
        <input className="input" placeholder="Education" value={form.education} onChange={(e) => setForm({ ...form, education: e.target.value })} />
        <input className="input" placeholder="Job" value={form.job} onChange={(e) => setForm({ ...form, job: e.target.value })} />
        <input className="input" placeholder="Hobbies" value={form.hobbies} onChange={(e) => setForm({ ...form, hobbies: e.target.value })} />
        <input className="input" placeholder="Position" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
        <input className="input md:col-span-2" placeholder="Current goal" value={form.currentGoal} onChange={(e) => setForm({ ...form, currentGoal: e.target.value })} />
        <input className="input md:col-span-2" placeholder="Future goals" value={form.futureGoals} onChange={(e) => setForm({ ...form, futureGoals: e.target.value })} />
        <button disabled={loading} className="btn-primary md:col-span-2">
          {loading ? 'Submitting...' : 'Create account'}
        </button>
      </form>
    </div>
  );
}
