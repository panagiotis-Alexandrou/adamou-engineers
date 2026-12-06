import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../API/auth";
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
      setError(err.message || "Η σύνδεση απέτυχε.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login">
      <form className="login-card" onSubmit={onSubmit}>
        <img className="login-logo" src="/logo-lockup.png" alt="Adamou Engineers" />
        <p className="kicker">Content desk</p>
        <h1>Σύνδεση</h1>
        <p>Χρησιμοποιήστε χρήστη Supabase για να επεξεργαστείτε τη σελίδα. Οι λογαριασμοί φτιάχνονται στο Supabase, όχι εδώ.</p>
        {!isSupabaseConfigured ? (
          <p className="form-error">Το Supabase δεν είναι συνδεδεμένο ακόμα. Βάλτε πρώτα το URL και το anon key στο περιβάλλον.</p>
        ) : null}
        <label>
          Email
          <input id="login-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Κωδικός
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
          {loading ? "Σύνδεση" : "Είσοδος στο γραφείο"}
        </button>
        <Link className="text-link" to="/">
          Πίσω στη σελίδα
        </Link>
      </form>
    </main>
  );
}
