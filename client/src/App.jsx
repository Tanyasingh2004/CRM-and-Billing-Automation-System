import { Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './stores/authStore.js';
import AppLayout from './components/layout/AppLayout.jsx';
import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ContactsPage from './pages/crm/ContactsPage.jsx';
import PipelinePage from './pages/crm/PipelinePage.jsx';
import ActivitiesPage from './pages/crm/ActivitiesPage.jsx';
import InvoicesPage from './pages/billing/InvoicesPage.jsx';
import SubscriptionsPage from './pages/billing/SubscriptionsPage.jsx';
import PlansPage from './pages/billing/PlansPage.jsx';
import QuotesPage from './pages/bridge/QuotesPage.jsx';
import UsersPage from './pages/admin/UsersPage.jsx';
import WorkflowsPage from './pages/admin/WorkflowsPage.jsx';
import AuditLogPage from './pages/admin/AuditLogPage.jsx';
import ToastContainer from './components/ui/ToastContainer.jsx';

function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/contacts" element={<ContactsPage />} />
                  <Route path="/pipeline" element={<PipelinePage />} />
                  <Route path="/activities" element={<ActivitiesPage />} />
                  <Route path="/invoices" element={<InvoicesPage />} />
                  <Route path="/subscriptions" element={<SubscriptionsPage />} />
                  <Route path="/plans" element={<PlansPage />} />
                  <Route path="/quotes" element={<QuotesPage />} />
                  <Route path="/users" element={<UsersPage />} />
                  <Route path="/workflows" element={<WorkflowsPage />} />
                  <Route path="/audit-log" element={<AuditLogPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </AppLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
      <ToastContainer />
    </>
  );
}
