import { useMatchContext } from "../context/MatchContext";
import { TEAMS } from "../data/teamData";
import { Trophy, TrendingUp, Star, Minus, CheckCircle2 } from "lucide-react";

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : "255,255,255";
}

const RANK_BADGES = ["🥇", "🥈", "🥉", "4️⃣"];

export function PointsTable() {
  const { pointsTable, totalSelected } = useMatchContext();

  const maxPts = Math.max(...pointsTable.map((t) => t.pts), 1);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" style={{ background: "#090912" }}>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,107,0,0.15)" }}>
            <TrendingUp size={20} className="text-orange-400" />
          </div>
          <div>
            <h1 className="text-white" style={{ fontSize: "1.8rem", fontWeight: 900 }}>Points Table</h1>
            <p className="text-gray-500 text-sm">Live standings · Updates as you predict</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#22C55E" }}>
            <CheckCircle2 size={12} /> {totalSelected} Matches Decided
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style={{ background: "rgba(255,215,0,0.1)", border: "1px solid rgba(255,215,0,0.2)", color: "#FFD700" }}>
            <Star size={12} /> Top 4 qualify for playoffs
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#9CA3AF" }}>
            Points: Win = 2 · No Result = 1 · Loss = 0
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
        {/* Table Header */}
        <div
          className="hidden sm:grid px-5 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500"
          style={{ gridTemplateColumns: "2rem 1fr repeat(5, 4rem) 5rem", gap: "0.5rem", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}
        >
          <span>#</span>
          <span>Team</span>
          <span className="text-center">MP</span>
          <span className="text-center">W</span>
          <span className="text-center">L</span>
          <span className="text-center">NR</span>
          <span className="text-center">Pts</span>
          <span className="text-center">Form</span>
        </div>

        {/* Rows */}
        <div className="divide-y" style={{ divideColor: "rgba(255,255,255,0.04)" }}>
          {pointsTable.map((row, idx) => {
            const team = TEAMS[row.team];
            const isTop4 = idx < 4;
            const isQualified = row.pts > 0 && isTop4;
            const barWidth = maxPts > 0 ? (row.pts / maxPts) * 100 : 0;

            return (
              <div
                key={row.team}
                className="px-5 py-4 transition-all duration-300 hover:bg-white/[0.02]"
                style={{
                  background: isQualified
                    ? `rgba(${hexToRgb(team.color)},0.05)`
                    : undefined,
                  borderLeft: isTop4 && row.pts > 0
                    ? `3px solid ${team.color}`
                    : "3px solid transparent",
                }}
              >
                {/* Mobile Layout */}
                <div className="sm:hidden flex items-center gap-3">
                  <span className="text-lg w-8 text-center">{RANK_BADGES[idx] || `${idx + 1}`}</span>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0" style={{ background: team.color, color: team.textColor }}>
                    {team.short.slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-sm">{team.short}</span>
                      {isQualified && <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: "rgba(255,215,0,0.15)", color: "#FFD700" }}>Top 4</span>}
                    </div>
                    <div className="text-gray-500 text-xs">{team.name}</div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span>{row.mp} MP</span>
                      <span className="text-green-500">{row.won}W</span>
                      <span className="text-red-400">{row.lost}L</span>
                      {row.nr > 0 && <span className="text-gray-400">{row.nr}NR</span>}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-xl" style={{ color: isQualified ? team.color : "#FFFFFF" }}>
                      {row.pts}
                    </div>
                    <div className="text-gray-600 text-xs">pts</div>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div
                  className="hidden sm:grid items-center"
                  style={{ gridTemplateColumns: "2rem 1fr repeat(5, 4rem) 5rem", gap: "0.5rem" }}
                >
                  <span className="text-base">{RANK_BADGES[idx] || <span className="text-gray-500 text-sm font-bold">{idx + 1}</span>}</span>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0" style={{ background: team.color, color: team.textColor }}>
                      {team.short.slice(0, 2)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-semibold text-sm">{team.name}</span>
                        {isQualified && (
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium hidden xl:inline-block" style={{ background: "rgba(255,215,0,0.15)", color: "#FFD700" }}>
                            Playoffs
                          </span>
                        )}
                      </div>
                      <div className="text-gray-600 text-xs">{team.city}</div>
                    </div>
                  </div>

                  <span className="text-center text-gray-300 text-sm font-medium">{row.mp}</span>
                  <span className="text-center font-semibold text-sm" style={{ color: row.won > 0 ? "#22C55E" : "#4B5563" }}>{row.won}</span>
                  <span className="text-center font-semibold text-sm" style={{ color: row.lost > 0 ? "#EF4444" : "#4B5563" }}>{row.lost}</span>
                  <span className="text-center text-sm" style={{ color: row.nr > 0 ? "#9CA3AF" : "#4B5563" }}>{row.nr}</span>

                  <span className="text-center">
                    <span
                      className="inline-block px-3 py-1 rounded-full font-black text-sm"
                      style={{
                        background: `rgba(${hexToRgb(team.color)},0.2)`,
                        color: team.color,
                      }}
                    >
                      {row.pts}
                    </span>
                  </span>

                  {/* Form bar */}
                  <div className="flex items-center justify-center gap-1.5">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${barWidth}%`, background: `linear-gradient(90deg, ${team.color}, ${team.color}99)` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-green-500/20 border border-green-500/40" /> Top 4 — Playoff Qualified</span>
        <span>MP = Matches Played · W = Won · L = Lost · NR = No Result · Pts = Points</span>
      </div>

      {/* Milestone Banner */}
      {totalSelected === 0 && (
        <div className="mt-6 rounded-2xl p-8 text-center" style={{ background: "rgba(255,107,0,0.05)", border: "1px dashed rgba(255,107,0,0.2)" }}>
          <Trophy size={36} className="mx-auto mb-3 text-orange-400 opacity-60" />
          <p className="text-gray-400 font-medium">Go to <span style={{ color: "#FF6B00" }}>Matches</span> to start predicting results</p>
          <p className="text-gray-600 text-xs mt-1">The points table will update automatically</p>
        </div>
      )}
    </div>
  );
}
