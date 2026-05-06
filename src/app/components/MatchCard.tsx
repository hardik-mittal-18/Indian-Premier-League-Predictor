import { Match } from "../data/matchData";
import { TEAMS } from "../data/teamData";
import { useMatchContext, MatchResult } from "../context/MatchContext";
import { CheckCircle2, Minus } from "lucide-react";

interface MatchCardProps {
  match: Match;
}

export function MatchCard({ match }: MatchCardProps) {
  const { results, setResult } = useMatchContext();
  const result = results[match.match] ?? null;

  const team1 = TEAMS[match.team1];
  const team2 = TEAMS[match.team2];

  const handleSelect = (value: MatchResult) => {
    if (result === value) {
      setResult(match.match, null);
    } else {
      setResult(match.match, value);
    }
  };

  const isTeam1Winner = result === match.team1;
  const isTeam2Winner = result === match.team2;
  const isNR = result === "NR";

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
        border: result
          ? `1px solid rgba(${isNR ? "156,163,175" : isTeam1Winner ? hexToRgb(team1.color) : hexToRgb(team2.color)},0.4)`
          : "1px solid rgba(255,255,255,0.08)",
        boxShadow: result ? `0 4px 24px rgba(0,0,0,0.4)` : "0 2px 12px rgba(0,0,0,0.3)",
      }}
    >
      {/* Match Header */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(255,107,0,0.15)", color: "#FF6B00" }}>
          Match {match.match}
        </span>
        {result && (
          <span className="flex items-center gap-1 text-xs font-medium" style={{ color: isNR ? "#9CA3AF" : "#22C55E" }}>
            <CheckCircle2 size={12} />
            {isNR ? "No Result" : `${result} Won`}
          </span>
        )}
      </div>

      {/* Teams */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          {/* Team 1 */}
          <button
            onClick={() => handleSelect(match.team1)}
            className="flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200"
            style={{
              background: isTeam1Winner
                ? `rgba(${hexToRgb(team1.color)},0.2)`
                : "rgba(255,255,255,0.03)",
              border: isTeam1Winner
                ? `1px solid rgba(${hexToRgb(team1.color)},0.5)`
                : "1px solid rgba(255,255,255,0.06)",
              transform: isTeam2Winner ? "scale(0.95)" : "scale(1)",
              opacity: isTeam2Winner ? 0.5 : 1,
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-base font-black shadow-lg"
              style={{ background: team1.color, color: team1.textColor }}
            >
              {team1.short.slice(0, 2)}
            </div>
            <div className="text-center">
              <div className="text-white font-bold text-sm">{team1.short}</div>
              <div className="text-gray-500 text-xs truncate max-w-[80px]">{team1.city}</div>
            </div>
            {isTeam1Winner && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E" }}>
                Winner ✓
              </span>
            )}
          </button>

          {/* VS */}
          <div className="flex flex-col items-center gap-1">
            <div className="text-gray-600 font-black text-sm">VS</div>
            {isNR && (
              <div className="text-gray-500 text-xs font-medium flex items-center gap-1">
                <Minus size={10} />NR
              </div>
            )}
          </div>

          {/* Team 2 */}
          <button
            onClick={() => handleSelect(match.team2)}
            className="flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200"
            style={{
              background: isTeam2Winner
                ? `rgba(${hexToRgb(team2.color)},0.2)`
                : "rgba(255,255,255,0.03)",
              border: isTeam2Winner
                ? `1px solid rgba(${hexToRgb(team2.color)},0.5)`
                : "1px solid rgba(255,255,255,0.06)",
              transform: isTeam1Winner ? "scale(0.95)" : "scale(1)",
              opacity: isTeam1Winner ? 0.5 : 1,
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-base font-black shadow-lg"
              style={{ background: team2.color, color: team2.textColor }}
            >
              {team2.short.slice(0, 2)}
            </div>
            <div className="text-center">
              <div className="text-white font-bold text-sm">{team2.short}</div>
              <div className="text-gray-500 text-xs truncate max-w-[80px]">{team2.city}</div>
            </div>
            {isTeam2Winner && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(34,197,94,0.15)", color: "#22C55E" }}>
                Winner ✓
              </span>
            )}
          </button>
        </div>

        {/* No Result Button */}
        <button
          onClick={() => handleSelect("NR")}
          className="w-full mt-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200"
          style={{
            background: isNR ? "rgba(156,163,175,0.15)" : "rgba(255,255,255,0.04)",
            border: isNR ? "1px solid rgba(156,163,175,0.4)" : "1px solid rgba(255,255,255,0.06)",
            color: isNR ? "#D1D5DB" : "#6B7280",
          }}
        >
          {isNR ? "✓ " : ""}Match Abandoned / No Result
        </button>
      </div>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : "255,255,255";
}
