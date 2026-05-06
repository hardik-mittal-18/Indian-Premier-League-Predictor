import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Matches } from "./pages/Matches";
import { PointsTable } from "./pages/PointsTable";
import { Teams } from "./pages/Teams";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="text-6xl mb-4">🏏</div>
      <h1 className="text-white mb-2">Page Not Found</h1>
      <p className="text-gray-500 text-sm">This page doesn't exist</p>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "matches", Component: Matches },
      { path: "points-table", Component: PointsTable },
      { path: "teams", Component: Teams },
      { path: "*", Component: NotFound },
    ],
  },
]);
