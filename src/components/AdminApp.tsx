"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { SUBMISSION_STATUSES } from "@/lib/constants";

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

type RecordType = "player" | "referrer" | "sponsor" | "volunteer";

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
  }

  async function updateStatus(recordType: RecordType, id: number, nextStatus: string) {
    const response = await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: recordType, id, status: nextStatus }),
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
            Sign in to view player, referrer, sponsor and volunteer submissions.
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
              Player interest, referrals, sponsorship and volunteering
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
          <section className="admin-table-wrap">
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
      </main>
    </div>
  );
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
