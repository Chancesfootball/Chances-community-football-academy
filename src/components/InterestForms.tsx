"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ENQUIRY_TYPES,
  EXPERIENCE_LEVELS,
  PLAYER_AGES,
  SESSION_TIMES,
  SPONSOR_EXAMPLE_PACKAGES,
  SPONSOR_PACKAGES,
  VOLUNTEER_ROLES,
} from "@/lib/constants";

type FieldErrors = Record<string, string>;

const emptyPlayer = {
  parentName: "",
  email: "",
  phone: "",
  playerFirstName: "",
  playerAge: "",
  postcodeArea: "",
  preferredSessionTimes: [] as string[],
  experienceLevel: "",
  notes: "",
  consent: false,
  website: "",
};

const emptyReferrer = {
  name: "",
  organisationRole: "",
  email: "",
  phone: "",
  enquiryType: "",
  message: "",
  website: "",
};

const emptySponsor = {
  name: "",
  organisation: "",
  email: "",
  phone: "",
  packageType: "",
  blockCount: "",
  message: "",
  consent: false,
  website: "",
};

const emptyVolunteer = {
  name: "",
  email: "",
  phone: "",
  roleInterest: "",
  background: "",
  availability: "",
  consent: false,
  website: "",
};

export function InterestForms() {
  return (
    <div className="forms-stack">
      <section className="form-block" id="player-form" aria-labelledby="player-form-title">
        <h3 id="player-form-title">Player / Parent Interest Form</h3>
        <p className="muted">
          For parents and carers registering a player aged 12–16 for a free
          scholarship place.
        </p>
        <PlayerForm />
      </section>
      <section className="form-block" id="refer" aria-labelledby="referrer-form-title">
        <h3 id="referrer-form-title">Referrer Form</h3>
        <p className="muted">
          For schools, youth workers and anyone referring a player.
        </p>
        <ReferrerForm />
      </section>
    </div>
  );
}

export function SupportForms() {
  return (
    <div className="forms-stack">
      <section className="form-block" id="sponsor" aria-labelledby="sponsor-form-title">
        <h3 id="sponsor-form-title">Supporter / Sponsor Form</h3>
        <p className="muted">
          For people and organisations who want to fund a player&apos;s free
          scholarship place or support the academy financially.
        </p>
        <div className="package-grid">
          {SPONSOR_EXAMPLE_PACKAGES.map((item) => (
            <article className="package-card" key={item.title}>
              <p className="package-kicker">Example package · {item.price}</p>
              <h4>{item.title}</h4>
              <p className="muted">{item.summary}</p>
            </article>
          ))}
        </div>
        <p className="muted package-note">
          You can also sponsor multiple blocks, give general financial support,
          or talk to us about another package.
        </p>
        <SponsorForm />
      </section>
      <section className="form-block" id="volunteer" aria-labelledby="volunteer-form-title">
        <h3 id="volunteer-form-title">Volunteer Coach / Support Staff Form</h3>
        <p className="muted">
          For football coaches and other support staff who want to give their
          time.
        </p>
        <VolunteerForm />
      </section>
    </div>
  );
}

function PlayerForm() {
  const [form, setForm] = useState(emptyPlayer);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const times = useMemo(() => SESSION_TIMES, []);

  function updatePlayer<K extends keyof typeof emptyPlayer>(key: K, value: (typeof emptyPlayer)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key] && !current.form) return current;
      const next = { ...current };
      delete next[key];
      delete next.form;
      return next;
    });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess("");
    try {
      const response = await fetch("/api/interest/player", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          playerAge: Number(form.playerAge),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.errors ?? { form: data.error ?? "Something went wrong." });
        return;
      }
      setSuccess(data.message);
      setForm(emptyPlayer);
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
        <p className="muted" style={{ marginTop: 12 }}>
          If you need to add anything else, you can send another registration.
        </p>
        <button
          className="btn btn-dark"
          type="button"
          style={{ marginTop: 16 }}
          onClick={() => setSuccess("")}
        >
          Register another player
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-grid two">
        <Field
          label="Parent/guardian full name"
          error={errors.parentName}
          required
        >
          <input
            name="parentName"
            autoComplete="name"
            value={form.parentName}
            onChange={(e) => updatePlayer("parentName", e.target.value)}
            required
          />
        </Field>
        <Field label="Email address" error={errors.email} required>
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updatePlayer("email", e.target.value)}
            required
          />
        </Field>
        <Field label="Phone number" error={errors.phone} required>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updatePlayer("phone", e.target.value)}
            required
          />
        </Field>
        <Field label="Player's first name" error={errors.playerFirstName} required>
          <input
            name="playerFirstName"
            value={form.playerFirstName}
            onChange={(e) => updatePlayer("playerFirstName", e.target.value)}
            required
          />
        </Field>
        <Field label="Player's age" error={errors.playerAge} required>
          <select
            name="playerAge"
            value={form.playerAge}
            onChange={(e) => updatePlayer("playerAge", e.target.value)}
            required
          >
            <option value="">Choose age</option>
            {PLAYER_AGES.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Postcode area"
          error={errors.postcodeArea}
          hint="e.g. SE26, SE20, or nearby"
          required
        >
          <input
            name="postcodeArea"
            value={form.postcodeArea}
            onChange={(e) => updatePlayer("postcodeArea", e.target.value)}
            required
          />
        </Field>
      </div>

      <fieldset style={{ border: 0, padding: 0, margin: "16px 0 0" }}>
        <legend className="field-label">Preferred session time</legend>
        <div className="choice-grid">
          {times.map((time) => (
            <label className="choice" key={time}>
              <input
                type="checkbox"
                checked={form.preferredSessionTimes.includes(time)}
                onChange={(e) => {
                  const next = e.target.checked
                    ? [...form.preferredSessionTimes, time]
                    : form.preferredSessionTimes.filter((item) => item !== time);
                  setForm({ ...form, preferredSessionTimes: next });
                }}
              />
              {time}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-grid" style={{ marginTop: 16 }}>
        <Field label="Football experience level" error={errors.experienceLevel}>
          <select
            name="experienceLevel"
            value={form.experienceLevel}
            onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
          >
            <option value="">Optional</option>
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </Field>
        <Field
          label="Anything we should know"
          hint="Optional — medical notes, accessibility, or anything else that helps us coach safely."
        >
          <textarea
            name="notes"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </Field>
      </div>

      <label className="consent" style={{ marginTop: 16 }}>
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => updatePlayer("consent", e.target.checked)}
          required
        />
        <span>
          I&apos;m happy for Chances Community Football Academy to contact me about
          upcoming 3-month blocks
        </span>
      </label>
      {errors.consent ? <p className="error">{errors.consent}</p> : null}

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </label>
      </div>

      {errors.form ? <p className="error">{errors.form}</p> : null}

      <button className="btn btn-gold" type="submit" disabled={submitting} style={{ marginTop: 18, width: "100%" }}>
        {submitting ? "Sending…" : "Register interest"}
      </button>
      <p className="muted" style={{ marginTop: 12, fontSize: "0.9rem" }}>
        We only use these details to contact you about the academy. Scholarship
        places and sessions are free.
      </p>
    </form>
  );
}

function ReferrerForm() {
  const [form, setForm] = useState(emptyReferrer);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess("");
    try {
      const response = await fetch("/api/interest/referrer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.errors ?? { form: data.error ?? "Something went wrong." });
        return;
      }
      setSuccess(data.message);
      setForm(emptyReferrer);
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
        <button
          className="btn btn-dark"
          type="button"
          style={{ marginTop: 16 }}
          onClick={() => setSuccess("")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-grid two">
        <Field label="Name" error={errors.name} required>
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </Field>
        <Field
          label="Organisation / role"
          hint="e.g. School, Youth Worker, Club"
        >
          <input
            name="organisationRole"
            value={form.organisationRole}
            onChange={(e) => setForm({ ...form, organisationRole: e.target.value })}
          />
        </Field>
        <Field label="Email" error={errors.email} required>
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Field>
        <Field label="Phone" error={errors.phone} hint="Optional">
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </Field>
      </div>
      <div className="form-grid" style={{ marginTop: 14 }}>
        <Field label="Type of enquiry" error={errors.enquiryType} required>
          <select
            name="enquiryType"
            value={form.enquiryType}
            onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
            required
          >
            <option value="">Choose one</option>
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Message" error={errors.message} required>
          <textarea
            name="message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />
        </Field>
      </div>

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </label>
      </div>

      {errors.form ? <p className="error">{errors.form}</p> : null}

      <button className="btn btn-gold" type="submit" disabled={submitting} style={{ marginTop: 18, width: "100%" }}>
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function SponsorForm() {
  const [form, setForm] = useState(emptySponsor);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess("");
    try {
      const response = await fetch("/api/interest/sponsor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          blockCount: form.blockCount ? Number(form.blockCount) : "",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.errors ?? { form: data.error ?? "Something went wrong." });
        return;
      }
      setSuccess(data.message);
      setForm(emptySponsor);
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
        <button
          className="btn btn-dark"
          type="button"
          style={{ marginTop: 16 }}
          onClick={() => setSuccess("")}
        >
          Send another support enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-grid two">
        <Field label="Name" error={errors.name} required>
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </Field>
        <Field label="Organisation" hint="Optional">
          <input
            name="organisation"
            value={form.organisation}
            onChange={(e) => setForm({ ...form, organisation: e.target.value })}
          />
        </Field>
        <Field label="Email" error={errors.email} required>
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Field>
        <Field label="Phone" error={errors.phone} hint="Optional">
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </Field>
      </div>
      <div className="form-grid" style={{ marginTop: 14 }}>
        <Field label="How would you like to support?" error={errors.packageType} required>
          <select
            name="packageType"
            value={form.packageType}
            onChange={(e) => setForm({ ...form, packageType: e.target.value })}
            required
          >
            <option value="">Choose one</option>
            {SPONSOR_PACKAGES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
        {form.packageType === "Sponsor multiple blocks" ? (
          <Field
            label="How many 3-month blocks?"
            error={errors.blockCount}
            hint="Each block is £240 per player."
            required
          >
            <input
              name="blockCount"
              type="number"
              min={2}
              max={40}
              value={form.blockCount}
              onChange={(e) => setForm({ ...form, blockCount: e.target.value })}
              required
            />
          </Field>
        ) : null}
        <Field
          label="Message"
          error={errors.message}
          hint={
            form.packageType === "Discuss another package"
              ? "Tell us about the package you have in mind."
              : "Optional"
          }
          required={form.packageType === "Discuss another package"}
        >
          <textarea
            name="message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </Field>
      </div>

      <label className="consent" style={{ marginTop: 16 }}>
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          required
        />
        <span>
          I&apos;m happy for Chances Community Football Academy to contact me about
          supporting the academy
        </span>
      </label>
      {errors.consent ? <p className="error">{errors.consent}</p> : null}

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </label>
      </div>

      {errors.form ? <p className="error">{errors.form}</p> : null}

      <button className="btn btn-gold" type="submit" disabled={submitting} style={{ marginTop: 18, width: "100%" }}>
        {submitting ? "Sending…" : "Register support interest"}
      </button>
    </form>
  );
}

function VolunteerForm() {
  const [form, setForm] = useState(emptyVolunteer);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess("");
    try {
      const response = await fetch("/api/interest/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrors(data.errors ?? { form: data.error ?? "Something went wrong." });
        return;
      }
      setSuccess(data.message);
      setForm(emptyVolunteer);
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
        <button
          className="btn btn-dark"
          type="button"
          style={{ marginTop: 16 }}
          onClick={() => setSuccess("")}
        >
          Send another volunteer enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-grid two">
        <Field label="Name" error={errors.name} required>
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </Field>
        <Field label="Email" error={errors.email} required>
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Field>
        <Field label="Phone" error={errors.phone} hint="Optional">
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </Field>
        <Field label="Role / interest" error={errors.roleInterest} required>
          <select
            name="roleInterest"
            value={form.roleInterest}
            onChange={(e) => setForm({ ...form, roleInterest: e.target.value })}
            required
          >
            <option value="">Choose one</option>
            {VOLUNTEER_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <div className="form-grid" style={{ marginTop: 14 }}>
        <Field
          label="Brief background / notes"
          hint="Optional — coaching experience, admin help, or anything else you can offer."
        >
          <textarea
            name="background"
            value={form.background}
            onChange={(e) => setForm({ ...form, background: e.target.value })}
          />
        </Field>
        <Field label="Availability" error={errors.availability} required>
          <textarea
            name="availability"
            value={form.availability}
            onChange={(e) => setForm({ ...form, availability: e.target.value })}
            required
          />
        </Field>
      </div>

      <label className="consent" style={{ marginTop: 16 }}>
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          required
        />
        <span>
          I&apos;m happy for Chances Community Football Academy to contact me about
          volunteering
        </span>
      </label>
      {errors.consent ? <p className="error">{errors.consent}</p> : null}

      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </label>
      </div>

      {errors.form ? <p className="error">{errors.form}</p> : null}

      <button className="btn btn-gold" type="submit" disabled={submitting} style={{ marginTop: 18, width: "100%" }}>
        {submitting ? "Sending…" : "Register volunteer interest"}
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
