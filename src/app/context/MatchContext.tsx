import React, { createContext, useContext, useState, useMemo, useEffect } from "react";
import { MATCHES } from "../data/matchData";
import { TEAMS } from "../data/teamData";

export type MatchResult = string | "NR" | null; // team short code, "NR", or null

interface MatchContextType {
  results: Record<number, MatchResult>;
  setResult: (matchId: number, result: MatchResult) => void;
  pointsTable: TeamStanding[];
  totalSelected: number;
}

export interface TeamStanding {
  team: string;
  mp: number;
  won: number;
  lost: number;
  nr: number;
  pts: number;
  nrr: string;
}

const MatchContext = createContext<MatchContextType | null>(null);

const STORAGE_KEY = "ipl-match-predictions-v1";

function loadStoredResults(): Record<number, MatchResult> {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const validTeamCodes = new Set(Object.keys(TEAMS));
    const validMatchIds = new Set(MATCHES.map((match) => match.match));
    const sanitized: Record<number, MatchResult> = {};

    for (const [key, value] of Object.entries(parsed)) {
      const matchId = Number(key);
      const isValidResult =
        value === null || value === "NR" || (typeof value === "string" && validTeamCodes.has(value));

      if (Number.isInteger(matchId) && validMatchIds.has(matchId) && isValidResult) {
        sanitized[matchId] = value as MatchResult;
      }
    }

    return sanitized;
  } catch {
    return {};
  }
}

export function MatchProvider({ children }: { children: React.ReactNode }) {
  const [results, setResults] = useState<Record<number, MatchResult>>(() => loadStoredResults());

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
  }, [results]);

  const setResult = (matchId: number, result: MatchResult) => {
    setResults((prev) => ({ ...prev, [matchId]: result }));
  };

  const { pointsTable, totalSelected } = useMemo(() => {
    const standings: Record<string, TeamStanding> = {};
    for (const team of Object.keys(TEAMS)) {
      standings[team] = { team, mp: 0, won: 0, lost: 0, nr: 0, pts: 0, nrr: "+0.000" };
    }

    let selected = 0;

    for (const match of MATCHES) {
      const result = results[match.match];
      if (!result) continue;

      selected++;
      const { team1, team2 } = match;

      if (result === "NR") {
        standings[team1].mp++;
        standings[team2].mp++;
        standings[team1].nr++;
        standings[team2].nr++;
        standings[team1].pts += 1;
        standings[team2].pts += 1;
      } else {
        const winner = result;
        const loser = result === team1 ? team2 : team1;
        standings[winner].mp++;
        standings[loser].mp++;
        standings[winner].won++;
        standings[loser].lost++;
        standings[winner].pts += 2;
      }
    }

    // Sort by points, then by wins
    const sorted = Object.values(standings).sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.won !== a.won) return b.won - a.won;
      return a.team.localeCompare(b.team);
    });

    return { pointsTable: sorted, totalSelected: selected };
  }, [results]);

  return (
    <MatchContext.Provider value={{ results, setResult, pointsTable, totalSelected }}>
      {children}
    </MatchContext.Provider>
  );
}

export function useMatchContext() {
  const ctx = useContext(MatchContext);
  if (!ctx) throw new Error("useMatchContext must be used inside MatchProvider");
  return ctx;
}
