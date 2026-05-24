import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function AdminLogin() {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in as admin
  useEffect(() => {
    if (!isLoading && isAuthenticated && isAdmin) {
      navigate('/admin', { replace: true });
    }
  }, [isLoading, isAuthenticated, isAdmin, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-[#666] mt-4">Verificando sesion...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-[420px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-accent text-3xl tracking-wider text-primary">WOLFCROSS</h1>
          <p className="font-accent text-xs tracking-[0.1em] text-[#666] mt-1">PANEL DE ADMINISTRACION</p>
        </div>

        <div className="bg-surface border border-[#2a2a2a] rounded-lg p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={32} className="text-primary" />
            </div>
            <h2 className="text-xl font-extrabold text-[#f5f5f5] mb-1">ACCESO ADMINISTRATIVO</h2>
            <p className="text-sm text-[#a0a0a0]">Solo para personal autorizado.</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => { window.location.href = getOAuthUrl(); }}
              className="w-full py-4 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all flex items-center justify-center gap-2"
            >
              <LogIn size={18} />
              Ingresar con Kimi OAuth
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#2a2a2a]" /></div>
              <div className="relative flex justify-center"><span className="bg-surface px-4 text-xs text-[#666]">Acceso seguro</span></div>
            </div>

            <div className="bg-surface-elevated border border-[#2a2a2a] rounded p-3 flex items-start gap-3">
              <ShieldCheck size={16} className="text-[#666] shrink-0 mt-0.5" />
              <p className="text-xs text-[#666]">
                Este acceso esta monitoreado. Solo los usuarios con rol de administrador pueden acceder al panel. Si no tienes permisos, seras redirigido al inicio.
              </p>
            </div>

            {isAuthenticated && !isAdmin && (
              <div className="bg-destructive/15 border border-destructive text-destructive px-4 py-3 rounded text-sm text-center">
                Tu cuenta no tiene permisos de administrador.
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-[#666] mt-6">
          <Link to="/" className="text-primary hover:underline">Volver al sitio</Link>
        </p>
      </div>
    </div>
  );
}
