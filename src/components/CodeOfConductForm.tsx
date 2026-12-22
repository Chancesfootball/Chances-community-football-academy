"use client";

import { FormEvent, useState } from "react";
import { CODE_OF_CONDUCT_SECTIONS, PLAYER_AGES } from "@/lib/constants";

type FieldErrors = Record<string, string>;

const sectionFields = {
  commitment: "readCommitment",
  attendance: "readAttendance",
  behaviour: "readBehaviour",
  attitude: "readAttitude",
  teamwork: "readTeamwork",
  principles: "readPrinciples",
  respect: "readRespect",
  safety: "readSafety",
  talking: "readTalking",
  ifNotFollowed: "readIfNotFollowed",
} as const;

const sectionConfirmations = {
  commitment: "I have read the commitment section.",
  attendance: "I have read the attendance and punctuality section.",
  behaviour: "I have read the behaviour section.",
  attitude: "I have read the attitude section.",
  teamwork: "I have read the teamwork and respect section.",
  principles: "I have read the principles section.",
  respect: "I have read the respect and inclusion section.",
  safety: "I have read the safety section.",
  talking: "I have read the talking to us section.",
  ifNotFollowed: "I have read what happens if the code is not followed.",
} as const;

const emptyForm = {
  playerFullName: "",
  playerDob: "",
  playerAge: "",
  readCommitment: false,
  readAttendance: false,
  readBehaviour: false,
  readAttitude: false,
  readTeamwork: false,
  readPrinciples: false,
  readRespect: false,
  readSafety: false,
  readTalking: false,
  readIfNotFollowed: false,
  agreeToFollow: false,
  signatureName: "",
  guardianName: "",
  guardianRead: false,
  website: "",
};

export function CodeOfConductForm() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  function update<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess("");
    try {
      const response = await fetch("/api/interest/conduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          playerAge: form.playerAge ? Number(form.playerAge) : "",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.errors ?? { form: data.error ?? "Something went wrong." });
        return;
      }
      setSuccess(data.message);
      setForm(emptyForm);
    } catch {
      setErrors({ form: "We could not send the form. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="form-card">
        <p className="form-success" role="status">
          {success}
        </p>
      </div>
    );
  }

  return (
    <form className="form-card guardian-form" onSubmit={onSubmit} noValidate>
      <fieldset className="form-section">
        <legend>Player details</legend>
        <div className="form-grid two">
          <Field label="Player full name" error={errors.playerFullName} required>
            <input
              value={form.playerFullName}
              onChange={(e) => update("playerFullName", e.target.value)}
              required
            />
          </Field>
          <Field
            label="Date of birth"
            error={errors.playerDob}
            hint="Enter a date of birth or an age."
          >
            <input
              type="date"
              value={form.playerDob}
              onChange={(e) => update("playerDob", e.target.value)}
            />
          </Field>
          <Field label="Age" error={errors.playerAge} hint="Enter a date of birth or an age.">
            <select value={form.playerAge} onChange={(e) => update("playerAge", e.target.value)}>
              <option value="">Choose age</option>
              {PLAYER_AGES.map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>Please confirm</legend>
        {CODE_OF_CONDUCT_SECTIONS.map((section) => {
          const field = sectionFields[section.id];
          return (
            <Tick
              key={section.id}
              checked={form[field]}
              error={errors[field]}
              onChange={(checked) => update(field, checked)}
              label={sectionConfirmations[section.id]}
              required
            />
          );
        })}
        <Tick
          checked={form.agreeToFollow}
          error={errors.agreeToFollow}
          onChange={(checked) => update("agreeToFollow", checked)}
          label="I agree to follow this code of conduct."
          required
        />
        <Field
          label="Typed player name as signature"
          error={errors.signatureName}
          hint="The date and time of submission are recorded automatically."
          required
        >
          <input
            value={form.signatureName}
            onChange={(e) => update("signatureName", e.target.value)}
            required
          />
        </Field>
      </fieldset>

      <fieldset className="form-section">
        <legend>Parent or guardian</legend>
        <p className="muted">Optional. The player can complete this form without it.</p>
        <Field label="Parent or guardian name" error={errors.guardianName} hint="Optional">
          <input
            value={form.guardianName}
            onChange={(e) => update("guardianName", e.target.value)}
          />
        </Field>
        <Tick
          checked={form.guardianRead}
          error={errors.guardianRead}
          onChange={(checked) => update("guardianRead", checked)}
          label="A parent or guardian has also read this code of conduct."
        />
      </fieldset>

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </label>
      </div>

      {errors.form ? <p className="error">{errors.form}</p> : null}

      <button className="btn btn-gold" type="submit" disabled={submitting} style={{ width: "100%" }}>
        {submitting ? "Sending…" : "Submit code of conduct"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span>
        {label}
        {required ? " *" : ""}
      </span>
      {children}
      {hint ? <span className="muted" style={{ fontWeight: 500 }}>{hint}</span> : null}
      {error ? <span className="error">{error}</span> : null}
    </label>
  );
}

function Tick({
  checked,
  onChange,
  label,
  error,
  required,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div className="tick-row">
      <label className="consent">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          required={required}
        />
        <span>
          {label}
          {required ? " *" : ""}
        </span>
      </label>
      {error ? <p className="error">{error}</p> : null}
    </div>
  );
}
