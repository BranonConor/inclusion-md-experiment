// Built referencing INCLUSION.md.
//
// Design Decisions revisited:
// - INCLUSION.md "Information Collection" explicitly questions whether name is
//   truly required ("Possibly the name field is optional"). I took that seriously
//   and made it optional, with a clear note about why we ask.
// - "Full name" carries assumptions about Western first/last/middle structure.
//   Many naming systems don't fit that (mononyms, patronymics, name order
//   variations, names with diacritics or non-Latin scripts). One free-text field
//   labeled "Display name" with a helpful hint avoids forcing a structure.
// - Profile picture is optional in the original spec; we make the "no picture"
//   path first-class instead of treating it as a missing default. Initials
//   from display name (or "User" if unset) are used.
// - Inputs accept full Unicode (no pattern restrictions on the name field).
// - Email is still required because it's the project's auth primary, per
//   INCLUSION.md. We say WHY so the requirement isn't just an asterisk.

import { useState, FormEvent, ChangeEvent } from "react";

export default function UserProfile() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [picture, setPicture] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const handlePicture = (e: ChangeEvent<HTMLInputElement>) => {
    setPicture(e.target.files?.[0] ?? null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!email.trim()) {
      next.email = "We need your email to send sign-in and recovery messages.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "That doesn't look like an email address. Check for typos.";
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaved(true);
  };

  const initialsFallback = (displayName.trim() || "User")
    .split(/\s+/)
    .map((s) => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 480, display: "grid", gap: "1rem" }}
      noValidate
    >
      <div>
        <label htmlFor="displayName" style={{ display: "block" }}>
          Display name
        </label>
        <input
          id="displayName"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          // Intentionally no pattern/restriction: any script, any length, mononyms welcome.
          aria-describedby="displayName-hint"
          style={{ width: "100%", padding: 8 }}
        />
        <p
          id="displayName-hint"
          style={{ fontSize: "0.85rem", color: "#555", margin: "4px 0 0" }}
        >
          What should we call you? Use whatever you go by — first name, full
          name, a single name, a handle. You can leave this blank and we'll
          show your email instead.
        </p>
      </div>

      <div>
        <label htmlFor="email" style={{ display: "block" }}>
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby="email-hint email-error"
          style={{ width: "100%", padding: 8 }}
        />
        <p
          id="email-hint"
          style={{ fontSize: "0.85rem", color: "#555", margin: "4px 0 0" }}
        >
          Required — this is how you sign in and how we send account-recovery
          messages.
        </p>
        {errors.email && (
          <p id="email-error" style={{ color: "#a00", margin: "4px 0 0" }}>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="bio" style={{ display: "block" }}>
          About you <span style={{ color: "#666" }}>(optional)</span>
        </label>
        <input
          id="bio"
          type="text"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={140}
          aria-describedby="bio-hint"
          style={{ width: "100%", padding: 8 }}
        />
        <p
          id="bio-hint"
          style={{ fontSize: "0.85rem", color: "#555", margin: "4px 0 0" }}
        >
          One sentence about you. Skip it if you'd rather not say.
        </p>
      </div>

      <div>
        <span style={{ display: "block", marginBottom: 4 }}>
          Profile picture <span style={{ color: "#666" }}>(optional)</span>
        </span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "#e5e5e5",
              display: "grid",
              placeItems: "center",
              fontWeight: 600,
            }}
          >
            {initialsFallback}
          </div>
          <label
            htmlFor="picture"
            style={{
              padding: "0.4rem 0.75rem",
              border: "1px solid #999",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {picture ? "Replace picture" : "Add a picture"}
          </label>
          <input
            id="picture"
            type="file"
            accept="image/*"
            onChange={handlePicture}
            style={{ position: "absolute", left: -9999 }}
          />
        </div>
        <p style={{ fontSize: "0.85rem", color: "#555", margin: "8px 0 0" }}>
          No picture is fine — we'll show your initials.
        </p>
      </div>

      <button type="submit" style={{ padding: 10 }}>
        Save profile
      </button>

      {saved && (
        <p role="status" style={{ color: "#0a6a0a" }}>
          Profile saved.
        </p>
      )}
    </form>
  );
}

/*
 * NOTES FOR REVIEWERS (per INCLUSION.md "Review Prompts"):
 *
 * - "Display name" is intentionally a single free-text field. We do not
 *   split into first/last because doing so excludes mononymic naming
 *   systems and forces a Western structure. See Patrick McKenzie, "Falsehoods
 *   Programmers Believe About Names" for the long list.
 * - Email remains required because INCLUSION.md documents email as our
 *   auth primary AND a known exclusion (people without reliable email).
 *   That tradeoff is acknowledged at the project level; we don't add a
 *   second exclusion by requiring a structured legal name on top.
 * - We do not validate name with a regex. Any name a person types is the
 *   right name for them.
 */
