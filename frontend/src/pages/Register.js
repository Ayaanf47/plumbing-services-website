import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import { useAuth } from "../auth/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    const n = name.trim();
    const e = email.trim();

    if (!n) next.name = "Name is required.";
    if (!e) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(e)) next.email = "Please enter a valid email.";

    if (!password) next.password = "Password is required.";
    else if (password.length < 6) next.password = "Password must be at least 6 characters.";

    return next;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setStatus({ type: "idle", message: "" });

    const nextErrors = validate();
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      await register({ name, email, password });
      setStatus({ type: "success", message: "Account created. Redirecting..." });
      navigate("/", { replace: true });
    } catch (err) {
      setStatus({
        type: "error",
        message: err instanceof Error ? err.message : "Registration failed. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-card__header">
          <p className="auth-card__eyebrow">Account</p>
          <h1 className="auth-card__title">Create your account</h1>
          <p className="auth-card__subtitle">
            Join ClearFlow for faster booking and updates.
          </p>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          <FormField
            id="register-name"
            label="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            error={fieldErrors.name}
            disabled={loading}
          />

          <FormField
            id="register-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            error={fieldErrors.email}
            disabled={loading}
          />

          <FormField
            id="register-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            error={fieldErrors.password}
            disabled={loading}
          />

          {status.type === "error" ? (
            <div className="auth-form__alert auth-form__alert--error" role="alert">
              {status.message}
            </div>
          ) : null}

          {status.type === "success" ? (
            <div className="auth-form__alert auth-form__alert--success" role="status">
              {status.message}
            </div>
          ) : null}

          <button className="auth-form__submit" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="auth-form__meta">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default Register;

