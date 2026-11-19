import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../API/auth";
import BrandMark from "../components/BrandMark";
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
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login">
      <form className="login-card" onSubmit={onSubmit}>
        <BrandMark title="G. Adamou Engineers" />
        <p className="eyebrow">Content desk</p>
        <h1>Sign in</h1>
        <p>Use a Supabase user to edit the site. Accounts are created in the Supabase dashboard, not here.</p>
        {!isSupabaseConfigured ? (
          <p className="form-error">Supabase is not connected yet. Add the URL and anon key in the environment first.</p>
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
          {loading ? "Signing in" : "Enter the desk"}
        </button>
        <Link className="text-link" to="/">
          Back to the site
        </Link>
      </form>
    </main>
  );
}
