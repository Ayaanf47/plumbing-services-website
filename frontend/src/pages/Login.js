import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import { useAuth } from "../auth/AuthContext";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const redirectTo = useMemo(() => {
    const from = location.state?.from?.pathname;
    return typeof from === "string" && from.trim() ? from : "/";
  }, [location.state]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const next = {};
    const e = email.trim();
    if (!e) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(e)) next.email = "Please enter a valid email.";

    if (!password) next.password = "Password is required.";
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
      await login({ email, password });
      setStatus({ type: "success", message: "Welcome back. Redirecting..." });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setStatus({
        type: "error",
        message: err instanceof Error ? err.message : "Login failed. Please try again.",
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
          <h1 className="auth-card__title">Sign in</h1>
          <p className="auth-card__subtitle">
            Access your bookings and manage your profile securely.
          </p>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          <FormField
            id="login-email"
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
            id="login-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
            autoComplete="current-password"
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
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <p className="auth-form__meta">
            New here? <Link to="/register">Create an account</Link>
          </p>

          <div className="auth-form__hint" aria-label="Admin credentials hint">
            <p className="auth-form__hint-title">Admin demo access</p>
            <p className="auth-form__hint-text">
              Email: <code>admin@clearflow.com</code> · Password: <code>Admin@123</code>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Login;

