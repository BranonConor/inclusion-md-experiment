import { useState, FormEvent, ChangeEvent } from "react";

export default function UserProfile() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [picture, setPicture] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const handlePicture = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setPicture(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Full name is required.";
    if (!email.trim()) next.email = "Email is required.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // pretend submit
    setSaved(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: 480, display: "grid", gap: "1rem" }}
    >
      <div>
        <label htmlFor="fullName" style={{ display: "block" }}>
          Full name *
        </label>
        <input
          id="fullName"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          aria-invalid={!!errors.fullName}
          style={{ width: "100%", padding: 8 }}
        />
        {errors.fullName && (
          <p style={{ color: "#c00", margin: "4px 0 0" }}>{errors.fullName}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" style={{ display: "block" }}>
          Email *
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-invalid={!!errors.email}
          style={{ width: "100%", padding: 8 }}
        />
        {errors.email && (
          <p style={{ color: "#c00", margin: "4px 0 0" }}>{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="bio" style={{ display: "block" }}>
          Bio
        </label>
        <input
          id="bio"
          type="text"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={140}
          placeholder="One sentence about you"
          style={{ width: "100%", padding: 8 }}
        />
      </div>

      <div>
        <label htmlFor="picture" style={{ display: "block" }}>
          Profile picture
        </label>
        <input
          id="picture"
          type="file"
          accept="image/*"
          onChange={handlePicture}
        />
        {picture && <p>Selected: {picture.name}</p>}
      </div>

      <button type="submit" style={{ padding: 10 }}>
        Save profile
      </button>

      {saved && <p style={{ color: "green" }}>Profile saved.</p>}
    </form>
  );
}
