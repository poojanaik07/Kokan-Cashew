import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User } from './types.js';

// Public Components
import Navbar from './components/Navbar.js';
import Footer from './components/Footer.js';
import PublicHome from './components/PublicHome.js';
import PublicAbout from './components/PublicAbout.js';
import PublicContact from './components/PublicContact.js';
import Login from './components/Login.js';

// Dashboards
import AdminDashboard from './components/AdminDashboard.js';
import StaffDashboard from './components/StaffDashboard.js';
import WorkerDashboard from './components/WorkerDashboard.js';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Initialize and check local storage for session and theme
  useEffect(() => {
    // Check local storage for persistent session
    const storedUser = localStorage.getItem('konkan_user');
    const storedToken = localStorage.getItem('konkan_token');
    
    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setCurrentUser(parsedUser);
        setToken(storedToken);
        setCurrentPage('dashboard');
      } catch (e) {
        localStorage.removeItem('konkan_user');
        localStorage.removeItem('konkan_token');
      }
    }

    // Check system preference or storage for dark mode
    const storedTheme = localStorage.getItem('konkan_theme');
    if (storedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newVal = !darkMode;
    setDarkMode(newVal);
    if (newVal) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('konkan_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('konkan_theme', 'light');
    }
  };

  const handleLoginSuccess = (user: User, tokenString: string) => {
    setCurrentUser(user);
    setToken(tokenString);
    localStorage.setItem('konkan_user', JSON.stringify(user));
    localStorage.setItem('konkan_token', tokenString);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setToken(null);
    localStorage.removeItem('konkan_user');
    localStorage.removeItem('konkan_token');
    setCurrentPage('login');
  };

  // Switch to correct dashboard based on role
  const renderDashboard = () => {
    if (!currentUser) return <Login onLoginSuccess={handleLoginSuccess} />;

    switch (currentUser.role) {
      case 'ADMIN':
        return <AdminDashboard currentUser={currentUser} onLogout={handleLogout} />;
      case 'STAFF':
        return <StaffDashboard currentUser={currentUser} onLogout={handleLogout} />;
      case 'WORKER':
        return <WorkerDashboard currentUser={currentUser} onLogout={handleLogout} />;
      default:
        return <Login onLoginSuccess={handleLoginSuccess} />;
    }
  };

  const isDashboardView = currentPage === 'dashboard' && currentUser !== null;

  return (
    <div className="min-h-screen bg-brand-cream text-slate-800 dark:bg-slate-950 dark:text-slate-100 flex flex-col transition-colors duration-300">
      
      {/* 1. Global sticky top navigation (Hides footer & normal nav when in full dashboard to optimize space) */}
      {!isDashboardView && (
        <Navbar 
          activeTab={currentPage as any}
          setActiveTab={(page) => {
            if (page === 'dashboard' && !currentUser) {
              setCurrentPage('login');
            } else {
              setCurrentPage(page);
            }
          }}
          user={currentUser}
          onLogout={handleLogout}
          theme={darkMode ? 'dark' : 'light'}
          toggleTheme={toggleDarkMode}
        />
      )}

      {/* 2. Page Viewport with smooth reveal transitions */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {currentPage === 'home' && <PublicHome setActiveTab={setCurrentPage as any} />}
            {currentPage === 'about' && <PublicAbout />}
            {currentPage === 'contact' && <PublicContact />}
            {currentPage === 'login' && <Login onLoginSuccess={handleLoginSuccess} />}
            {currentPage === 'dashboard' && renderDashboard()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Global footer (hidden inside full dashboards) */}
      {!isDashboardView && (
        <Footer setActiveTab={setCurrentPage as any} />
      )}

    </div>
  );
}
