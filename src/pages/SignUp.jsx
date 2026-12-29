import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { UserPlus } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import Field from "../components/Field";
import useAuth from "../hooks/useAuth";
import "../styles/forms.css";

function SignUp() {
  const { user, signUp } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  // Signing up logs the user in, then sends them where they wanted to go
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
    if (formData.name.trim().length < 2) newErrors.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim()))
      newErrors.email = "Please enter a valid email address.";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";
    if (formData.confirmPassword !== formData.password)
      newErrors.confirmPassword = "Passwords do not match.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = signUp(formData);
    if (!result.ok) setFormError(result.error);
  };

  const inputClass = (name) => (errors[name] ? "input input--error" : "input");

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join FindIt and help reunite people with their things."
    >
      {formError && (
        <p className="form-alert" role="alert">
          {formError}
        </p>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <Field label="Full name" htmlFor="name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            className={inputClass("name")}
            value={formData.name}
            onChange={handleChange}
          />
        </Field>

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
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
          />
        </Field>

        <Field label="Confirm password" htmlFor="confirmPassword" error={errors.confirmPassword}>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            className={inputClass("confirmPassword")}
            value={formData.confirmPassword}
            onChange={handleChange}
          />
        </Field>

        <button type="submit" className="btn btn--primary btn--lg">
          <UserPlus size={18} />
          <span>Create account</span>
        </button>
      </form>

      <p className="auth-switch">
        Already have an account?{" "}
        <Link to="/login" state={location.state}>
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default SignUp;