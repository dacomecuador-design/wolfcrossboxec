import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Toaster from '@/components/Toaster';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Profile from '@/pages/Profile';
import AdminLogin from '@/pages/AdminLogin';
import AdminLayout from '@/pages/AdminLayout';
import Dashboard from '@/pages/Dashboard';
import Students from '@/pages/Students';
import Admins from '@/pages/Admins';
import HorariosAdmin from '@/pages/HorariosAdmin';
import GalleryAdmin from '@/pages/GalleryAdmin';
import VideosAdmin from '@/pages/VideosAdmin';
import Cameras from '@/pages/Cameras';
import Monetization from '@/pages/Monetization';
import SettingsPage from '@/pages/Settings';

function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth();
  return isAdmin ? <>{children}</> : <Navigate to="/admin/login" replace />;
}

function SuperAdminRoute({ children }: { children: React.ReactNode }) {
  const { isSuperAdmin } = useAuth();
  return isSuperAdmin ? <>{children}</> : <Navigate to="/admin" replace />;
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Public */}
        <Route path="/" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <Home />
          </motion.div>
        } />
        <Route path="/login" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <Login />
          </motion.div>
        } />
        <Route path="/registro" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <Register />
          </motion.div>
        } />
        <Route path="/perfil" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <Profile />
          </motion.div>
        } />
        <Route path="/recuperar-password" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <Login />
          </motion.div>
        } />

        {/* Admin Login */}
        <Route path="/admin/login" element={
          <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
            <AdminLogin />
          </motion.div>
        } />

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="alumnos" element={<Students />} />
          <Route path="admins" element={<SuperAdminRoute><Admins /></SuperAdminRoute>} />
          <Route path="horarios" element={<HorariosAdmin />} />
          <Route path="galeria" element={<GalleryAdmin />} />
          <Route path="videos" element={<VideosAdmin />} />
          <Route path="camaras" element={<Cameras />} />
          <Route path="monetizacion" element={<SuperAdminRoute><Monetization /></SuperAdminRoute>} />
          <Route path="config" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AnimatedRoutes />
      <Toaster />
    </AuthProvider>
  );
}
