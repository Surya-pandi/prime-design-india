"use client";

import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { isSupabaseConfigured } from "../../lib/supabase/config";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      if (!isSupabaseConfigured()) throw new Error("Supabase credentials are not configured.");
      const { error: signInError } = await createClient().auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      router.push("/admin");
      router.refresh();
    } catch (submitError) {
      setError(submitError.message);
      setBusy(false);
    }
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-panel">
        <a href="/" className="admin-brand">
          <img src="/assets/images/logo-vector.png" alt="Prime Design India" />
        </a>
        <div className="admin-login-heading">
          <span className="admin-kicker">CONTENT ADMINISTRATION</span>
          <h1>Sign in</h1>
        </div>
        <form onSubmit={submit} className="admin-login-form">
          <label>
            <span>Email</span>
            <span className="admin-input-with-icon"><Mail size={17} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></span>
          </label>
          <label>
            <span>Password</span>
            <span className="admin-input-with-icon"><LockKeyhole size={17} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></span>
          </label>
          {error ? <p className="admin-alert admin-alert-error">{error}</p> : null}
          <button className="admin-primary-button" type="submit" disabled={busy}>
            {busy ? "Signing in..." : "Sign in"}<ArrowRight size={17} />
          </button>
        </form>
      </section>
    </main>
  );
}
