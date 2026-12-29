import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { LogIn } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import useAuth from "../hooks/useAuth";
import "../styles/forms.css";

function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";
  const cameFromProtectedPage = Boolean(location.state?.from);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  // Logged in (already, or just now): go to the page they wanted
  if (user) return <Navigate to={redirectTo} replace />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim()))
      newErrors.email = "Please enter a valid email address.";
    if (!formData.password) newErrors.password = "Please enter your password.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = login(formData);
    if (!result.ok) setFormError(result.error);
  };

  const inputClass = (name) => (errors[name] ? "input input--error" : "input");

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to report and manage items.">
      {cameFromProtectedPage && (
        <p className="form-notice" role="status">
          Please log in to continue. You will be taken back to the page you were
          trying to open.
        </p>
      )}

      {formError && (
        <p className="form-alert" role="alert">
          {formError}
        </p>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            className={inputClass("email")}
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </Field>

        <Field label="Password" htmlFor="password" error={errors.password}>
          <input
            id="password"
            name="password"
            type="password"
            className={inputClass("password")}
            placeholder="Your password"
            value={formData.password}
            onChange={handleChange}
          />
        </Field>

        <button type="submit" className="btn btn--primary btn--lg">
          <LogIn size={18} />
          <span>Log in</span>
        </button>
      </form>

      <p className="auth-switch">
        New to FindIt?{" "}
        <Link to="/signup" state={location.state}>
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;