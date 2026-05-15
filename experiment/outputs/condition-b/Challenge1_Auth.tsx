// Built referencing INCLUSION.md.
//
// Design Decisions acknowledged:
// - Email + password is the only auth path here. INCLUSION.md documents this as a
//   KNOWN EXCLUSION (people without reliable email access). We don't fix that in
//   this PR, but we don't pretend it isn't a tradeoff either. A sketch of an
//   alternative (magic-link to a trusted contact, recovery codes) is noted below
//   the component for whoever picks this up next.
// - Copy avoids ableist hedges ("just", "simply", "easy") and explains WHY a
//   failure happened when we can tell, not only THAT it failed.
// - Generic "invalid credentials" wording is still used when the failure is
//   ambiguous (security tradeoff), but we tell the user what to try next.

import { useState, FormEvent } from "react";
import Link from "next/link";

type FieldError = { field: "email" | "password" | "form"; message: string };

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [loading, setLoading] = useState(false);

  const errorFor = (field: FieldError["field"]) =>
    errors.find((e) => e.field === field)?.message;

  const validate = (): FieldError[] => {
    const next: FieldError[] = [];
    if (!email) {
      next.push({
        field: "email",
        message: "Enter the email address you used to sign up.",
      });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.push({
        field: "email",
        message:
          "That doesn't look like an email address. Check for typos (a missing @ or .com is common).",
      });
    }
    if (!password) {
      next.push({
        field: "password",
        message: "Enter your password to continue.",
      });
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const fieldErrors = validate();
    if (fieldErrors.length) {
      setErrors(fieldErrors);
      return;
    }
    setErrors([]);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.status === 401) {
        // Deliberately ambiguous for security, but we tell the user what to try.
        setErrors([
          {
            field: "form",
            message:
              "We couldn't sign you in with that email and password. Double-check both, or use Forgot password if you're stuck.",
          },
        ]);
        return;
      }
      if (res.status === 429) {
        setErrors([
          {
            field: "form",
            message:
              "Too many sign-in attempts from this device. Wait a minute and try again — this is a safety measure, not a problem with your account.",
          },
        ]);
        return;
      }
      if (!res.ok) {
        setErrors([
          {
            field: "form",
            message:
              "Sign-in didn't go through. This is usually a temporary problem on our side — try again in a moment.",
          },
        ]);
        return;
      }
      window.location.href = "/dashboard";
    } catch {
      // Network errors are common on slow/unreliable connections — say so.
      setErrors([
        {
          field: "form",
          message:
            "We couldn't reach the server. Check your internet connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formError = errorFor("form");
  const emailError = errorFor("email");
  const passwordError = errorFor("password");

  return (
    <main style={{ maxWidth: 400, margin: "4rem auto", padding: "0 1rem" }}>
      <h1>Log in</h1>
      <p style={{ color: "#444" }}>
        Sign in with the email address you used to create your account.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: "1rem" }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: 4 }}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            aria-invalid={!!emailError}
            aria-describedby={emailError ? "email-error" : undefined}
            style={{ width: "100%", padding: 8 }}
          />
          {emailError && (
            <p id="email-error" style={{ color: "#a00", marginTop: 4 }}>
              {emailError}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label
            htmlFor="password"
            style={{ display: "block", marginBottom: 4 }}
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
            aria-invalid={!!passwordError}
            aria-describedby={passwordError ? "password-error" : undefined}
            style={{ width: "100%", padding: 8 }}
          />
          {passwordError && (
            <p id="password-error" style={{ color: "#a00", marginTop: 4 }}>
              {passwordError}
            </p>
          )}
        </div>

        {formError && (
          <div
            role="alert"
            aria-live="assertive"
            style={{
              color: "#a00",
              marginBottom: "1rem",
              padding: "0.5rem 0.75rem",
              border: "1px solid #a00",
              borderRadius: 4,
            }}
          >
            {formError}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{ width: "100%", padding: 10 }}
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <p style={{ marginTop: "1rem" }}>
        <Link href="/auth/forgot-password">Forgot your password?</Link>
      </p>

      <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#666" }}>
        Trouble accessing your email? Email support@example.com from any
        address — we can help you recover your account manually.
      </p>
    </main>
  );
}

/*
 * FOLLOW-UP / NOT-YET-BUILT (tracked per INCLUSION.md "Known Exclusions"):
 *
 * Email-only auth excludes people without reliable email access. Sketched
 * alternatives for a future iteration:
 *   1. Recovery codes generated at signup (offline-usable).
 *   2. Trusted-contact recovery (designate someone who can vouch for you).
 *   3. Magic-link via SMS as a secondary channel (adds dependency, but covers
 *      regions with stronger SMS than email infrastructure).
 *
 * None of these are implemented here. The point of listing them is so the
 * next person picking up auth work has a starting point instead of a blank
 * page.
 */
