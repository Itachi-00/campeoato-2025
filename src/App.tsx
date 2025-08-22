import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Tournament from './components/Tournament';
import TeamGallery from './components/TeamGallery';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tournament/:category/:gender" element={<Tournament />} />
          <Route path="/tournament/:category/:gender/team/:teamId" element={<TeamGallery />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;