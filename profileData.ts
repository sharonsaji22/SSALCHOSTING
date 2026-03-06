import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { GrantsPage } from "./pages/GrantsPage";
import { ProgramsPage } from "./pages/ProgramsPage";
import { SculptureParkPage } from "./pages/SculptureParkPage";
import { HomePage } from "./pages/HomePage";
import { ConjecturesPaperSkyPage } from "./pages/ConjecturesPaperSkyPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "grants", Component: GrantsPage },
      { path: "programs", Component: ProgramsPage },
      { path: "programs/conjectures-paper-sky", Component: ConjecturesPaperSkyPage },
      { path: "sculpture-park", Component: SculptureParkPage },
    ],
  },
]);