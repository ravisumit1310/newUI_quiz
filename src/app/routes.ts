import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Test } from "./pages/Test";
import { Results } from "./pages/Results";
import { Solutions } from "./pages/Solutions";
import { Leaderboard } from "./pages/Leaderboard";
import { Learn } from "./pages/Learn";
import { SettingsPage } from "./pages/SettingsPage";

import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "test/:date", Component: Test },
      { path: "results/:testId", Component: Results },
      { path: "solutions/:testId", Component: Solutions },
      { path: "leaderboard", Component: Leaderboard },
      { path: "learn", Component: Learn },
      { path: "settings", Component: SettingsPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
