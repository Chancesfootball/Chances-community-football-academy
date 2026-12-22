"use client";

import { FormEvent, useState } from "react";
import {
  CONTINUE_CHOICES,
  GOAL_OUTCOMES,
  PLAYER_AGES,
  PLAYER_RATING_QUESTIONS,
  PLAYER_RATING_SCALE,
} from "@/lib/constants";

type FieldErrors = Record<string, string>;
type Mode = "start" | "end";

const ratingDefaults = Object.fromEntries(
  PLAYER_RATING_QUESTIONS.map((question) => [question.id, ""])
) as Record<(typeof PLAYER_RATING_QUESTIONS)[number]["id"], string>;

const emptyStart = {
  playerFullName: "",
  playerDob: "",
  playerAge: "",
  blockName: "",
  favouritePosition: "",
  favouriteTeamOrPlayer: "",
  timePlayed: "",
  enjoys: "",
  wantsToImprove: "",
  goals: "",
  interestsOutside: "",
  coachesNote: "",
  website: "",
  ...ratingDefaults,
};

const emptyEnd = {
  playerFullName: "",
  playerDob: "",
  playerAge: "",
  blockName: "",
  improvedMost: "",
  enjoyed: "",
  reachedGoals: "",
  workOnNext: "",
  sessionsHelped: "",
  wantsToContinue: "",
  feedback: "",
  website: "",
  ...ratingDefaults,
};

export function PlayerProgressForm({ mode }: { mode: Mode }) {
  const [form, setForm] = useState(mode === "start" ? emptyStart : emptyEnd);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  function update(key: string, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors({});
    setSuccess("");
    try {
      const response = await fetch(mode === "start" ? "/api/interest/start" : "/api/interest/end", {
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
      setForm(mode === "start" ? emptyStart : emptyEnd);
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
        <legend>About you</legend>
        <div className="form-grid two">
          <Field label="Full name" error={errors.playerFullName} required>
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
          <Field
            label="3-month block"
            error={errors.blockName}
            hint="Write the block name the academy gave you, so we can match your start and end forms."
            required
          >
            <input
              value={form.blockName}
              onChange={(e) => update("blockName", e.target.value)}
              required
            />
          </Field>
        </div>
      </fieldset>

      {mode === "start" ? (
        <fieldset className="form-section">
          <legend>Getting to know you</legend>
          <Field label="Favourite position" error={errors.favouritePosition} required>
            <input
              value={"favouritePosition" in form ? form.favouritePosition : ""}
              onChange={(e) => update("favouritePosition", e.target.value)}
              required
            />
          </Field>
          <Field label="Favourite team or player" error={errors.favouriteTeamOrPlayer} required>
            <input
              value={"favouriteTeamOrPlayer" in form ? form.favouriteTeamOrPlayer : ""}
              onChange={(e) => update("favouriteTeamOrPlayer", e.target.value)}
              required
            />
          </Field>
          <Field label="How long have you played football?" error={errors.timePlayed} required>
            <input
              value={"timePlayed" in form ? form.timePlayed : ""}
              onChange={(e) => update("timePlayed", e.target.value)}
              required
            />
          </Field>
          <Field label="What do you enjoy about football?" error={errors.enjoys} required>
            <textarea
              value={"enjoys" in form ? form.enjoys : ""}
              onChange={(e) => update("enjoys", e.target.value)}
              required
            />
          </Field>
          <Field label="What do you want to improve?" error={errors.wantsToImprove} required>
            <textarea
              value={"wantsToImprove" in form ? form.wantsToImprove : ""}
              onChange={(e) => update("wantsToImprove", e.target.value)}
              required
            />
          </Field>
          <Field label="What are your goals for this block?" error={errors.goals} required>
            <textarea
              value={"goals" in form ? form.goals : ""}
              onChange={(e) => update("goals", e.target.value)}
              required
            />
          </Field>
          <Field label="Interests outside football" error={errors.interestsOutside} hint="Optional">
            <textarea
              value={"interestsOutside" in form ? form.interestsOutside : ""}
              onChange={(e) => update("interestsOutside", e.target.value)}
            />
          </Field>
        </fieldset>
      ) : null}

      <fieldset className="form-section">
        <legend>How you see yourself now</legend>
        <p className="muted">
          Choose a score from 1 to 5 for each one. 1 means just starting. 5 means really strong.
          Use the same scores at the start and at the end, so we can see what has changed.
        </p>
        {PLAYER_RATING_QUESTIONS.map((question) => (
          <fieldset className="rating-block" key={question.id}>
            <legend>
              {question.label} *
            </legend>
            <div className="rating-options">
              {PLAYER_RATING_SCALE.map((option) => (
                <label key={option.value}>
                  <input
                    type="radio"
                    name={question.id}
                    value={option.value}
                    checked={form[question.id] === String(option.value)}
                    onChange={() => update(question.id, String(option.value))}
                    required
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
            {errors[question.id] ? <p className="error">{errors[question.id]}</p> : null}
          </fieldset>
        ))}
      </fieldset>

      {mode === "start" ? (
        <fieldset className="form-section">
          <legend>Anything else</legend>
          <Field
            label="Anything you would like coaches to know"
            error={errors.coachesNote}
            hint="Optional"
          >
            <textarea
              value={"coachesNote" in form ? form.coachesNote : ""}
              onChange={(e) => update("coachesNote", e.target.value)}
            />
          </Field>
        </fieldset>
      ) : (
        <fieldset className="form-section">
          <legend>Looking back on the block</legend>
          <Field label="What did you improve most?" error={errors.improvedMost} required>
            <textarea
              value={"improvedMost" in form ? form.improvedMost : ""}
              onChange={(e) => update("improvedMost", e.target.value)}
              required
            />
          </Field>
          <Field label="What did you enjoy?" error={errors.enjoyed} required>
            <textarea
              value={"enjoyed" in form ? form.enjoyed : ""}
              onChange={(e) => update("enjoyed", e.target.value)}
              required
            />
          </Field>
          <Choice
            label="Did you reach your goals?"
            name="reachedGoals"
            value={"reachedGoals" in form ? form.reachedGoals : ""}
            options={GOAL_OUTCOMES}
            error={errors.reachedGoals}
            onChange={(value) => update("reachedGoals", value)}
          />
          <Field label="What would you like to work on next?" error={errors.workOnNext} required>
            <textarea
              value={"workOnNext" in form ? form.workOnNext : ""}
              onChange={(e) => update("workOnNext", e.target.value)}
              required
            />
          </Field>
          <Field
            label="How did the sessions help you on and off the pitch?"
            error={errors.sessionsHelped}
            required
          >
            <textarea
              value={"sessionsHelped" in form ? form.sessionsHelped : ""}
              onChange={(e) => update("sessionsHelped", e.target.value)}
              required
            />
          </Field>
          <Choice
            label="Would you like to continue?"
            name="wantsToContinue"
            value={"wantsToContinue" in form ? form.wantsToContinue : ""}
            options={CONTINUE_CHOICES}
            error={errors.wantsToContinue}
            onChange={(value) => update("wantsToContinue", value)}
          />
          <Field label="Any other feedback" error={errors.feedback} hint="Optional">
            <textarea
              value={"feedback" in form ? form.feedback : ""}
              onChange={(e) => update("feedback", e.target.value)}
            />
          </Field>
        </fieldset>
      )}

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
        {submitting ? "Sending…" : mode === "start" ? "Submit start form" : "Submit end form"}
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

function Choice({
  label,
  name,
  value,
  options,
  error,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  options: readonly string[];
  error?: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="yes-no">
      <legend>{label} *</legend>
      <div className="choice-row">
        {options.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              required
            />
            <span>{option === "not sure" ? "Not sure" : option[0].toUpperCase() + option.slice(1)}</span>
          </label>
        ))}
      </div>
      {error ? <p className="error">{error}</p> : null}
    </fieldset>
  );
}
