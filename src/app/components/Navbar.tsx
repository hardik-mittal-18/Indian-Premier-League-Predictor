import { NavLink, useLocation } from "react-router";
import { useState } from "react";
import { Menu, X, Trophy } from "lucide-react";
import { useMatchContext } from "../context/MatchContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/matches", label: "Matches" },
  { to: "/points-table", label: "Points Table" },
  { to: "/teams", label: "Teams" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalSelected } = useMatchContext();
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full" style={{ background: "rgba(9,9,18,0.92)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "linear-gradient(135deg, #FF6B00, #EC1C24)" }}>
              <Trophy size={18} className="text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-black tracking-tight" style={{ fontSize: "1.1rem" }}>IPL</span>
              <span className="font-bold tracking-widest" style={{ fontSize: "0.55rem", color: "#FF6B00", letterSpacing: "0.18em" }}>2026</span>
            </div>
          </NavLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
                style={({ isActive }) => isActive ? { background: "rgba(255,107,0,0.15)", color: "#FF6B00" } : {}}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Stats Pill + Hamburger */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "rgba(255,107,0,0.12)", border: "1px solid rgba(255,107,0,0.25)", color: "#FF6B00" }}>
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              {totalSelected}/70 Matches
            </div>
            <button
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden py-3 pb-4 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg text-sm transition-all duration-200 ${
                      isActive ? "font-semibold" : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`
                  }
                  style={({ isActive }) => isActive ? { background: "rgba(255,107,0,0.15)", color: "#FF6B00" } : {}}
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="flex items-center gap-2 px-4 py-2 text-xs font-medium" style={{ color: "#FF6B00" }}>
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                {totalSelected}/70 Matches Selected
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
