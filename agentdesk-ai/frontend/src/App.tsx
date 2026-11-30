import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import Login from './pages/Login';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Orders from './pages/Orders';
import Refunds from './pages/Refunds';
import Approvals from './pages/Approvals';
import AgentMonitor from './pages/AgentMonitor';
import Analytics from './pages/Analytics';
import Integrations from './pages/Integrations';
import Lab from './pages/Lab';
import type { ReactNode } from 'react';

function Guard({
  children,
  admin,
}: {
  children: ReactNode;
  admin?: boolean;
}) {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-10 text-sm text-slate-500">Loading session…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

function Guest({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              <Guest>
                <Login />
              </Guest>
            }
          />
          <Route
            element={
              <Guard>
                <AppLayout />
              </Guard>
            }
          >
            <Route path="/" element={<Home />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/refunds" element={<Refunds />} />
            <Route
              path="/approvals"
              element={
                <Guard admin>
                  <Approvals />
                </Guard>
              }
            />
            <Route
              path="/analytics"
              element={
                <Guard admin>
                  <Analytics />
                </Guard>
              }
            />
            <Route
              path="/monitor"
              element={
                <Guard admin>
                  <AgentMonitor />
                </Guard>
              }
            />
            <Route
              path="/integrations"
              element={
                <Guard admin>
                  <Integrations />
                </Guard>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
