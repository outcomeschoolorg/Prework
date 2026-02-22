import { Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import AssessmentPage from './pages/AssessmentPage';
import CareerQuizPage from './pages/CareerQuizPage';
import VolunteerPage from './pages/VolunteerPage';
import ContactPage from './pages/ContactPage';
import ContentPage from './pages/ContentPage';
import MindsetPage from './pages/MindsetPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/assessment"
          element={(
            <ProtectedRoute>
              <AssessmentPage />
            </ProtectedRoute>
          )}
        />
        <Route path="/career-quiz" element={<CareerQuizPage />} />
        <Route path="/volunteer" element={<VolunteerPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/content" element={<ContentPage />} />
        <Route path="/mindset" element={<MindsetPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute redirectTo="/login">
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AppShell>
  );
}
