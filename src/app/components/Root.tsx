import { Outlet } from "react-router";
import { Navbar } from "./Navbar";

export function Root() {
  return (
    <div className="min-h-screen" style={{ background: "#090912" }}>
      <Navbar />
      <Outlet />
    </div>
  );
}
