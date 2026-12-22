import { PLAYER_RATING_QUESTIONS } from "./constants";

export type ProgressIdentity = {
  id: number;
  created_at: string;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  block_name: string;
};

export type RatingRow = ProgressIdentity & Record<string, string | number | null>;

export type ProgressMatch<TStart extends RatingRow, TEnd extends RatingRow> = {
  start: TStart;
  end: TEnd;
  ratings: Array<{
    id: string;
    label: string;
    start: number;
    end: number;
    change: number;
  }>;
};

export type UnmatchedProgress<T extends RatingRow> = {
  row: T;
  reason: string;
};

function normalise(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function ageOn(dob: string | null, when: string) {
  if (!dob) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(when);
  if (Number.isNaN(date.getTime())) return null;
  let age = date.getUTCFullYear() - year;
  const monthDiff = date.getUTCMonth() - (month - 1);
  if (monthDiff < 0 || (monthDiff === 0 && date.getUTCDate() < day)) age -= 1;
  return age;
}

function agesCompatible(start: ProgressIdentity, end: ProgressIdentity) {
  if (start.player_dob && end.player_dob) return start.player_dob === end.player_dob;
  const startAge = start.player_age ?? ageOn(start.player_dob, start.created_at);
  const endAge = end.player_age ?? ageOn(end.player_dob, end.created_at);
  if (startAge == null || endAge == null) return false;
  return Math.abs(startAge - endAge) <= 1;
}

export function progressRecordsMatch(start: ProgressIdentity, end: ProgressIdentity) {
  return (
    normalise(start.player_full_name) === normalise(end.player_full_name) &&
    normalise(start.block_name) === normalise(end.block_name) &&
    agesCompatible(start, end)
  );
}

export function comparePlayerProgress<TStart extends RatingRow, TEnd extends RatingRow>(
  starts: TStart[],
  ends: TEnd[]
) {
  const matchedStartIds = new Set<number>();
  const matchedEndIds = new Set<number>();
  const matches: ProgressMatch<TStart, TEnd>[] = [];
  const unmatchedStarts: UnmatchedProgress<TStart>[] = [];
  const unmatchedEnds: UnmatchedProgress<TEnd>[] = [];

  for (const start of starts) {
    const candidates = ends.filter((end) => progressRecordsMatch(start, end));
    if (candidates.length !== 1) continue;
    const end = candidates[0];
    const reverse = starts.filter((other) => progressRecordsMatch(other, end));
    if (reverse.length !== 1) continue;
    matchedStartIds.add(start.id);
    matchedEndIds.add(end.id);
    matches.push({
      start,
      end,
      ratings: PLAYER_RATING_QUESTIONS.map((question) => {
        const startScore = Number(start[question.column]);
        const endScore = Number(end[question.column]);
        return {
          id: question.id,
          label: question.label,
          start: startScore,
          end: endScore,
          change: endScore - startScore,
        };
      }),
    });
  }

  for (const start of starts) {
    if (matchedStartIds.has(start.id)) continue;
    const candidates = ends.filter((end) => progressRecordsMatch(start, end));
    unmatchedStarts.push({
      row: start,
      reason:
        candidates.length === 0
          ? "No matching end form yet."
          : "More than one possible match. Check the name, date of birth or age, and block.",
    });
  }

  for (const end of ends) {
    if (matchedEndIds.has(end.id)) continue;
    const candidates = starts.filter((start) => progressRecordsMatch(start, end));
    unmatchedEnds.push({
      row: end,
      reason:
        candidates.length === 0
          ? "No matching start form."
          : "More than one possible match. Check the name, date of birth or age, and block.",
    });
  }

  return { matches, unmatchedStarts, unmatchedEnds };
}
