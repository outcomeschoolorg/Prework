import { useEffect, useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from '../features/auth/authSlice';

export default function ProtectedRoute({ children, redirectTo = '/register' }) {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const startedProfileCheck = useRef(false);

  useEffect(() => {
    if (!startedProfileCheck.current) {
      startedProfileCheck.current = true;
      dispatch(fetchProfile());
    }
  }, [dispatch]);

  if (token === null) return null;
  if (!token) return <Navigate to={redirectTo} replace />;
  return children;
}
