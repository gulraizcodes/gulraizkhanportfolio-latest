import { MemoryRouter, Route, Routes } from "react-router-dom";
import { CaseStudyPage } from "./screens/CaseStudyPage";
import { DesktopVersion } from "./screens/DesktopVersion";

/**
 * MemoryRouter keeps navigation in React only — the browser URL does not change
 * and there is no full document reload when opening case studies.
 */
export function App(): JSX.Element {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<DesktopVersion />} />
        <Route path="/case-study/:caseStudyId" element={<CaseStudyPage />} />
      </Routes>
    </MemoryRouter>
  );
}
