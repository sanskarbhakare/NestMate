import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { OpeningAnimation } from './components/OpeningAnimation';
import LandingPage from './app/LandingPage';
import DesignSystemPage from './app/DesignSystemPage';
import LoginPage from './app/LoginPage';
import DashboardLayout from './app/DashboardLayout';
import DashboardHostel from './app/DashboardHostel';
import DashboardGym from './app/DashboardGym';
import DashboardMess from './app/DashboardMess';
import DashboardCampus from './app/DashboardCampus';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [showOpening, setShowOpening] = useState(() => {
    return sessionStorage.getItem('nestmate_intro_played') !== 'true';
  });

  const handleOpeningComplete = () => {
    sessionStorage.setItem('nestmate_intro_played', 'true');
    setShowOpening(false);
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        {showOpening && <OpeningAnimation onComplete={handleOpeningComplete} />}
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/design-system" element={<DesignSystemPage />} />
          
          {/* Protected Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route path="hostel" element={<DashboardHostel />} />
            <Route path="gym" element={<DashboardGym />} />
            <Route path="mess" element={<DashboardMess />} />
            <Route path="campus" element={<DashboardCampus />} />
          </Route>

          {/* Landing Page with Navbar & Footer */}
          <Route path="*" element={
            <div className="min-h-screen bg-[#0B1020] text-[#FFF4E0] flex flex-col font-sans selection:bg-[#FF5A4E] selection:text-white">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
