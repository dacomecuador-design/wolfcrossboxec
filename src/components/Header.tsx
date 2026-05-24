import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useHeaderState } from '@/hooks/useHeaderState';
import { useAuth } from '@/contexts/AuthContext';

const navLinks = [
  { label: 'Inicio', id: 'inicio' },
  { label: 'Horarios', id: 'horarios' },
  { label: 'Galeria', id: 'galeria' },
  { label: 'Entrenadores', id: 'entrenadores' },
  { label: 'Precios', id: 'precios' },
  { label: 'Contacto', id: 'contacto' },
];

export default function Header() {
  const isScrolled = useHeaderState(100);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isAdmin, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[70px] transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#2a2a2a]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-content mx-auto h-full flex items-center justify-between px-5 lg:px-12">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <img 
              src="/assets/logo-wolf.jpeg" 
              alt="WolfcrossBox" 
              className="h-10 w-10 rounded-full object-cover border-2 border-primary/50"
            />
            <div className="flex flex-col">
              <span className="font-accent text-lg tracking-wider text-[#f5f5f5] leading-tight">WOLFCROSS</span>
              <span className="font-accent text-[10px] tracking-widest text-[#666] leading-tight">CROSSTRAINING &middot; DURAN</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-bold text-[#a0a0a0] hover:text-[#f5f5f5] transition-colors uppercase tracking-wide bg-transparent border-none cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="text-sm font-bold text-primary hover:text-primary-light transition-colors uppercase tracking-wide"
              >
                Panel
              </Link>
            )}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                to={isAdmin ? '/admin' : '/perfil'}
                className="hidden lg:inline-flex items-center px-6 py-2.5 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all hover:scale-[1.02]"
              >
                {isAdmin ? 'Panel Admin' : 'Mi Cuenta'}
              </Link>
            ) : (
              <Link
                to="/registro"
                className="hidden lg:inline-flex items-center px-6 py-2.5 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all hover:scale-[1.02]"
              >
                Inscribite
              </Link>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-[#f5f5f5] p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0a0a0a]/98 backdrop-blur-xl lg:hidden flex flex-col items-center justify-center gap-8">
          <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-6 text-white">
            <X size={28} />
          </button>
          
          <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 mb-4">
            <img src="/assets/logo-wolf.jpeg" alt="WolfcrossBox" className="h-14 w-14 rounded-full object-cover border-2 border-primary/50" />
          </Link>
          
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-2xl font-bold text-white hover:text-primary transition-colors uppercase tracking-wider bg-transparent border-none cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          {isAdmin && (
            <Link to="/admin" onClick={() => setMobileOpen(false)} className="text-2xl font-bold text-primary uppercase tracking-wider">
              Panel Admin
            </Link>
          )}
          {isAuthenticated ? (
            <div className="text-center mt-4">
              <p className="text-[#666] text-sm mb-2">{user?.name}</p>
              <Link
                to={isAdmin ? '/admin' : '/perfil'}
                onClick={() => setMobileOpen(false)}
                className="inline-flex px-8 py-3 bg-primary text-[#0a0a0a] font-bold uppercase tracking-wider rounded"
              >
                {isAdmin ? 'Panel Admin' : 'Mi Cuenta'}
              </Link>
            </div>
          ) : (
            <Link
              to="/registro"
              onClick={() => setMobileOpen(false)}
              className="px-8 py-3 bg-primary text-[#0a0a0a] font-bold uppercase tracking-wider rounded mt-4"
            >
              Inscribite
            </Link>
          )}
        </div>
      )}
    </>
  );
}
