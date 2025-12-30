import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

/**
 * ProtectedRoute Component
 * 
 * This component protects routes that require authentication.
 * If user is not logged in, redirects to login page.
 * If user is logged in, shows the protected content.
 */
export default function ProtectedRoute({ children }) {
  // Get authentication status from context
  const { isAuthenticated } = useAuth();

  // If not authenticated, redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If authenticated, show the protected content
  return children;
}

