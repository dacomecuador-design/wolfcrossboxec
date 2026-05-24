import { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Shield, Calendar, Image, Video,
  Camera, BarChart3, Settings, LogOut, Menu, X, Search, Bell,
  ChevronLeft, ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Users, label: 'Alumnos', path: '/admin/alumnos' },
  { icon: Shield, label: 'Administradores', path: '/admin/admins' },
  { icon: Calendar, label: 'Horarios', path: '/admin/horarios' },
  { icon: Image, label: 'Galeria', path: '/admin/galeria' },
  { icon: Video, label: 'Videos', path: '/admin/videos' },
  { icon: Camera, label: 'Camaras', path: '/admin/camaras' },
  { icon: BarChart3, label: 'Monetizacion', path: '/admin/monetizacion' },
  { icon: Settings, label: 'Configuracion', path: '/admin/config' },
];

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isSuperAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const sidebarWidth = collapsed ? 'w-[70px]' : 'w-[260px]';

  return (
    <div className="min-h-[100dvh] bg-background flex">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-[100dvh] bg-surface border-r border-[#2a2a2a] z-50 flex flex-col transition-all duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${sidebarWidth}`}
      >
        {/* Logo */}
        <div className="h-[60px] flex items-center justify-between px-4 border-b border-[#2a2a2a]">
          {!collapsed && (
            <div>
              <span className="font-accent text-xl text-primary tracking-wider">WOLFCROSS</span>
              <span className="block text-[10px] text-[#666] font-accent tracking-wider">PANEL ADMIN</span>
            </div>
          )}
          {collapsed && <span className="font-accent text-xl text-primary mx-auto">P</span>}
          <button
            onClick={() => { setCollapsed(!collapsed); setMobileOpen(false); }}
            className="text-[#a0a0a0] hover:text-[#f5f5f5] transition-colors hidden lg:block"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
          <button onClick={() => setMobileOpen(false)} className="text-[#a0a0a0] lg:hidden">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            // Hide monetizacion for non-superadmin
            if (item.path === '/admin/monetizacion' && !isSuperAdmin) return null;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-md transition-all ${
                  isActive(item.path)
                    ? 'bg-primary/15 text-primary border-l-[3px] border-primary'
                    : 'text-[#a0a0a0] hover:bg-surface-elevated hover:text-[#f5f5f5]'
                } ${collapsed ? 'justify-center' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={20} />
                {!collapsed && <span className="text-sm font-bold">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-[#2a2a2a]">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-9 h-9 rounded-full bg-surface-elevated flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-primary">
                {user?.name?.charAt(0) || 'A'}
              </span>
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#f5f5f5] truncate">{user?.name}</p>
                <p className="text-xs text-[#666] capitalize">{user?.role}</p>
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className={`flex items-center gap-2 mt-3 text-xs text-[#666] hover:text-[#f5f5f5] transition-colors ${collapsed ? 'justify-center w-full' : ''}`}
          >
            <LogOut size={16} />
            {!collapsed && 'Cerrar sesion'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-[60px] bg-background border-b border-[#2a2a2a] flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(true)} className="text-[#a0a0a0] lg:hidden">
              <Menu size={20} />
            </button>
            <div>
              <p className="text-xs text-[#666]">Admin / {menuItems.find(m => isActive(m.path))?.label || ''}</p>
              <h1 className="text-base font-bold text-[#f5f5f5]">
                {menuItems.find(m => isActive(m.path))?.label || 'Dashboard'}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-surface border border-[#2a2a2a] rounded px-3 py-1.5">
              <Search size={16} className="text-[#666] mr-2" />
              <input type="text" placeholder="Buscar..." className="bg-transparent text-sm text-[#f5f5f5] placeholder:text-[#666] outline-none w-40" />
            </div>
            <button className="relative text-[#a0a0a0] hover:text-[#f5f5f5] transition-colors">
              <Bell size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center">
              <span className="text-xs font-bold text-primary">{user?.name?.charAt(0) || 'A'}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
