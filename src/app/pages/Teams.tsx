import { TEAMS } from "../data/teamData";
import { MATCHES } from "../data/matchData";
import { useMatchContext } from "../context/MatchContext";
import { MapPin, User, Home, Trophy, Target } from "lucide-react";

const CRICKET_IMAGE = "https://images.unsplash.com/photo-1593766827228-8737b4534aa6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlja2V0JTIwYmFsbCUyMGJhdCUyMHNwb3J0JTIwYWN0aW9ufGVufDF8fHx8MTc3NjA5MDkwMnww&ixlib=rb-4.1.0&q=80&w=1080";

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}`
    : "255,255,255";
}

export function Teams() {
  const { results, pointsTable } = useMatchContext();

  const teamStats = (short: string) => {
    const standing = pointsTable.find((t) => t.team === short);
    const totalMatchesForTeam = MATCHES.filter((m) => m.team1 === short || m.team2 === short).length;
    return { standing, totalMatchesForTeam };
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" style={{ background: "#090912" }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white mb-1" style={{ fontSize: "1.8rem", fontWeight: 900 }}>IPL 2026 Teams</h1>
        <p className="text-gray-500 text-sm">All 10 franchises competing in IPL 2026</p>
      </div>

      {/* Teams Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {Object.values(TEAMS).map((team) => {
          const { standing, totalMatchesForTeam } = teamStats(team.short);
          const rank = pointsTable.findIndex((t) => t.team === team.short) + 1;
          const isTop4 = rank <= 4 && (standing?.pts ?? 0) > 0;
          const played = standing?.mp ?? 0;
          const won = standing?.won ?? 0;
          const pts = standing?.pts ?? 0;
          const winPct = played > 0 ? Math.round((won / played) * 100) : 0;

          return (
            <div
              key={team.short}
              className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{
                background: `linear-gradient(160deg, rgba(${hexToRgb(team.color)},0.12) 0%, rgba(9,9,18,0.95) 60%)`,
                border: isTop4 ? `1px solid rgba(${hexToRgb(team.color)},0.4)` : "1px solid rgba(255,255,255,0.07)",
                boxShadow: isTop4 ? `0 4px 24px rgba(${hexToRgb(team.color)},0.15)` : "none",
              }}
            >
              {/* Team Header */}
              <div className="p-5 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg"
                    style={{ background: team.color, color: team.textColor }}
                  >
                    {team.short.slice(0, 2)}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {isTop4 && (
                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: "rgba(255,215,0,0.15)", color: "#FFD700" }}>
                        🏆 Playoffs
                      </span>
                    )}
                    {rank > 0 && (
                      <span className="text-xs text-gray-500">Rank #{rank}</span>
                    )}
                  </div>
                </div>

                <div className="mb-1">
                  <div className="text-white font-black" style={{ fontSize: "1.1rem" }}>{team.short}</div>
                  <div className="text-gray-400 text-xs">{team.name}</div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: `linear-gradient(90deg, rgba(${hexToRgb(team.color)},0.3), transparent)` }} />

              {/* Stats */}
              <div className="px-5 py-3">
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { label: "Played", value: played },
                    { label: "Won", value: won, color: "#22C55E" },
                    { label: "Points", value: pts, color: team.color },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center p-2 rounded-xl" style={{ background: "rgba(255,255,255,0.04)" }}>
                      <div className="font-black text-lg" style={{ color: stat.color ?? "#FFFFFF", lineHeight: 1 }}>{stat.value}</div>
                      <div className="text-gray-600 text-xs mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Win % Bar */}
                {played > 0 && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                      <span>Win Rate</span>
                      <span style={{ color: team.color }}>{winPct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${winPct}%`, background: team.color }}
                      />
                    </div>
                  </div>
                )}

                {/* Schedule Progress */}
                <div>
                  <div className="flex justify-between text-xs text-gray-600 mb-1.5">
                    <span>Schedule</span>
                    <span>{played}/{totalMatchesForTeam}</span>
                  </div>
                  <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(played / totalMatchesForTeam) * 100}%`, background: `rgba(${hexToRgb(team.color)},0.5)` }}
                    />
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "rgba(255,255,255,0.04)" }} />

              {/* Details */}
              <div className="px-5 py-3 space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <User size={11} className="flex-shrink-0" />
                  <span className="truncate">{team.captain}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <MapPin size={11} className="flex-shrink-0" />
                  <span className="truncate">{team.city}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Home size={11} className="flex-shrink-0" />
                  <span className="truncate">{team.homeGround}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Banner */}
      <div className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <img
          src={CRICKET_IMAGE}
          alt="Cricket"
          className="w-full sm:w-40 h-24 object-cover rounded-xl flex-shrink-0"
        />
        <div>
          <h3 className="text-white font-bold mb-1">IPL 2026 Format</h3>
          <p className="text-gray-500 text-sm">
            10 teams compete in a double round-robin league phase (70 matches). The top 4 teams qualify for playoffs consisting of Qualifier 1, Eliminator, Qualifier 2, and the Grand Final. Use the Matches page to predict outcomes and watch the standings evolve.
          </p>
        </div>
      </div>
    </div>
  );
}
