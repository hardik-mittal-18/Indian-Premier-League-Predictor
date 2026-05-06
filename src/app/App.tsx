import { RouterProvider } from "react-router";
import { router } from "./routes";
import { MatchProvider } from "./context/MatchContext";

export default function App() {
  return (
    <MatchProvider>
      <RouterProvider router={router} />
    </MatchProvider>
  );
}
