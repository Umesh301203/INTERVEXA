import { Route, Routes } from 'react-router-dom';
import { GuestRoute, ProtectedRoute } from './components/auth/ProtectedRoute';
import { PublicLayout } from './components/layout/PublicLayout';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminQuestionsPage } from './pages/admin/AdminQuestionsPage';
import { AdminStreamsPage } from './pages/admin/AdminStreamsPage';
import { AdminSubjectsPage } from './pages/admin/AdminSubjectsPage';
import { AdminTopicsPage } from './pages/admin/AdminTopicsPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { HomePage } from './pages/HomePage';
import { InterviewResultPage } from './pages/interview/InterviewResultPage';
import { InterviewSetupPage } from './pages/interview/InterviewSetupPage';
import { McqInterviewPage } from './pages/interview/McqInterviewPage';
import { TextInterviewPage } from './pages/interview/TextInterviewPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { RegisterPage } from './pages/RegisterPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { AnalyticsPage } from './pages/student/AnalyticsPage';
import { InterviewHistoryPage } from './pages/student/InterviewHistoryPage';
import { PremiumPage } from './pages/student/PremiumPage';
import { ProfilePage } from './pages/student/ProfilePage';
import { ResumePage } from './pages/student/ResumePage';

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />

        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/register"
          element={
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <GuestRoute>
              <ForgotPasswordPage />
            </GuestRoute>
          }
        />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <InterviewHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <AnalyticsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resume"
        element={
          <ProtectedRoute>
            <ResumePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/premium"
        element={
          <ProtectedRoute>
            <PremiumPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/interview/setup"
        element={
          <ProtectedRoute>
            <InterviewSetupPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interview/mcq/:id"
        element={
          <ProtectedRoute>
            <McqInterviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interview/text/:id"
        element={
          <ProtectedRoute>
            <TextInterviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interview/result/:id"
        element={
          <ProtectedRoute>
            <InterviewResultPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/streams"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminStreamsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/subjects"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminSubjectsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/topics"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminTopicsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/questions"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminQuestionsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
