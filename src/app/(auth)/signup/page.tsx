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
import {signUpWithEmail, signInWithGoogle, signInWithApple} from "@/components/auth/firebase_auth/firebase_auth";

const METER_COLORS = ["#E3E9E7", "#D92D20", "#F5B547", "#7CCB8B", "#16A34A"];
const METER_LABELS = ["", "Weak", "Fair", "Good", "Strong"];

function passwordMessage(pw: string) {
  if (!pw) return "Create a password.";
  const ok = pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
  return ok ? "" : "Use at least 8 characters with a letter and a number.";
}

function passwordScore(pw: string) {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}


export default function SignUpPage() {
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authErr, setAuthErr] = useState("");

  async function run(fn: () => Promise<unknown>, fallback: string) {
    if (loading) return;
    setAuthErr("");
    setLoading(true);
    try {
      await fn();
      router.push("/profile");
    } catch (error) {
      console.error(error);
      const code = (error as { code?: string })?.code;
      setAuthErr(
        code === "auth/email-already-in-use"
          ? "An account with this email already exists. Try logging in."
          : code === "auth/popup-closed-by-user"
            ? ""
            : fallback,
      );
      setLoading(false);
    }
  }
  const handleSignUpWithEmail = (email: string, password: string) =>
    run(() => signUpWithEmail(email, password), "We couldn’t create your account. Please try again.");
  const handleSignUpWithGoogle = () =>
    run(() => signInWithGoogle(true), "We couldn’t sign you up with Google. Please try again.");
  const handleSignUpWithApple = () =>
    run(() => signInWithApple(true), "We couldn’t sign you up with Apple. Please try again.");

  const score = passwordScore(pw);
  const meterColor = score <= 1 ? "#B42318" : score === 2 ? "#8A4B00" : "#0F6B32";

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setTried(true);
    if (emailMessage(email) || passwordMessage(pw) || !agree) return;
    handleSignUpWithEmail(email.trim(), pw);
  }

  return (
    <AuthShell lead="Create a Holdflight account and put your first AI agents to work today — no setup headaches.">
      <form className="form" onSubmit={submit} noValidate>
        <header className="form__head">
          <span className="eyebrow">Get started</span>
          <h1 className="form__title">Create your account</h1>
          <p className="form__sub">Set up your workspace in a couple of minutes.</p>
        </header>
        <div className="form__fields">
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            error={tried ? emailMessage(email) : ""}
            onChange={(e) => setEmail(e.target.value)}
          />
          <PasswordField
            autoComplete="new-password"
            placeholder="Create a password"
            value={pw}
            error={(tried && passwordMessage(pw)) || authErr}
            onChange={(e) => setPw(e.target.value)}
            below={
              <>
                <span className="meter" aria-hidden="true">
                  {[1, 2, 3, 4].map((i) => (
                    <span key={i} style={{ background: i <= score ? METER_COLORS[score] : undefined }} />
                  ))}
                </span>
                <span className="field__hint">
                  <span>Use 8+ characters with a letter and a number.</span>
                  <span style={{ fontWeight: 600, color: meterColor }}>{METER_LABELS[score]}</span>
                </span>
              </>
            }
          />
          <div className="field">
            <Checkbox checked={agree} onChange={setAgree} invalid={tried && !agree}>
              I agree to the <Link href="#">Terms of use</Link> and the{" "}
              <Link href="#">Privacy policy</Link>
            </Checkbox>
            {tried && !agree && (
              <span role="alert" className="field__error">
                Please accept the terms to continue.
              </span>
            )}
          </div>
          <SubmitButton loading={loading}>{loading ? "Creating account…" : "Create account"}</SubmitButton>
          <SocialButtons onGoogle={handleSignUpWithGoogle} onApple={handleSignUpWithApple} disabled={loading} />
        </div>
        <p className="form__switch">
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </form>
    </AuthShell>
  );
}
