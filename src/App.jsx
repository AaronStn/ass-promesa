import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Moon, Sun, Loader } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

// Componente para proteger rutas
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-navy-900 to-charcoal-900 flex items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 text-slate-300"
        >
          <Loader className="w-12 h-12 text-slate-300 mx-auto" />
        </motion.div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Componente para rutas públicas
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-navy-900 to-charcoal-900 flex items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 text-slate-300"
        >
          <Loader className="w-12 h-12 text-slate-300 mx-auto" />
        </motion.div>
      </div>
    );
  }
  
  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

// Componente para rutas públicas sin header
const PublicRouteNoHeader = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-navy-900 to-charcoal-900 flex items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 text-slate-300"
        >
          <Loader className="w-12 h-12 text-slate-300 mx-auto" />
        </motion.div>
      </div>
    );
  }
  
  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

// Componente para rutas protegidas sin header
const ProtectedRouteNoHeader = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-navy-900 to-charcoal-900 flex items-center justify-center z-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 text-slate-300"
        >
          <Loader className="w-12 h-12 text-slate-300 mx-auto" />
        </motion.div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-navy-900 to-charcoal-900 flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="mb-4"
          >
            <Loader className="w-12 h-12 text-slate-300 mx-auto" />
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-300 mb-2">ASS Promesa</h2>
          <p className="text-slate-400">Cargando experiencia premium...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-charcoal-900 to-charcoal-900 text-slate-100">
      <Routes>
        {/* Ruta pública con header */}
        <Route path="/" element={
          <>
            <Header darkMode={darkMode} setDarkMode={setDarkMode} />
            <main className="scroll-smooth">
              <Hero />
              <About />
              <Services />
              <Testimonials />
              <Pricing />
              <Contact />
            </main>
            <Footer />
          </>
        } />
        
        {/* Ruta de login sin header */}
        <Route path="/login" element={
          <PublicRouteNoHeader>
            <Login />
          </PublicRouteNoHeader>
        } />
        
        {/* Ruta protegida sin header */}
        <Route path="/dashboard" element={
          <ProtectedRouteNoHeader>
            <Dashboard />
          </ProtectedRouteNoHeader>
        } />
      </Routes>
      
      {/* Dark Mode Toggle - solo en rutas públicas */}
      {!isAuthenticated && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setDarkMode(!darkMode)}
          className="fixed top-6 right-6 z-50 p-3 bg-slate-800 rounded-full shadow-lg hover:bg-slate-700 transition-colors"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </motion.button>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;