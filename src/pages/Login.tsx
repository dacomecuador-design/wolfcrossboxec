import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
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

export default function Login() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isLoading, isAuthenticated, navigate]);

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
    <div className="min-h-[100dvh] flex bg-background">
      {/* Visual Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img src="/assets/oly-1.jpg" alt="" className="absolute inset-0 w-full h-full object-cover brightness-[0.35]" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a]/80 to-[#0a0a0a]/60" />
        <div className="relative z-10 flex flex-col justify-between p-12">
          <Link to="/" className="font-accent text-2xl tracking-wider text-primary">WOLFCROSS</Link>
          <div>
            <p className="text-[28px] font-black text-[#f5f5f5] uppercase leading-tight max-w-[400px]">
              Cada entrenamiento cuenta. Cada rep cuenta.
            </p>
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-[420px]">
          <Link to="/" className="lg:hidden font-accent text-2xl tracking-wider text-primary block mb-8">WOLFCROSS</Link>
          <h1 className="text-3xl font-extrabold text-[#f5f5f5] mb-2">BIENVENIDO</h1>
          <p className="text-[#a0a0a0] mb-8">Ingresa a tu cuenta de WolfcrossBox.</p>

          <button
            onClick={() => { window.location.href = getOAuthUrl(); }}
            className="w-full py-4 bg-primary text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:bg-primary-light transition-all flex items-center justify-center gap-2"
          >
            <LogIn size={18} />
            Ingresar con Kimi OAuth
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#2a2a2a]" /></div>
            <div className="relative flex justify-center"><span className="bg-background px-4 text-xs text-[#666]">Acceso seguro con OAuth 2.0</span></div>
          </div>

          <div className="bg-surface border border-[#2a2a2a] rounded p-3 flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-[10px] text-primary font-bold">i</span>
            </div>
            <p className="text-xs text-[#666]">
              Al ingresar, aceptas nuestros terminos de uso. Tu cuenta se crea automaticamente en tu primer login.
            </p>
          </div>

          <p className="text-center text-sm text-[#a0a0a0] mt-6">
            <Link to="/" className="text-primary hover:underline">Volver al sitio</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
