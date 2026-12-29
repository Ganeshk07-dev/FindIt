import { Link, useNavigate } from "react-router-dom";
import { LogIn, UserPlus, LogOut } from "lucide-react";
import useAuth from "../../hooks/useAuth";

function AuthButtons({ variant = "desktop", onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    if (onNavigate) onNavigate();
  };

  // Logged in: show the user's name and a Logout button
  if (user) {
    return (
      <div className={`auth-buttons auth-buttons--${variant}`}>
        <span className="user-chip">
          <span className="user-chip__avatar">{user.name.charAt(0).toUpperCase()}</span>
          <span className="user-chip__name">{user.name}</span>
        </span>
        <button type="button" className="btn btn--ghost" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    );
  }

  // Logged out: show Login and Sign Up
  return (
    <div className={`auth-buttons auth-buttons--${variant}`}>
      <Link to="/login" onClick={onNavigate} className="btn btn--ghost">
        <LogIn size={18} />
        <span>Login</span>
      </Link>

      <Link to="/signup" onClick={onNavigate} className="btn btn--primary">
        <UserPlus size={18} />
        <span>Sign Up</span>
      </Link>
    </div>
  );
}

export default AuthButtons;