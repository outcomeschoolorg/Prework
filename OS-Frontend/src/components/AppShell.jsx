import { useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, logout, logoutUser } from '../features/auth/authSlice';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Assessment', to: '/assessment' },
  { label: 'Career Quiz', to: '/career-quiz' },
  { label: 'Volunteer', to: '/volunteer' },
  { label: 'Contact', to: '/contact' },
  { label: 'Blogs & Events', to: '/content' },
  { label: 'Mindset', to: '/mindset' },
];

export default function AppShell({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((state) => state.auth);
  const profileCheckStarted = useRef(false);

  useEffect(() => {
    if (!profileCheckStarted.current) {
      profileCheckStarted.current = true;
      dispatch(fetchProfile(token));
    }
  }, [dispatch, token]);

  const onLogout = async () => {
    await dispatch(logoutUser());
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <Link className="text-lg font-semibold text-brand-800" to="/">
            prework.outcomeschool.org
          </Link>
          <nav className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm ${isActive ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-100'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {token && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm ${isActive ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-100'}`
                }
              >
                Admin
              </NavLink>
            )}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {token ? (
              <>
                <span className="text-sm text-slate-600">{user?.fullName || user?.email}</span>
                <button className="btn-secondary" onClick={onLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link className="btn-secondary" to="/register">Register</Link>
                <Link className="btn-primary" to="/login">Login</Link>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
    </div>
  );
}
