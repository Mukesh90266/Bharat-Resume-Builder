import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';

// Pages
import LandingPage from './pages/LandingPage';
import FormBuilderPage from './pages/FormBuilderPage';
import VoiceInputPage from './pages/VoiceInputPage';
import PreviewPage from './pages/PreviewPage';
import PublicProfilePage from './pages/PublicProfilePage';
import VersionHistoryPage from './pages/VersionHistoryPage';
import CommentsPage from './pages/CommentsPage';

// Components
import Navbar from './components/Navbar';

function App() {
  return (
    <ResumeProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/form-builder" element={<FormBuilderPage />} />
            <Route path="/voice-input" element={<VoiceInputPage />} />
            <Route path="/preview/:id" element={<PreviewPage />} />
            <Route path="/profile/:publicId" element={<PublicProfilePage />} />
            <Route path="/versions/:id" element={<VersionHistoryPage />} />
            <Route path="/comments/:id" element={<CommentsPage />} />
          </Routes>
        </div>
      </Router>
    </ResumeProvider>
  );
}

export default App;