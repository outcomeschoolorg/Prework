import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../features/auth/authSlice';
import StatusMessage from '../components/StatusMessage';
import SectionTitle from '../components/SectionTitle';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, loading, error } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    if (token) navigate('/admin');
  }, [token, navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    await dispatch(loginUser(form));
  };

  return (
    <div className="mx-auto max-w-lg card">
      <SectionTitle title="Login" subtitle="Student or admin login via /login endpoint" />
      <StatusMessage error={error} />
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button disabled={loading} className="btn-primary w-full">{loading ? 'Logging in...' : 'Login'}</button>
      </form>
      <p className="mt-3 text-sm text-slate-600">Need account? <Link className="text-brand-700" to="/register">Register</Link></p>
    </div>
  );
}
