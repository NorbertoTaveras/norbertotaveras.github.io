import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './layouts/SiteLayout';
import { AboutPage } from './pages/AboutPage';
import { CategoryPage } from './pages/CategoryPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { LabPage } from './pages/LabPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { WorkPage } from './pages/WorkPage';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route element={<HomePage />} index />
        <Route element={<WorkPage />} path="work" />
        <Route element={<CategoryPage category="professional" />} path="work/professional" />
        <Route element={<CategoryPage category="personal" />} path="work/personal" />
        <Route element={<CategoryPage category="open-source" />} path="work/open-source" />
        <Route element={<ProjectDetailPage />} path="work/:slug" />
        <Route element={<ExperiencePage />} path="experience" />
        <Route element={<AboutPage />} path="about" />
        <Route element={<LabPage />} path="lab" />
        <Route element={<ContactPage />} path="contact" />
        <Route element={<NotFoundPage />} path="not-found" />
        <Route element={<NotFoundPage />} path="*" />
      </Route>
    </Routes>
  );
}
