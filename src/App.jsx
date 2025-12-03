import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Moon, Sun, Loader } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LocaleProvider } from './contexts/LocaleContext';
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
    const saved = localStorage.getItem('appSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (typeof parsed.darkMode === 'boolean') {
          setDarkMode(parsed.darkMode);
        } else if (parsed.theme) {
          setDarkMode(parsed.theme !== 'light');
        }
      } catch {}
    }
  }, []);

  useEffect(() => {
    const applyFromDom = () => {
      const isLight = document.documentElement.classList.contains('light');
      setDarkMode(!isLight);
    };
    const onStorage = (e) => {
      if (e.key === 'appSettings') {
        try {
          const parsed = e.newValue ? JSON.parse(e.newValue) : null;
          if (parsed && typeof parsed.darkMode === 'boolean') {
            setDarkMode(parsed.darkMode);
          } else if (parsed && parsed.theme) {
            setDarkMode(parsed.theme !== 'light');
          } else {
            applyFromDom();
          }
        } catch {
          applyFromDom();
        }
      }
    };
    const onThemeChanged = () => applyFromDom();
    window.addEventListener('storage', onStorage);
    window.addEventListener('app:themeChanged', onThemeChanged);
    applyFromDom();
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('app:themeChanged', onThemeChanged);
    };
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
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
    <div className={darkMode 
      ? "min-h-screen bg-gradient-to-br from-navy-900 via-charcoal-900 to-charcoal-900 text-slate-100"
      : "min-h-screen bg-gradient-custom text-slate-900"}>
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
      
      {/* Botón flotante de modo oscuro/claro */}
      <motion.button
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => {
          const next = !darkMode;
          setDarkMode(next);
          if (next) {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
          } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
          }
          const saved = localStorage.getItem('appSettings');
          let parsed = {};
          try { parsed = saved ? JSON.parse(saved) : {}; } catch {}
          parsed.darkMode = next;
          parsed.theme = next ? 'dark' : 'light';
          localStorage.setItem('appSettings', JSON.stringify(parsed));
          const event = new Event('app:themeChanged');
          window.dispatchEvent(event);
        }}
        aria-label="Cambiar tema"
        className={
          `fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full ` +
          `shadow-2xl ring-1 ring-white/20 backdrop-blur-md ` +
          `${darkMode ? 'bg-slate-900/80 hover:bg-slate-800' : 'bg-white/80 hover:bg-white'} ` +
          `flex items-center justify-center transition-colors`
        }
      >
        {darkMode 
          ? <Sun className="w-6 h-6 text-slate-200" />
          : <Moon className="w-6 h-6 text-slate-700" />}
      </motion.button>
    </div>
  );
}

function App() {
  return (
    <LocaleProvider>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </LocaleProvider>
  );
}

export default App;
