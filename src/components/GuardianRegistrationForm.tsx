"use client";

import { FormEvent, useState } from "react";

type FieldErrors = Record<string, string>;

const emptyForm = {
  playerFullName: "",
  playerDob: "",
  playerAddress: "",
  playerPostcode: "",
  playerSchool: "",
  guardianFullName: "",
  guardianRelationship: "",
  guardianPhone: "",
  guardianEmail: "",
  guardianAddress: "",
  parentalResponsibility: false,
  secondGuardianName: "",
  secondGuardianRelationship: "",
  secondGuardianPhone: "",
  secondGuardianEmail: "",
  emergency1Name: "",
  emergency1Relationship: "",
  emergency1Phone: "",
  emergency2Name: "",
  emergency2Relationship: "",
  emergency2Phone: "",
  medicalConditions: "",
  medicalConditionsDetails: "",
  allergies: "",
  allergiesDetails: "",
  medication: "",
  medicationDetails: "",
  medicationBrought: "",
  asthmaInhaler: "",
  asthmaInhalerDetails: "",
  injuriesLast12Months: "",
  injuriesDetails: "",
  additionalNeeds: "",
  additionalNeedsDetails: "",
  firstAidConsent: false,
  travelHomeAlone: "",
  collectors: "",
  mustNotCollect: "",
  ifNobodyCollects: "",
  takePartConsent: false,
  photoVideoConsent: false,
  privacyRead: false,
  accuracyDeclaration: false,
  signatureName: "",
  website: "",
};

export function GuardianRegistrationForm() {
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
      const response = await fetch("/api/interest/guardian", {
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
        <legend>Player</legend>
        <div className="form-grid two">
          <Field label="Full name" error={errors.playerFullName} required>
            <input value={form.playerFullName} onChange={(e) => update("playerFullName", e.target.value)} required />
          </Field>
          <Field label="Date of birth" error={errors.playerDob} required>
            <input type="date" value={form.playerDob} onChange={(e) => update("playerDob", e.target.value)} required />
          </Field>
          <Field label="Home address" error={errors.playerAddress} required>
            <input value={form.playerAddress} onChange={(e) => update("playerAddress", e.target.value)} required />
          </Field>
          <Field label="Postcode" error={errors.playerPostcode} required>
            <input value={form.playerPostcode} onChange={(e) => update("playerPostcode", e.target.value)} required />
          </Field>
          <Field label="School" hint="Optional">
            <input value={form.playerSchool} onChange={(e) => update("playerSchool", e.target.value)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>Parent or guardian</legend>
        <div className="form-grid two">
          <Field label="Full name" error={errors.guardianFullName} required>
            <input value={form.guardianFullName} onChange={(e) => update("guardianFullName", e.target.value)} required />
          </Field>
          <Field label="Relationship to the player" error={errors.guardianRelationship} required>
            <input value={form.guardianRelationship} onChange={(e) => update("guardianRelationship", e.target.value)} required />
          </Field>
          <Field label="Phone" error={errors.guardianPhone} required>
            <input type="tel" value={form.guardianPhone} onChange={(e) => update("guardianPhone", e.target.value)} required />
          </Field>
          <Field label="Email" error={errors.guardianEmail} required>
            <input type="email" value={form.guardianEmail} onChange={(e) => update("guardianEmail", e.target.value)} required />
          </Field>
          <Field label="Address, if different from the player's" hint="Optional">
            <input value={form.guardianAddress} onChange={(e) => update("guardianAddress", e.target.value)} />
          </Field>
        </div>
        <Tick
          checked={form.parentalResponsibility}
          error={errors.parentalResponsibility}
          onChange={(checked) => update("parentalResponsibility", checked)}
          label="I confirm that I have parental responsibility for this player."
          required
        />
        <h3 className="form-subhead">Second parent or guardian</h3>
        <p className="muted">Optional. Leave blank if not needed.</p>
        <div className="form-grid two">
          <Field label="Name" error={errors.secondGuardianName}>
            <input value={form.secondGuardianName} onChange={(e) => update("secondGuardianName", e.target.value)} />
          </Field>
          <Field label="Relationship" error={errors.secondGuardianRelationship}>
            <input value={form.secondGuardianRelationship} onChange={(e) => update("secondGuardianRelationship", e.target.value)} />
          </Field>
          <Field label="Phone" error={errors.secondGuardianPhone}>
            <input type="tel" value={form.secondGuardianPhone} onChange={(e) => update("secondGuardianPhone", e.target.value)} />
          </Field>
          <Field label="Email" error={errors.secondGuardianEmail}>
            <input type="email" value={form.secondGuardianEmail} onChange={(e) => update("secondGuardianEmail", e.target.value)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>Emergency contacts</legend>
        <h3 className="form-subhead">First contact</h3>
        <div className="form-grid two">
          <Field label="Name" error={errors.emergency1Name} required>
            <input value={form.emergency1Name} onChange={(e) => update("emergency1Name", e.target.value)} required />
          </Field>
          <Field label="Relationship to the player" error={errors.emergency1Relationship} required>
            <input value={form.emergency1Relationship} onChange={(e) => update("emergency1Relationship", e.target.value)} required />
          </Field>
          <Field label="Phone number" error={errors.emergency1Phone} required>
            <input type="tel" value={form.emergency1Phone} onChange={(e) => update("emergency1Phone", e.target.value)} required />
          </Field>
        </div>
        <h3 className="form-subhead">Second contact</h3>
        <p className="muted">Optional. Leave blank if not needed.</p>
        <div className="form-grid two">
          <Field label="Name" error={errors.emergency2Name}>
            <input value={form.emergency2Name} onChange={(e) => update("emergency2Name", e.target.value)} />
          </Field>
          <Field label="Relationship to the player" error={errors.emergency2Relationship}>
            <input value={form.emergency2Relationship} onChange={(e) => update("emergency2Relationship", e.target.value)} />
          </Field>
          <Field label="Phone number" error={errors.emergency2Phone}>
            <input type="tel" value={form.emergency2Phone} onChange={(e) => update("emergency2Phone", e.target.value)} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="form-section">
        <legend>Health and safety</legend>
        <YesNoDetails
          legend="Medical conditions"
          name="medicalConditions"
          value={form.medicalConditions}
          details={form.medicalConditionsDetails}
          error={errors.medicalConditions}
          detailsError={errors.medicalConditionsDetails}
          onValue={(value) => update("medicalConditions", value)}
          onDetails={(value) => update("medicalConditionsDetails", value)}
        />
        <YesNoDetails
          legend="Allergies"
          name="allergies"
          value={form.allergies}
          details={form.allergiesDetails}
          error={errors.allergies}
          detailsError={errors.allergiesDetails}
          onValue={(value) => update("allergies", value)}
          onDetails={(value) => update("allergiesDetails", value)}
        />
        <YesNoDetails
          legend="Medication"
          name="medication"
          value={form.medication}
          details={form.medicationDetails}
          error={errors.medication}
          detailsError={errors.medicationDetails}
          onValue={(value) => update("medication", value)}
          onDetails={(value) => update("medicationDetails", value)}
        />
        {form.medication === "yes" ? (
          <YesNo
            legend="Does the player bring this medication to sessions?"
            name="medicationBrought"
            value={form.medicationBrought}
            error={errors.medicationBrought}
            onValue={(value) => update("medicationBrought", value)}
          />
        ) : null}
        <YesNoDetails
          legend="Asthma or an inhaler"
          name="asthmaInhaler"
          value={form.asthmaInhaler}
          details={form.asthmaInhalerDetails}
          error={errors.asthmaInhaler}
          detailsError={errors.asthmaInhalerDetails}
          onValue={(value) => update("asthmaInhaler", value)}
          onDetails={(value) => update("asthmaInhalerDetails", value)}
        />
        <YesNoDetails
          legend="Injuries in the last 12 months"
          name="injuriesLast12Months"
          value={form.injuriesLast12Months}
          details={form.injuriesDetails}
          error={errors.injuriesLast12Months}
          detailsError={errors.injuriesDetails}
          onValue={(value) => update("injuriesLast12Months", value)}
          onDetails={(value) => update("injuriesDetails", value)}
        />
        <YesNoDetails
          legend="Disabilities, additional needs, or anything else that would help support the player"
          name="additionalNeeds"
          value={form.additionalNeeds}
          details={form.additionalNeedsDetails}
          error={errors.additionalNeeds}
          detailsError={errors.additionalNeedsDetails}
          onValue={(value) => update("additionalNeeds", value)}
          onDetails={(value) => update("additionalNeedsDetails", value)}
        />
        <Tick
          checked={form.firstAidConsent}
          error={errors.firstAidConsent}
          onChange={(checked) => update("firstAidConsent", checked)}
          label="I give permission for first aid to be given and for emergency services to be contacted if needed."
          required
        />
      </fieldset>

      <fieldset className="form-section">
        <legend>Getting home and collection</legend>
        <YesNo
          legend="Is the player allowed to travel home alone?"
          name="travelHomeAlone"
          value={form.travelHomeAlone}
          error={errors.travelHomeAlone}
          onValue={(value) => update("travelHomeAlone", value)}
        />
        <Field
          label="Names of people allowed to collect the player"
          error={errors.collectors}
          hint="Required if the player is not allowed to travel home alone."
          required={form.travelHomeAlone === "no"}
        >
          <textarea
            value={form.collectors}
            onChange={(e) => update("collectors", e.target.value)}
            required={form.travelHomeAlone === "no"}
          />
        </Field>
        <Field label="Anyone who must not collect them" hint="Optional">
          <textarea value={form.mustNotCollect} onChange={(e) => update("mustNotCollect", e.target.value)} />
        </Field>
        <Field label="What to do if nobody arrives to collect them" hint="Optional">
          <textarea value={form.ifNobodyCollects} onChange={(e) => update("ifNobodyCollects", e.target.value)} />
        </Field>
      </fieldset>

      <fieldset className="form-section">
        <legend>Permissions</legend>
        <Tick
          checked={form.takePartConsent}
          error={errors.takePartConsent}
          onChange={(checked) => update("takePartConsent", checked)}
          label="I give permission for the player to take part."
          required
        />
        <Tick
          checked={form.photoVideoConsent}
          onChange={(checked) => update("photoVideoConsent", checked)}
          label="I give permission for photos and videos of the player to be used by the academy. Saying no does not affect the player's place."
        />
        <Tick
          checked={form.privacyRead}
          error={errors.privacyRead}
          onChange={(checked) => update("privacyRead", checked)}
          label={
            <>
              I confirm that I have read the <a href="/privacy">privacy notice</a>.
            </>
          }
          required
        />
        <Tick
          checked={form.accuracyDeclaration}
          error={errors.accuracyDeclaration}
          onChange={(checked) => update("accuracyDeclaration", checked)}
          label="I declare that the details in this form are accurate."
          required
        />
        <Field
          label="Typed full name as signature"
          error={errors.signatureName}
          hint="The date and time of submission are recorded automatically."
          required
        >
          <input value={form.signatureName} onChange={(e) => update("signatureName", e.target.value)} required />
        </Field>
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

      <button className="btn btn-gold" type="submit" disabled={submitting} style={{ marginTop: 18, width: "100%" }}>
        {submitting ? "Sending…" : "Submit registration"}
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
  label: React.ReactNode;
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

function YesNo({
  legend,
  name,
  value,
  error,
  onValue,
}: {
  legend: string;
  name: string;
  value: string;
  error?: string;
  onValue: (value: string) => void;
}) {
  return (
    <fieldset className="yes-no">
      <legend>{legend} *</legend>
      <div className="choice-grid">
        {["yes", "no"].map((option) => (
          <label className="choice" key={option}>
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => onValue(option)}
            />
            {option === "yes" ? "Yes" : "No"}
          </label>
        ))}
      </div>
      {error ? <p className="error">{error}</p> : null}
    </fieldset>
  );
}

function YesNoDetails({
  legend,
  name,
  value,
  details,
  error,
  detailsError,
  onValue,
  onDetails,
}: {
  legend: string;
  name: string;
  value: string;
  details: string;
  error?: string;
  detailsError?: string;
  onValue: (value: string) => void;
  onDetails: (value: string) => void;
}) {
  return (
    <div className="health-block">
      <YesNo legend={legend} name={name} value={value} error={error} onValue={onValue} />
      <Field
        label="Details"
        error={detailsError}
        hint='If none, choose No and write "none".'
        required={value === "yes"}
      >
        <textarea value={details} onChange={(e) => onDetails(e.target.value)} />
      </Field>
    </div>
  );
}
