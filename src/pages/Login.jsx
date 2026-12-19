import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../API/auth";
import SeoHead from "../components/SeoHead";
import { isSupabaseConfigured } from "../lib/supabase";

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await loginUser(email, password);
      onLogin(result.data.user.id);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Sign in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login">
      <SeoHead />
      <form className="login-card" onSubmit={onSubmit}>
        <img className="login-logo" src="/logo-lockup.png" alt="Adamou Engineers" />
        <p className="kicker">Content</p>
        <h1>Sign in</h1>
        <p>Use the Supabase user for this project. Accounts are created in Supabase.</p>
        {!isSupabaseConfigured ? (
          <p className="form-error">Supabase is not connected yet. Add the project URL and the publishable key first.</p>
        ) : null}
        <label>
          Email
          <input id="login-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Password
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error ? <p className="form-error">{error}</p> : null}
        <button className="btn btn-fill" type="submit" disabled={loading || !isSupabaseConfigured}>
          {loading ? "Signing in" : "Sign in"}
        </button>
        <Link className="text-link" to="/">
          Back to the site
        </Link>
      </form>
    </main>
  );
}
