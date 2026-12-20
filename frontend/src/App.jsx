import { Routes, Route, Navigate } from 'react-router-dom';
import { SpotifyPlayerProvider } from './context/SpotifyPlayerContext.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Spotify from './pages/Spotify.jsx';
import HoaiDuKy from './pages/HoaiDuKy.jsx';
import Relationship from './pages/Relationship.jsx';
import LuyenViet from './pages/LuyenViet.jsx';
import Lab from './pages/Lab.jsx';
import NationalInfo from './pages/NationalInfo.jsx';

export default function App() {
  return (
    <SpotifyPlayerProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/spotify" element={<Spotify />} />
          <Route path="/hoai-du-ky" element={<HoaiDuKy />} />
          <Route path="/relationship" element={<Relationship />} />
          <Route path="/luyen-viet" element={<LuyenViet />} />
          <Route path="/lab" element={<Lab />} />
          {import.meta.env.DEV && (
            <Route path="/national-information" element={<NationalInfo />} />
          )}
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SpotifyPlayerProvider>
  );
}
