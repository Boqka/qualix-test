import { Navigate, Route, Routes } from 'react-router-dom';
import { RequestsListPage } from '@/pages/RequestsListPage';
import { CreateRequestPage } from '@/pages/CreateRequestPage';
import { RequestDetailPage } from '@/pages/RequestDetailPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/requests" replace />} />
      <Route path="/requests" element={<RequestsListPage />} />
      <Route path="/requests/new" element={<CreateRequestPage />} />
      <Route path="/requests/:id" element={<RequestDetailPage />} />
      <Route path="*" element={<Navigate to="/requests" replace />} />
    </Routes>
  );
}
