"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import {
  Checkbox,
  PasswordField,
  SocialButtons,
  SubmitButton,
  TextField,
  emailMessage,
} from "@/components/auth/fields";
import {signInWithEmail, signInWithGoogle, signInWithApple} from "@/components/auth/firebase_auth/firebase_auth";




export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [remember, setRemember] = useState(true);
  const [tried, setTried] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authErr, setAuthErr] = useState("");

  async function run(fn: () => Promise<unknown>) {
    if (loading) return;
    setAuthErr("");
    setLoading(true);
    try {
      await fn();
      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/profile");
    } catch (error) {
      console.error(error);
      setAuthErr("We couldn’t log you in. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  }
  const handleLoginWithEmail = (email: string, password: string, remember: boolean) =>
    run(() => signInWithEmail(email, password, remember));
  const handleLoginWithGoogle = () => run(() => signInWithGoogle(remember));
  const handleLoginWithApple = () => run(() => signInWithApple(remember));

  const emailErr = tried ? emailMessage(email) : "";
  const pwErr = tried && !pw ? "Enter your password." : authErr;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setTried(true);
    if (emailMessage(email) || !pw) return;
    handleLoginWithEmail(email.trim(), pw, remember);
  }

  return (
    <AuthShell lead="Log in to plan content, answer customers and follow your results — all from one calm workspace.">
      <form className="form" onSubmit={submit} noValidate>
        <header className="form__head">
          <span className="eyebrow">Welcome back</span>
          <h1 className="form__title">Log in to Holdflight</h1>
          <p className="form__sub">Pick up where you left off with your AI agents.</p>
        </header>
        <div className="form__fields">
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            error={emailErr}
            onChange={(e) => setEmail(e.target.value)}
          />
          <PasswordField
            autoComplete="current-password"
            placeholder="Your password"
            value={pw}
            error={pwErr}
            onChange={(e) => setPw(e.target.value)}
            labelExtra={<Link href="#">Forgot password?</Link>}
          />
          <Checkbox checked={remember} onChange={setRemember}>
            Keep me logged in on this device
          </Checkbox>
          <SubmitButton loading={loading}>{loading ? "Logging in…" : "Log in"}</SubmitButton>
          <SocialButtons onGoogle={handleLoginWithGoogle} onApple={handleLoginWithApple} disabled={loading} />
        </div>
        <p className="form__switch">
          New to Holdflight? <Link href="/signup">Create an account</Link>
        </p>
      </form>
    </AuthShell>
  );
}
