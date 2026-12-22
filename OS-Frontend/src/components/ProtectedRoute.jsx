import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function ProtectedRoute({ children, redirectTo = '/register' }) {
  const token = useSelector((state) => state.auth.token);
  if (token === null) return null;
  if (!token) return <Navigate to={redirectTo} replace />;
  return children;
}
