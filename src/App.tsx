import { StoreProvider, useStore } from "./context/Store.tsx";
import { Shell } from "./components/Shell.tsx";
import { HubView } from "./components/HubView.tsx";
import { StudyMapView } from "./components/StudyMapView.tsx";
import { SheetsView } from "./components/SheetsView.tsx";
import { PracticeView } from "./components/PracticeView.tsx";
import { ReviewView } from "./components/ReviewView.tsx";
import { LibraryView } from "./components/LibraryView.tsx";
import { StudyDrawer } from "./components/StudyDrawer.tsx";
import { CommandPalette } from "./components/CommandPalette.tsx";
import { SettingsModal } from "./components/SettingsModal.tsx";

function Workspace() {
  const { route } = useStore();

  return (
    <Shell>
      {route === "hub" && <HubView />}
      {route === "map" && <StudyMapView />}
      {route === "sheets" && <SheetsView />}
      {route === "practice" && <PracticeView />}
      {route === "review" && <ReviewView />}
      {route === "library" && <LibraryView />}
      <StudyDrawer />
      <CommandPalette />
      <SettingsModal />
    </Shell>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Workspace />
    </StoreProvider>
  );
}
