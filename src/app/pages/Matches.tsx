import { useState, useMemo } from "react";
import { MATCHES } from "../data/matchData";
import { TEAMS } from "../data/teamData";
import { MatchCard } from "../components/MatchCard";
import { useMatchContext } from "../context/MatchContext";
import { Search, Filter, RotateCcw, CheckCircle2 } from "lucide-react";

const WEEK_LABELS: Record<number, string> = {
  1: "Week 1",
  2: "Week 2",
  3: "Week 3",
  4: "Week 4",
  5: "Week 5",
  6: "Week 6",
  7: "Week 7",
};

const TEAM_OPTIONS = ["All Teams", ...Object.keys(TEAMS)];
const STATUS_OPTIONS = ["All", "Predicted", "Pending"];

export function Matches() {
  const { results, totalSelected, pointsTable } = useMatchContext();
  const [teamFilter, setTeamFilter] = useState("All Teams");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [activeWeek, setActiveWeek] = useState<number | null>(null);

  const filtered = useMemo(() => {
    return MATCHES.filter((m) => {
      if (teamFilter !== "All Teams" && m.team1 !== teamFilter && m.team2 !== teamFilter) return false;
      if (activeWeek !== null && m.group !== activeWeek) return false;
      if (statusFilter === "Predicted" && !results[m.match]) return false;
      if (statusFilter === "Pending" && results[m.match]) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !m.team1.toLowerCase().includes(q) &&
          !m.team2.toLowerCase().includes(q) &&
          !TEAMS[m.team1].name.toLowerCase().includes(q) &&
          !TEAMS[m.team2].name.toLowerCase().includes(q) &&
          !`match ${m.match}`.includes(q)
        ) return false;
      }
      return true;
    });
  }, [teamFilter, statusFilter, search, activeWeek, results]);

  const groups = useMemo(() => {
    const map: Record<number, typeof MATCHES> = {};
    for (const m of filtered) {
      if (!map[m.group]) map[m.group] = [];
      map[m.group].push(m);
    }
    return map;
  }, [filtered]);

  const predictedCount = Object.keys(results).length;
  const maxPts = Math.max(...pointsTable.map((t) => t.pts), 1);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" style={{ background: "#090912" }}>
      <div className="rounded-3xl p-4 sm:p-6 lg:p-8" style={{ background: "radial-gradient(circle at top right, rgba(255,107,0,0.12), transparent 45%), linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-white mb-1" style={{ fontSize: "1.8rem", fontWeight: 900 }}>All Matches</h1>
              <p className="text-gray-400 text-sm">70 league stage matches · Select winners to update standings live</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium" style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#22C55E" }}>
              <CheckCircle2 size={16} />
              {predictedCount} / 70 Predicted
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${(predictedCount / 70) * 100}%`, background: "linear-gradient(90deg, #22C55E, #16A34A)" }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-6 items-start">
          <section>
            {/* Filters */}
            <div className="mb-6 flex flex-wrap gap-3 items-center">
              {/* Search */}
              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search team or match..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                />
              </div>

              {/* Team Filter */}
              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="px-3 py-2 rounded-xl text-sm text-white outline-none transition-all"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                {TEAM_OPTIONS.map((t) => (
                  <option key={t} value={t} style={{ background: "#1a1a2e" }}>
                    {t}
                  </option>
                ))}
              </select>

              {/* Status Filter */}
              <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                {STATUS_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className="px-4 py-2 text-sm font-medium transition-all"
                    style={{
                      background: statusFilter === s ? "rgba(255,107,0,0.2)" : "rgba(255,255,255,0.03)",
                      color: statusFilter === s ? "#FF6B00" : "#6B7280",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Reset */}
              {(teamFilter !== "All Teams" || statusFilter !== "All" || search || activeWeek !== null) && (
                <button
                  onClick={() => { setTeamFilter("All Teams"); setStatusFilter("All"); setSearch(""); setActiveWeek(null); }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-400 hover:text-white transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <RotateCcw size={14} /> Reset
                </button>
              )}
            </div>

            {/* Week Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setActiveWeek(null)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={{
                  background: activeWeek === null ? "rgba(255,107,0,0.2)" : "rgba(255,255,255,0.04)",
                  color: activeWeek === null ? "#FF6B00" : "#6B7280",
                  border: activeWeek === null ? "1px solid rgba(255,107,0,0.4)" : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                All Weeks
              </button>
              {[1, 2, 3, 4, 5, 6, 7].map((w) => {
                const weekMatches = MATCHES.filter((m) => m.group === w);
                const weekPredicted = weekMatches.filter((m) => results[m.match]).length;
                return (
                  <button
                    key={w}
                    onClick={() => setActiveWeek(activeWeek === w ? null : w)}
                    className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: activeWeek === w ? "rgba(255,107,0,0.2)" : "rgba(255,255,255,0.04)",
                      color: activeWeek === w ? "#FF6B00" : "#6B7280",
                      border: activeWeek === w ? "1px solid rgba(255,107,0,0.4)" : "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    {WEEK_LABELS[w]} ({weekPredicted}/{weekMatches.length})
                  </button>
                );
              })}
            </div>

            {/* Match Groups */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center py-20 text-gray-600">
                <Filter size={40} className="mb-3 opacity-30" />
                <p className="text-sm">No matches found with current filters</p>
              </div>
            ) : (
              Object.entries(groups)
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([week, matches]) => (
                  <div key={week} className="mb-10">
                    <div className="flex items-center gap-3 mb-4">
                      <h2 className="text-white font-bold" style={{ fontSize: "1rem" }}>
                        {WEEK_LABELS[Number(week)]}
                      </h2>
                      <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.06)" }} />
                      <span className="text-xs text-gray-600">
                        {matches.filter((m) => results[m.match]).length}/{matches.length} predicted
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
                      {matches.map((match) => (
                        <MatchCard key={match.match} match={match} />
                      ))}
                    </div>
                  </div>
                ))
            )}
          </section>

          <aside className="xl:sticky xl:top-6">
            <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" }}>
                <p className="text-white font-semibold text-sm">Live Points Table</p>
                <p className="text-xs text-gray-400 mt-0.5">Top 4 qualify for playoffs</p>
              </div>

              <div className="max-h-[70vh] overflow-auto px-2 py-2">
                {pointsTable.map((row, idx) => {
                  const team = TEAMS[row.team];
                  const barWidth = maxPts > 0 ? (row.pts / maxPts) * 100 : 0;
                  const inTop4 = idx < 4;

                  return (
                    <div
                      key={row.team}
                      className="mb-2 rounded-xl px-3 py-2"
                      style={{
                        background: inTop4 ? `rgba(${hexToRgb(team.color)},0.12)` : "rgba(255,255,255,0.02)",
                        border: inTop4 ? `1px solid rgba(${hexToRgb(team.color)},0.35)` : "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-bold text-gray-400 w-5">{idx + 1}</span>
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black" style={{ background: team.color, color: team.textColor }}>
                            {team.short.slice(0, 2)}
                          </div>
                          <span className="text-sm text-white font-semibold truncate">{team.short}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-white leading-none">{row.pts}</p>
                          <p className="text-[10px] text-gray-500">PTS</p>
                        </div>
                      </div>
                      <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <div className="h-full rounded-full" style={{ width: `${barWidth}%`, background: `linear-gradient(90deg, ${team.color}, ${team.color}99)` }} />
                      </div>
                      <div className="mt-1.5 flex items-center justify-between text-[10px] text-gray-400">
                        <span>{row.won}W-{row.lost}L-{row.nr}NR</span>
                        <span>{row.mp} MP</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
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
