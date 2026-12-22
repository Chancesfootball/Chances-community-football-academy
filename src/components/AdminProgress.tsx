"use client";

import { PLAYER_RATING_QUESTIONS } from "@/lib/constants";
import { comparePlayerProgress } from "@/lib/progress";

export type StartRow = {
  id: number;
  created_at: string;
  status: string;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  block_name: string;
  favourite_position: string;
  favourite_team_or_player: string;
  time_played: string;
  enjoys: string;
  wants_to_improve: string;
  goals: string;
  interests_outside: string | null;
  coaches_note: string | null;
  rating_passing: number;
  rating_dribbling: number;
  rating_shooting: number;
  rating_defending: number;
  rating_understanding: number;
  rating_confidence: number;
  rating_teamwork: number;
  rating_communication: number;
  rating_listening: number;
  rating_effort: number;
  rating_resilience: number;
  rating_respect: number;
  rating_pride: number;
};

export type EndRow = {
  id: number;
  created_at: string;
  status: string;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  block_name: string;
  improved_most: string;
  enjoyed: string;
  reached_goals: string;
  work_on_next: string;
  sessions_helped: string;
  wants_to_continue: string;
  feedback: string | null;
  rating_passing: number;
  rating_dribbling: number;
  rating_shooting: number;
  rating_defending: number;
  rating_understanding: number;
  rating_confidence: number;
  rating_teamwork: number;
  rating_communication: number;
  rating_listening: number;
  rating_effort: number;
  rating_resilience: number;
  rating_respect: number;
  rating_pride: number;
};

export function AdminProgress({
  starts,
  ends,
}: {
  starts: StartRow[];
  ends: EndRow[];
}) {
  const comparison = comparePlayerProgress(starts, ends);

  return (
    <section className="admin-table-wrap" style={{ marginBottom: 20 }}>
      <h2 className="display" style={{ padding: "16px 16px 0", fontSize: "1.4rem" }}>
        Start and end comparison
      </h2>
      <p className="muted" style={{ padding: "8px 16px 0" }}>
        Players are matched by name, date of birth or age, and 3-month block.
        Change is the end score minus the start score.
      </p>
      {comparison.matches.length === 0 ? (
        <p className="empty">No matched start and end forms yet.</p>
      ) : (
        comparison.matches.map((match) => (
          <article className="progress-card" key={`${match.start.id}-${match.end.id}`}>
            <h3>{match.start.player_full_name}</h3>
            <p className="muted">
              {match.start.block_name}
              {" · "}
              {identityLabel(match.start)}
            </p>
            <table>
              <thead>
                <tr>
                  <th>Rating</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Change</th>
                </tr>
              </thead>
              <tbody>
                {match.ratings.map((rating) => (
                  <tr key={rating.id}>
                    <td>{rating.label}</td>
                    <td>{rating.start}</td>
                    <td>{rating.end}</td>
                    <td className={rating.change > 0 ? "change-up" : rating.change < 0 ? "change-down" : undefined}>
                      {rating.change > 0 ? `+${rating.change}` : rating.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="guardian-details" style={{ marginTop: 16 }}>
              <section>
                <h3>Start notes</h3>
                <p>Goals: {match.start.goals}</p>
                <p>Wants to improve: {match.start.wants_to_improve}</p>
              </section>
              <section>
                <h3>End notes</h3>
                <p>Improved most: {match.end.improved_most}</p>
                <p>Reached goals: {match.end.reached_goals}</p>
                <p>Sessions helped: {match.end.sessions_helped}</p>
                <p>Would like to continue: {match.end.wants_to_continue}</p>
              </section>
            </div>
          </article>
        ))
      )}

      <h3 className="display" style={{ padding: "8px 16px 0", fontSize: "1.15rem" }}>
        Unmatched responses
      </h3>
      {comparison.unmatchedStarts.length === 0 && comparison.unmatchedEnds.length === 0 ? (
        <p className="empty">Every start and end form is matched.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Form</th>
              <th>Player</th>
              <th>Block</th>
              <th>Why it is unmatched</th>
            </tr>
          </thead>
          <tbody>
            {comparison.unmatchedStarts.map((item) => (
              <tr key={`start-${item.row.id}`}>
                <td>Start</td>
                <td>
                  {item.row.player_full_name}
                  <div className="muted">{identityLabel(item.row)}</div>
                </td>
                <td>{item.row.block_name}</td>
                <td>{item.reason}</td>
              </tr>
            ))}
            {comparison.unmatchedEnds.map((item) => (
              <tr key={`end-${item.row.id}`}>
                <td>End</td>
                <td>
                  {item.row.player_full_name}
                  <div className="muted">{identityLabel(item.row)}</div>
                </td>
                <td>{item.row.block_name}</td>
                <td>{item.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export function ratingSummary(row: StartRow | EndRow) {
  return PLAYER_RATING_QUESTIONS.map((question) => `${question.label} ${row[question.column]}`).join(", ");
}

function identityLabel(row: { player_dob: string | null; player_age: number | null }) {
  if (row.player_dob && row.player_age != null) return `${row.player_dob}, age ${row.player_age}`;
  if (row.player_dob) return row.player_dob;
  if (row.player_age != null) return `Age ${row.player_age}`;
  return "Date of birth or age not given";
}
