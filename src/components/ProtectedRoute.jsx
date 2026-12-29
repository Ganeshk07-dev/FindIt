import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Logged out: redirect to /login and remember the page they wanted
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname, reason: "report" }}
      />
    );
  }

  return children;
}

export default ProtectedRoute;