import { Link } from "react-router";
import { Trophy, Zap, TrendingUp, Users, ChevronRight, Star } from "lucide-react";
import { useMatchContext } from "../context/MatchContext";
import { TEAMS } from "../data/teamData";

const HERO_IMAGE = "https://images.unsplash.com/photo-1708025608548-4d2d4e7df93b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwc3RhZGl1bSUyMG5pZ2h0JTIwbGlnaHRzJTIwSVBMfGVufDF8fHx8MTc3NjA5MDkwMnww&ixlib=rb-4.1.0&q=80&w=1080";

export function Home() {
  const { totalSelected, pointsTable } = useMatchContext();
  const leader = pointsTable[0];
  const top4 = pointsTable.slice(0, 4);

  return (
    <div className="min-h-screen" style={{ background: "#090912" }}>
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: "520px" }}>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})`, filter: "brightness(0.25)" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(9,9,18,0.3) 0%, rgba(9,9,18,0.7) 60%, rgba(9,9,18,1) 100%)" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center">
          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-semibold" style={{ background: "rgba(255,107,0,0.15)", border: "1px solid rgba(255,107,0,0.3)", color: "#FF6B00" }}>
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            IPL 2026 Season · 70 Matches
          </div>

          <h1 className="text-white mb-4" style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
            Predict the{" "}
            <span style={{ background: "linear-gradient(135deg, #FF6B00, #EC1C24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              IPL 2026
            </span>{" "}
            Champion
          </h1>
          <p className="text-gray-400 mb-10 max-w-xl" style={{ fontSize: "1.1rem" }}>
            Select match winners, track team standings in real-time, and simulate the full IPL 2026 season.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/matches"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #FF6B00, #EC1C24)", boxShadow: "0 4px 24px rgba(255,107,0,0.35)" }}
            >
              Start Predicting <ChevronRight size={18} />
            </Link>
            <Link
              to="/points-table"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-gray-300 transition-all hover:text-white hover:scale-105"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <TrendingUp size={18} /> Points Table
            </Link>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 mt-12 justify-center">
            {[
              { label: "Total Matches", value: "70", icon: <Zap size={16} /> },
              { label: "Teams", value: "10", icon: <Users size={16} /> },
              { label: "Selected", value: `${totalSelected}`, icon: <Star size={16} /> },
              { label: "Remaining", value: `${70 - totalSelected}`, icon: <Trophy size={16} /> },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-6 py-3 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <span className="text-orange-400 mb-1">{stat.icon}</span>
                <span className="text-white font-black" style={{ fontSize: "1.6rem", lineHeight: 1 }}>{stat.value}</span>
                <span className="text-gray-500 text-xs font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Current Standings Preview */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Top 4 */}
          <div className="lg:col-span-2 rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold flex items-center gap-2">
                <Trophy size={18} className="text-orange-400" /> Current Top 4
              </h2>
              <Link to="/points-table" className="text-xs text-orange-400 hover:text-orange-300 transition flex items-center gap-1">
                Full Table <ChevronRight size={14} />
              </Link>
            </div>

            {top4.length === 0 || top4.every((t) => t.pts === 0) ? (
              <div className="flex flex-col items-center py-8 text-gray-600">
                <Trophy size={36} className="mb-3 opacity-30" />
                <p className="text-sm">Select match results to see standings</p>
              </div>
            ) : (
              <div className="space-y-3">
                {top4.map((team, idx) => {
                  const teamInfo = TEAMS[team.team];
                  return (
                    <div key={team.team} className="flex items-center gap-4 p-3 rounded-xl" style={{ background: idx === 0 ? `rgba(${hexToRgb(teamInfo.color)},0.1)` : "rgba(255,255,255,0.03)", border: `1px solid rgba(${hexToRgb(teamInfo.color)},${idx === 0 ? 0.3 : 0.1})` }}>
                      <span className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black" style={{ background: idx === 0 ? "linear-gradient(135deg,#FFD700,#FF6B00)" : "rgba(255,255,255,0.08)", color: idx === 0 ? "#000" : "#9CA3AF" }}>
                        {idx + 1}
                      </span>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black" style={{ background: teamInfo.color, color: teamInfo.textColor }}>
                        {teamInfo.short.slice(0, 2)}
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm">{teamInfo.short}</div>
                        <div className="text-gray-500 text-xs">{team.mp} matches played</div>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span>{team.won}W / {team.lost}L{team.nr > 0 ? ` / ${team.nr}NR` : ""}</span>
                        <span className="font-bold px-3 py-1 rounded-full" style={{ background: `rgba(${hexToRgb(teamInfo.color)},0.2)`, color: teamInfo.color }}>
                          {team.pts} pts
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, rgba(255,107,0,0.1), rgba(236,28,36,0.1))", border: "1px solid rgba(255,107,0,0.2)" }}>
              <h3 className="text-white font-bold mb-1">Leader Board</h3>
              {leader && leader.pts > 0 ? (
                <div className="flex items-center gap-3 mt-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-lg" style={{ background: TEAMS[leader.team].color, color: TEAMS[leader.team].textColor }}>
                    {TEAMS[leader.team].short.slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-white font-bold">{TEAMS[leader.team].name}</div>
                    <div className="text-orange-400 font-semibold">{leader.pts} Points · {leader.won} Wins</div>
                  </div>
                </div>
              ) : (
                <p className="text-gray-500 text-sm mt-2">No results selected yet</p>
              )}
            </div>

            <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <h3 className="text-white font-bold mb-3">Season Progress</h3>
              <div className="mb-2 flex justify-between text-xs text-gray-400">
                <span>Matches Decided</span>
                <span>{totalSelected} / 70</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${(totalSelected / 70) * 100}%`, background: "linear-gradient(90deg, #FF6B00, #EC1C24)" }}
                />
              </div>
              <p className="text-gray-500 text-xs mt-2">{70 - totalSelected} matches remaining</p>
            </div>

            <Link
              to="/matches"
              className="rounded-2xl p-5 text-center font-semibold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #FF6B00, #EC1C24)", boxShadow: "0 4px 20px rgba(255,107,0,0.3)" }}
            >
              <Zap size={20} className="mx-auto mb-1" />
              Predict All Matches
            </Link>
          </div>
        </div>

        {/* Teams Grid Preview */}
        <div className="mt-8 rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-bold flex items-center gap-2">
              <Users size={18} className="text-orange-400" /> All 10 Teams
            </h2>
            <Link to="/teams" className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1 transition">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
            {Object.values(TEAMS).map((team) => (
              <div key={team.short} className="flex flex-col items-center gap-2">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-black shadow-lg transition-transform hover:scale-110"
                  style={{ background: team.color, color: team.textColor }}
                >
                  {team.short.slice(0, 2)}
                </div>
                <span className="text-gray-500 text-xs text-center hidden sm:block">{team.short}</span>
              </div>
            ))}
          </div>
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
