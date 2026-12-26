import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import { AuthProvider, useAuth } from './lib/auth';
import { Layout } from './components/Layout';
import { Spinner } from './components/ui';
import Login from './pages/Login';

// Each page is its own download, fetched the first time it is opened (the login screen loads straight away)
const LiveReport = lazy(() => import('./pages/LiveReport'));
const ReportDetail = lazy(() => import('./pages/ReportDetail'));
const WhatsApp = lazy(() => import('./pages/WhatsApp'));
const ScheduleSettings = lazy(() => import('./pages/Schedule'));
const Motivation = lazy(() => import('./pages/Motivation'));
const DeliveryLogs = lazy(() => import('./pages/DeliveryLogs'));
const Employees = lazy(() => import('./pages/Employees'));
const Payments = lazy(() => import('./pages/Payments'));

function Gate() {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center"><Spinner label="Loading…" /></div>;
  if (!user) return <Login />;
  return (
    <Suspense fallback={<div className="grid min-h-[40vh] place-items-center"><Spinner label="Loading…" /></div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/live" replace />} />
          <Route path="live" element={<LiveReport />} />
          <Route path="reports/:id" element={<ReportDetail />} />
          <Route path="whatsapp" element={<WhatsApp />} />
          <Route path="schedule" element={<ScheduleSettings />} />
          <Route path="motivation" element={<Motivation />} />
          <Route path="employees" element={<Employees />} />
          <Route path="payments" element={<Payments />} />
          <Route path="logs" element={<DeliveryLogs />} />
          <Route path="*" element={<Navigate to="/live" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Gate />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
