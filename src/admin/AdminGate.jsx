import { Navigate } from 'react-router-dom';
import { isAdminAuthed } from '../lib/db';

export default function AdminGate({ children }) {
  if (!isAdminAuthed()) return <Navigate to="/admin/login" replace />;
  return children;
}
