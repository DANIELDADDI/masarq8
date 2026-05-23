// src/components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';
import authApi from '../apiClaude/authApi.js';

export default function ProtectedRoute({ children, requiredRole = null }) {
      const isAuthenticated = authApi.isAuthenticated();
      const user = authApi.getStoredUser();

      if (!isAuthenticated) {
            return <Navigate to="/login" replace />;
      }

      if (requiredRole && user?.user_type !== requiredRole) {
            return <Navigate to="/unauthorized" replace />;
      }

      return children;
}
