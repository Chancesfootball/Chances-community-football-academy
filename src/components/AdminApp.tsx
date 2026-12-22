"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { SUBMISSION_STATUSES } from "@/lib/constants";
import { AdminProgress, ratingSummary, type EndRow, type StartRow } from "./AdminProgress";

type PlayerRow = {
  id: number;
  created_at: string;
  status: string;
  parent_name: string;
  email: string;
  phone: string;
  player_first_name: string;
  player_age: number;
  postcode_area: string;
  preferred_session_times: string[];
  experience_level: string | null;
  notes: string | null;
};

type ReferrerRow = {
  id: number;
  created_at: string;
  status: string;
  name: string;
  organisation_role: string | null;
  email: string;
  phone: string | null;
  enquiry_type: string;
  message: string;
};

type SponsorRow = {
  id: number;
  created_at: string;
  status: string;
  name: string;
  organisation: string | null;
  email: string;
  phone: string | null;
  package_type: string;
  block_count: number | null;
  message: string | null;
};

type VolunteerRow = {
  id: number;
  created_at: string;
  status: string;
  name: string;
  email: string;
  phone: string | null;
  role_interest: string;
  background: string | null;
  availability: string;
};

type GuardianRow = {
  id: number;
  created_at: string;
  status: string;
  player_full_name: string;
  player_dob: string;
  player_address: string;
  player_postcode: string;
  player_school: string | null;
  guardian_full_name: string;
  guardian_relationship: string;
  guardian_phone: string;
  guardian_email: string;
  guardian_address: string | null;
  parental_responsibility: boolean;
  second_guardian_name: string | null;
  second_guardian_relationship: string | null;
  second_guardian_phone: string | null;
  second_guardian_email: string | null;
  emergency1_name: string;
  emergency1_relationship: string;
  emergency1_phone: string;
  emergency2_name: string | null;
  emergency2_relationship: string | null;
  emergency2_phone: string | null;
  medical_conditions: string;
  medical_conditions_details: string | null;
  allergies: string;
  allergies_details: string | null;
  medication: string;
  medication_details: string | null;
  medication_brought: string | null;
  asthma_inhaler: string;
  asthma_inhaler_details: string | null;
  injuries_last_12_months: string;
  injuries_details: string | null;
  additional_needs: string;
  additional_needs_details: string | null;
  first_aid_consent: boolean;
  travel_home_alone: string;
  collectors: string | null;
  must_not_collect: string | null;
  if_nobody_collects: string | null;
  take_part_consent: boolean;
  photo_video_consent: boolean;
  privacy_read: boolean;
  accuracy_declaration: boolean;
  signature_name: string;
};

type ConductRow = {
  id: number;
  created_at: string;
  status: string;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  read_commitment: boolean;
  read_attendance: boolean;
  read_behaviour: boolean;
  read_attitude: boolean;
  read_teamwork: boolean;
  read_principles: boolean;
  read_respect: boolean;
  read_safety: boolean;
  read_talking: boolean;
  read_if_not_followed: boolean;
  agree_to_follow: boolean;
  signature_name: string;
  guardian_name: string | null;
  guardian_read: boolean;
};

type RecordType =
  | "player"
  | "referrer"
  | "sponsor"
  | "volunteer"
  | "guardian"
  | "conduct"
  | "start"
  | "end";

export function AdminApp({ initiallyAuthenticated }: { initiallyAuthenticated: boolean }) {
  const [authenticated, setAuthenticated] = useState(initiallyAuthenticated);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [players, setPlayers] = useState<PlayerRow[]>([]);
  const [referrers, setReferrers] = useState<ReferrerRow[]>([]);
  const [sponsors, setSponsors] = useState<SponsorRow[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerRow[]>([]);
  const [guardians, setGuardians] = useState<GuardianRow[]>([]);
  const [conduct, setConduct] = useState<ConductRow[]>([]);
  const [starts, setStarts] = useState<StartRow[]>([]);
  const [ends, setEnds] = useState<EndRow[]>([]);
  const [progressStarts, setProgressStarts] = useState<StartRow[]>([]);
  const [progressEnds, setProgressEnds] = useState<EndRow[]>([]);
  const [openGuardianId, setOpenGuardianId] = useState<number | null>(null);
  const [openConductId, setOpenConductId] = useState<number | null>(null);
  const [openStartId, setOpenStartId] = useState<number | null>(null);
  const [openEndId, setOpenEndId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ type, status });
      const response = await fetch(`/api/admin/submissions?${params.toString()}`, {
        cache: "no-store",
      });
      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!response.ok) {
        setError("Could not load submissions.");
        return;
      }
      const data = await response.json();
      setPlayers(data.players ?? []);
      setReferrers(data.referrers ?? []);
      setSponsors(data.sponsors ?? []);
      setVolunteers(data.volunteers ?? []);
      setGuardians(data.guardians ?? []);
      setConduct(data.conduct ?? []);
      setStarts(data.starts ?? []);
      setEnds(data.ends ?? []);
      setProgressStarts(data.progressStarts ?? []);
      setProgressEnds(data.progressEnds ?? []);
    } catch {
      setError("Could not load submissions.");
    } finally {
      setLoading(false);
    }
  }, [status, type]);

  useEffect(() => {
    if (authenticated) void load();
  }, [authenticated, load]);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setLoginError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setLoginError(data.error ?? "Could not sign in.");
      return;
    }
    setPassword("");
    setAuthenticated(true);
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setPlayers([]);
    setReferrers([]);
    setSponsors([]);
    setVolunteers([]);
    setGuardians([]);
    setConduct([]);
    setStarts([]);
    setEnds([]);
    setProgressStarts([]);
    setProgressEnds([]);
    setOpenGuardianId(null);
    setOpenConductId(null);
    setOpenStartId(null);
    setOpenEndId(null);
  }

  async function updateStatus(recordType: RecordType, id: number, nextStatus: string) {
    const response = await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: recordType, id, status: nextStatus }),
    });
    if (response.ok) void load();
  }

  async function deleteRecord(recordType: RecordType, id: number) {
    const response = await fetch("/api/admin/submissions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: recordType, id }),
    });
    if (response.ok) void load();
  }

  const exportHref = useMemo(() => {
    const params = new URLSearchParams({ type, status });
    return `/api/admin/export?${params.toString()}`;
  }, [status, type]);

  if (!authenticated) {
    return (
      <div className="admin-shell login-shell">
        <form className="login-card" onSubmit={onLogin}>
          <h1 className="display" style={{ fontSize: "2rem", marginBottom: 8 }}>
            Admin
          </h1>
          <p className="muted" style={{ marginBottom: 16 }}>
            Sign in to view player, referrer, sponsor, volunteer, guardian, code of conduct, and player start and end submissions.
          </p>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {loginError ? <p className="error">{loginError}</p> : null}
          <button className="btn btn-dark" type="submit" style={{ width: "100%", marginTop: 16 }}>
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-top">
        <div className="admin-top-inner">
          <div>
            <strong className="display">Academy admin</strong>
            <div className="muted" style={{ color: "#d7e6de" }}>
              Player interest, referrals, sponsorship, volunteering, guardian registrations, codes of conduct, and player progress
            </div>
          </div>
          <button className="btn btn-ghost" type="button" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </header>
      <main className="admin-main">
        <div className="admin-toolbar">
          <div className="admin-filters">
            <label>
              Type
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="all">All submissions</option>
                <option value="player">Player / parent</option>
                <option value="referrer">Referrer</option>
                <option value="sponsor">Supporter / sponsor</option>
                <option value="volunteer">Volunteer coach / support staff</option>
                <option value="guardian">Guardian registration</option>
                <option value="conduct">Code of conduct</option>
                <option value="start">Player start form</option>
                <option value="end">Player end form</option>
              </select>
            </label>
            <label>
              Status
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="all">All statuses</option>
                {SUBMISSION_STATUSES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <a className="btn btn-gold" href={exportHref}>
              Export CSV
            </a>
            <button className="btn btn-dark" type="button" onClick={() => void load()}>
              Refresh
            </button>
          </div>
          {error ? <p className="error">{error}</p> : null}
          {loading ? <p className="muted">Loading submissions…</p> : null}
        </div>

        {type === "all" || type === "player" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Player / parent interest
            </h2>
            {players.length === 0 ? (
              <p className="empty">No player submissions match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Parent</th>
                    <th>Player</th>
                    <th>Contact</th>
                    <th>Area / times</th>
                    <th>Notes</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((row) => (
                    <tr key={row.id}>
                      <td>{formatDate(row.created_at)}</td>
                      <td>{row.parent_name}</td>
                      <td>
                        {row.player_first_name}, {row.player_age}
                        <div className="muted">{row.experience_level || "Experience not given"}</div>
                      </td>
                      <td>
                        {row.email}
                        <div>{row.phone}</div>
                      </td>
                      <td>
                        {row.postcode_area}
                        <div className="muted">
                          {row.preferred_session_times.join(", ") || "No preference"}
                        </div>
                      </td>
                      <td>{row.notes || "—"}</td>
                      <td>
                        <StatusSelect
                          value={row.status}
                          onChange={(next) => void updateStatus("player", row.id, next)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "referrer" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Referrer
            </h2>
            {referrers.length === 0 ? (
              <p className="empty">No referrer submissions match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Name</th>
                    <th>Organisation</th>
                    <th>Contact</th>
                    <th>Enquiry</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {referrers.map((row) => (
                    <tr key={row.id}>
                      <td>{formatDate(row.created_at)}</td>
                      <td>{row.name}</td>
                      <td>{row.organisation_role || "—"}</td>
                      <td>
                        {row.email}
                        <div>{row.phone || "—"}</div>
                      </td>
                      <td>{row.enquiry_type}</td>
                      <td>{row.message}</td>
                      <td>
                        <StatusSelect
                          value={row.status}
                          onChange={(next) => void updateStatus("referrer", row.id, next)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "sponsor" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Supporter / sponsor
            </h2>
            {sponsors.length === 0 ? (
              <p className="empty">No sponsor submissions match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Name</th>
                    <th>Organisation</th>
                    <th>Contact</th>
                    <th>Package</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sponsors.map((row) => (
                    <tr key={row.id}>
                      <td>{formatDate(row.created_at)}</td>
                      <td>{row.name}</td>
                      <td>{row.organisation || "—"}</td>
                      <td>
                        {row.email}
                        <div>{row.phone || "—"}</div>
                      </td>
                      <td>
                        {row.package_type}
                        {row.block_count ? (
                          <div className="muted">{row.block_count} blocks</div>
                        ) : null}
                      </td>
                      <td>{row.message || "—"}</td>
                      <td>
                        <StatusSelect
                          value={row.status}
                          onChange={(next) => void updateStatus("sponsor", row.id, next)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "volunteer" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Volunteer coach / support staff
            </h2>
            {volunteers.length === 0 ? (
              <p className="empty">No volunteer submissions match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Role</th>
                    <th>Background</th>
                    <th>Availability</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {volunteers.map((row) => (
                    <tr key={row.id}>
                      <td>{formatDate(row.created_at)}</td>
                      <td>{row.name}</td>
                      <td>
                        {row.email}
                        <div>{row.phone || "—"}</div>
                      </td>
                      <td>{row.role_interest}</td>
                      <td>{row.background || "—"}</td>
                      <td>{row.availability}</td>
                      <td>
                        <StatusSelect
                          value={row.status}
                          onChange={(next) => void updateStatus("volunteer", row.id, next)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "guardian" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Guardian registrations
            </h2>
            {guardians.length === 0 ? (
              <p className="empty">No guardian registrations match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Player</th>
                    <th>Guardian</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {guardians.map((row) => (
                    <GuardianRegistrationRows
                      key={row.id}
                      row={row}
                      open={openGuardianId === row.id}
                      onToggle={() =>
                        setOpenGuardianId((current) => (current === row.id ? null : row.id))
                      }
                      onStatus={(next) => void updateStatus("guardian", row.id, next)}
                      onDelete={() => {
                        if (window.confirm("Delete this guardian registration?")) {
                          void deleteRecord("guardian", row.id);
                        }
                      }}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "start" || type === "end" ? (
          <AdminProgress starts={progressStarts} ends={progressEnds} />
        ) : null}

        {type === "all" || type === "start" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Player start forms
            </h2>
            {starts.length === 0 ? (
              <p className="empty">No player start forms match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Player</th>
                    <th>Block</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {starts.map((row) => (
                    <ProgressRows
                      key={row.id}
                      title="Start form"
                      row={row}
                      open={openStartId === row.id}
                      onToggle={() =>
                        setOpenStartId((current) => (current === row.id ? null : row.id))
                      }
                      onStatus={(next) => void updateStatus("start", row.id, next)}
                      onDelete={() => {
                        if (window.confirm("Delete this player start form?")) {
                          void deleteRecord("start", row.id);
                        }
                      }}
                      details={[
                        ["Favourite position", row.favourite_position],
                        ["Favourite team or player", row.favourite_team_or_player],
                        ["How long played", row.time_played],
                        ["Enjoys", row.enjoys],
                        ["Wants to improve", row.wants_to_improve],
                        ["Goals", row.goals],
                        ["Interests outside football", row.interests_outside],
                        ["Ratings", ratingSummary(row)],
                        ["Note for coaches", row.coaches_note],
                      ]}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "end" ? (
          <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Player end forms
            </h2>
            {ends.length === 0 ? (
              <p className="empty">No player end forms match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Player</th>
                    <th>Block</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {ends.map((row) => (
                    <ProgressRows
                      key={row.id}
                      title="End form"
                      row={row}
                      open={openEndId === row.id}
                      onToggle={() =>
                        setOpenEndId((current) => (current === row.id ? null : row.id))
                      }
                      onStatus={(next) => void updateStatus("end", row.id, next)}
                      onDelete={() => {
                        if (window.confirm("Delete this player end form?")) {
                          void deleteRecord("end", row.id);
                        }
                      }}
                      details={[
                        ["Ratings", ratingSummary(row)],
                        ["Improved most", row.improved_most],
                        ["Enjoyed", row.enjoyed],
                        ["Reached goals", row.reached_goals],
                        ["Work on next", row.work_on_next],
                        ["How sessions helped", row.sessions_helped],
                        ["Would like to continue", row.wants_to_continue],
                        ["Feedback", row.feedback],
                      ]}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}

        {type === "all" || type === "conduct" ? (
          <section className="admin-table-wrap">
            <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
              Code of conduct
            </h2>
            {conduct.length === 0 ? (
              <p className="empty">No code of conduct submissions match these filters.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Player</th>
                    <th>Age / date of birth</th>
                    <th>Signature</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {conduct.map((row) => (
                    <ConductRows
                      key={row.id}
                      row={row}
                      open={openConductId === row.id}
                      onToggle={() =>
                        setOpenConductId((current) => (current === row.id ? null : row.id))
                      }
                      onStatus={(next) => void updateStatus("conduct", row.id, next)}
                      onDelete={() => {
                        if (window.confirm("Delete this code of conduct submission?")) {
                          void deleteRecord("conduct", row.id);
                        }
                      }}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ) : null}
      </main>
    </div>
  );
}

function ProgressRows({
  title,
  row,
  open,
  onToggle,
  onStatus,
  onDelete,
  details,
}: {
  title: string;
  row: StartRow | EndRow;
  open: boolean;
  onToggle: () => void;
  onStatus: (value: string) => void;
  onDelete: () => void;
  details: Array<[string, string | null]>;
}) {
  return (
    <>
      <tr>
        <td>{formatDate(row.created_at)}</td>
        <td>
          {row.player_full_name}
          <div className="muted">
            {row.player_dob || (row.player_age != null ? `Age ${row.player_age}` : "Date of birth not given")}
          </div>
        </td>
        <td>{row.block_name}</td>
        <td>
          <StatusSelect value={row.status} onChange={onStatus} />
        </td>
        <td>
          <button className="btn btn-dark admin-inline-btn" type="button" onClick={onToggle}>
            {open ? "Hide details" : "View details"}
          </button>
        </td>
      </tr>
      {open ? (
        <tr>
          <td colSpan={5}>
            <div className="guardian-details">
              <DetailGroup title={title}>
                <Detail label="Full name" value={row.player_full_name} />
                <Detail label="Date of birth" value={row.player_dob} />
                <Detail label="Age" value={row.player_age == null ? null : String(row.player_age)} />
                <Detail label="Block" value={row.block_name} />
                <Detail label="Submitted" value={formatDate(row.created_at)} />
                {details.map(([label, value]) => (
                  <Detail key={label} label={label} value={value} />
                ))}
              </DetailGroup>
              <button className="btn btn-dark admin-inline-btn" type="button" onClick={onDelete}>
                Delete submission
              </button>
            </div>
          </td>
        </tr>
      ) : null}
    </>
  );
}

function ConductRows({
  row,
  open,
  onToggle,
  onStatus,
  onDelete,
}: {
  row: ConductRow;
  open: boolean;
  onToggle: () => void;
  onStatus: (value: string) => void;
  onDelete: () => void;
}) {
  return (
    <>
      <tr>
        <td>{formatDate(row.created_at)}</td>
        <td>{row.player_full_name}</td>
        <td>
          {row.player_age ?? "—"}
          <div className="muted">{row.player_dob || "Date of birth not given"}</div>
        </td>
        <td>{row.signature_name}</td>
        <td>
          <StatusSelect value={row.status} onChange={onStatus} />
        </td>
        <td>
          <button className="btn btn-dark admin-inline-btn" type="button" onClick={onToggle}>
            {open ? "Hide details" : "View details"}
          </button>
        </td>
      </tr>
      {open ? (
        <tr>
          <td colSpan={6}>
            <div className="guardian-details">
              <DetailGroup title="Player">
                <Detail label="Full name" value={row.player_full_name} />
                <Detail label="Date of birth" value={row.player_dob} />
                <Detail label="Age" value={row.player_age == null ? null : String(row.player_age)} />
                <Detail label="Signature" value={row.signature_name} />
                <Detail label="Submitted" value={formatDate(row.created_at)} />
              </DetailGroup>
              <DetailGroup title="Confirmations">
                <Detail label="Commitment" value={yesNo(row.read_commitment)} />
                <Detail label="Attendance and punctuality" value={yesNo(row.read_attendance)} />
                <Detail label="Behaviour" value={yesNo(row.read_behaviour)} />
                <Detail label="Attitude" value={yesNo(row.read_attitude)} />
                <Detail label="Teamwork and respect" value={yesNo(row.read_teamwork)} />
                <Detail label="Principles" value={yesNo(row.read_principles)} />
                <Detail label="Respect and inclusion" value={yesNo(row.read_respect)} />
                <Detail label="Safety" value={yesNo(row.read_safety)} />
                <Detail label="Talking to us" value={yesNo(row.read_talking)} />
                <Detail label="If the code is not followed" value={yesNo(row.read_if_not_followed)} />
                <Detail label="Agreed to follow the code" value={yesNo(row.agree_to_follow)} />
              </DetailGroup>
              <DetailGroup title="Parent or guardian">
                <Detail label="Name" value={row.guardian_name} />
                <Detail label="Has read the code" value={yesNo(row.guardian_read)} />
              </DetailGroup>
              <button className="btn btn-dark admin-inline-btn" type="button" onClick={onDelete}>
                Delete submission
              </button>
            </div>
          </td>
        </tr>
      ) : null}
    </>
  );
}

function GuardianRegistrationRows({
  row,
  open,
  onToggle,
  onStatus,
  onDelete,
}: {
  row: GuardianRow;
  open: boolean;
  onToggle: () => void;
  onStatus: (value: string) => void;
  onDelete: () => void;
}) {
  return (
    <>
      <tr>
        <td>{formatDate(row.created_at)}</td>
        <td>
          {row.player_full_name}
          <div className="muted">{row.player_dob}</div>
        </td>
        <td>
          {row.guardian_full_name}
          <div className="muted">{row.guardian_relationship}</div>
        </td>
        <td>
          {row.guardian_email}
          <div>{row.guardian_phone}</div>
        </td>
        <td>
          <StatusSelect value={row.status} onChange={onStatus} />
        </td>
        <td>
          <button className="btn btn-dark admin-inline-btn" type="button" onClick={onToggle}>
            {open ? "Hide details" : "View details"}
          </button>
        </td>
      </tr>
      {open ? (
        <tr>
          <td colSpan={6}>
            <div className="guardian-details">
              <DetailGroup title="Player">
                <Detail label="Full name" value={row.player_full_name} />
                <Detail label="Date of birth" value={row.player_dob} />
                <Detail label="Home address" value={row.player_address} />
                <Detail label="Postcode" value={row.player_postcode} />
                <Detail label="School" value={row.player_school} />
              </DetailGroup>
              <DetailGroup title="Parent or guardian">
                <Detail label="Full name" value={row.guardian_full_name} />
                <Detail label="Relationship" value={row.guardian_relationship} />
                <Detail label="Phone" value={row.guardian_phone} />
                <Detail label="Email" value={row.guardian_email} />
                <Detail label="Address if different" value={row.guardian_address} />
                <Detail
                  label="Parental responsibility"
                  value={yesNo(row.parental_responsibility)}
                />
                <Detail label="Second guardian name" value={row.second_guardian_name} />
                <Detail label="Second guardian relationship" value={row.second_guardian_relationship} />
                <Detail label="Second guardian phone" value={row.second_guardian_phone} />
                <Detail label="Second guardian email" value={row.second_guardian_email} />
              </DetailGroup>
              <DetailGroup title="Emergency contacts">
                <Detail label="First contact name" value={row.emergency1_name} />
                <Detail label="First contact relationship" value={row.emergency1_relationship} />
                <Detail label="First contact phone" value={row.emergency1_phone} />
                <Detail label="Second contact name" value={row.emergency2_name} />
                <Detail label="Second contact relationship" value={row.emergency2_relationship} />
                <Detail label="Second contact phone" value={row.emergency2_phone} />
              </DetailGroup>
              <DetailGroup title="Health and safety">
                <Detail label="Medical conditions" value={healthValue(row.medical_conditions, row.medical_conditions_details)} />
                <Detail label="Allergies" value={healthValue(row.allergies, row.allergies_details)} />
                <Detail label="Medication" value={healthValue(row.medication, row.medication_details)} />
                <Detail label="Brings medication to sessions" value={row.medication_brought} />
                <Detail label="Asthma or an inhaler" value={healthValue(row.asthma_inhaler, row.asthma_inhaler_details)} />
                <Detail label="Injuries in the last 12 months" value={healthValue(row.injuries_last_12_months, row.injuries_details)} />
                <Detail label="Disabilities or additional needs" value={healthValue(row.additional_needs, row.additional_needs_details)} />
                <Detail label="First aid and emergency services consent" value={yesNo(row.first_aid_consent)} />
              </DetailGroup>
              <DetailGroup title="Getting home and collection">
                <Detail label="Allowed to travel home alone" value={row.travel_home_alone} />
                <Detail label="People allowed to collect" value={row.collectors} />
                <Detail label="Must not collect" value={row.must_not_collect} />
                <Detail label="If nobody arrives" value={row.if_nobody_collects} />
              </DetailGroup>
              <DetailGroup title="Permissions">
                <Detail label="Permission to take part" value={yesNo(row.take_part_consent)} />
                <Detail label="Photo and video consent" value={yesNo(row.photo_video_consent)} />
                <Detail label="Privacy notice read" value={yesNo(row.privacy_read)} />
                <Detail label="Accuracy declaration" value={yesNo(row.accuracy_declaration)} />
                <Detail label="Signature" value={row.signature_name} />
                <Detail label="Submitted" value={formatDate(row.created_at)} />
              </DetailGroup>
              <button className="btn btn-dark admin-inline-btn" type="button" onClick={onDelete}>
                Delete registration
              </button>
            </div>
          </td>
        </tr>
      ) : null}
    </>
  );
}

function DetailGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3>{title}</h3>
      <dl>{children}</dl>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>{value || "—"}</dd>
    </>
  );
}

function yesNo(value: boolean) {
  return value ? "Yes" : "No";
}

function healthValue(answer: string, details: string | null) {
  return details ? `${answer}: ${details}` : answer;
}

function StatusSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <select
      className="status-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {SUBMISSION_STATUSES.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
