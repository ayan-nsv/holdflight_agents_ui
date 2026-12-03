"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

export function TextField({
  label,
  error,
  ...input
}: {
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="field">
      <span className="field__label">{label}</span>
      <input className="input" aria-label={label} aria-invalid={!!error} {...input} />
      {error && (
        <span role="alert" className="field__error">
          {error}
        </span>
      )}
    </div>
  );
}

export function PasswordField({
  error,
  labelExtra,
  below,
  ...input
}: {
  error?: string;
  labelExtra?: React.ReactNode;
  below?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <span className="field__label">
        Password
        {labelExtra}
      </span>
      <span className="field__pw">
        <input
          className="input input--pw"
          type={show ? "text" : "password"}
          aria-label="Password"
          aria-invalid={!!error}
          {...input}
        />
        <button
          type="button"
          className="icon-btn"
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          onClick={() => setShow((s) => !s)}
        >
          <Icon name={show ? "eyeOff" : "eye"} strokeWidth={1.9} />
        </button>
      </span>
      {error && (
        <span role="alert" className="field__error">
          {error}
        </span>
      )}
      {below}
    </div>
  );
}

export function Checkbox({
  checked,
  onChange,
  invalid,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  invalid?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      className={`check${invalid ? " check--error" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="check__box">
        <Icon name="check" size={12} strokeWidth={3.2} />
      </span>
      <span>{children}</span>
    </button>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" className="btn btn--primary" aria-busy={loading}>
      {loading && <Icon name="spinner" strokeWidth={2.6} className="spin" />}
      {children}
    </button>
  );
}

export function SocialButtons({
  onGoogle,
  onApple,
  disabled,
}: {
  onGoogle?: () => void;
  onApple?: () => void;
  disabled?: boolean;
} = {}) {
  return (
    <>
      <div className="divider">or</div>
      <div className="social">
        {(
          [
            ["G", "Google", onGoogle],
            ["A", "Apple", onApple],
          ] as const
        ).map(([m, n, fn]) => (
          <button key={n} type="button" className="btn-ghost" onClick={fn} disabled={disabled}>
            <span className="btn-ghost__mark">{m}</span>
            {n}
          </button>
        ))}
      </div>
    </>
  );
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function emailMessage(email: string) {
  if (!email.trim()) return "Enter your email address.";
  return EMAIL_RE.test(email.trim()) ? "" : "That doesn’t look like an email address.";
}
