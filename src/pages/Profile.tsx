import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Calendar, ImageIcon, Clock, Trophy, Flame,
  TrendingUp, Award, Dumbbell, ChevronRight, LogOut
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GSAPReveal from '@/components/GSAPReveal';

const stats = [
  { icon: Flame, label: 'Dias consecutivos', value: '12', color: 'text-orange-500' },
  { icon: Dumbbell, label: 'Entrenamientos', value: '47', color: 'text-primary' },
  { icon: Trophy, label: 'Logros', value: '8', color: 'text-yellow-500' },
  { icon: Clock, label: 'Horas totales', value: '63', color: 'text-accent' },
];

const achievements = [
  { name: 'Primer WOD', desc: 'Completa tu primer entrenamiento', earned: true, date: '15 Ene 2025' },
  { name: 'Constante', desc: '7 dias seguidos entrenando', earned: true, date: '28 Feb 2025' },
  { name: 'Fuerza', desc: 'Levanta 100kg en deadlift', earned: true, date: '10 Mar 2025' },
  { name: 'Maratonista', desc: '50 entrenamientos completados', earned: true, date: '5 Abr 2025' },
  { name: 'Muay Thai', desc: 'Termina un WOD de 30 minutos', earned: false, date: '' },
  { name: 'Dominante', desc: '10 muscle-ups seguidos', earned: false, date: '' },
];

const recentWODs = [
  { date: '23 May 2026', name: 'Fran', time: '4:32', type: 'WOD' },
  { date: '21 May 2026', name: 'Murph', time: '42:15', type: 'Hero' },
  { date: '19 May 2026', name: 'Cindy', time: '20 rondas', type: 'AMRAP' },
  { date: '17 May 2026', name: 'Grace', time: '3:45', type: 'WOD' },
  { date: '15 May 2026', name: 'Open 24.1', time: '8:22', type: 'Open' },
];

const galleryViews = [
  { src: '/assets/wod-1.jpg', date: '24 May 2026' },
  { src: '/assets/wod-2.jpg', date: '22 May 2026' },
  { src: '/assets/wod-3.jpg', date: '20 May 2026' },
  { src: '/assets/oly-1.jpg', date: '18 May 2026' },
];

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'history'>('overview');

  const handleLogout = () => {
    logout();
    toast.success('Sesion cerrada correctamente');
  };

  return (
    <div className="min-h-[100dvh] bg-background">
      <Header />

      <main className="pt-[70px]">
        {/* Profile Hero */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/assets/hero-bg.jpg" alt="" className="w-full h-full object-cover brightness-[0.2]" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 to-background" />
          </div>

          <div className="relative z-10 max-w-content mx-auto px-5 lg:px-12">
            <GSAPReveal variant="fade-up">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative">
                  <img
                    src="/assets/logo-wolf.jpeg"
                    alt=""
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-[3px] border-primary/60 shadow-glow"
                  />
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-success flex items-center justify-center border-2 border-background">
                    <Trophy size={14} className="text-[#0a0a0a]" />
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <h1 className="text-3xl sm:text-4xl font-black text-[#f5f5f5]">{user?.name || 'Alumno'}</h1>
                  <p className="text-[#a0a0a0] mt-1">{user?.email || 'alumno@wolfcrossboxec.com'}</p>
                  <div className="flex items-center gap-3 mt-3 justify-center sm:justify-start">
                    <span className="text-xs font-accent tracking-wider text-primary bg-primary/15 px-3 py-1 rounded-full">
                      MIEMBRO ACTIVO
                    </span>
                    <span className="text-xs text-[#666] font-mono">Desde Ene 2025</span>
                  </div>
                </div>
              </div>
            </GSAPReveal>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="max-w-content mx-auto px-5 lg:px-12 -mt-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((stat, i) => (
              <GSAPReveal key={stat.label} delay={i * 0.1} variant="scale-in">
                <div className="bg-surface border border-[#2a2a2a] rounded-lg p-4 text-center hover:border-primary/30 transition-all">
                  <stat.icon size={24} className={`${stat.color} mx-auto mb-2`} />
                  <p className="text-2xl font-black text-[#f5f5f5]">{stat.value}</p>
                  <p className="text-xs text-[#666] mt-0.5">{stat.label}</p>
                </div>
              </GSAPReveal>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <section className="max-w-content mx-auto px-5 lg:px-12 mt-8">
          <div className="flex gap-1 bg-surface rounded-lg p-1 border border-[#2a2a2a]">
            {[
              { key: 'overview' as const, label: 'Resumen', icon: TrendingUp },
              { key: 'achievements' as const, label: 'Logros', icon: Award },
              { key: 'history' as const, label: 'Historial', icon: Calendar },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-bold transition-all ${
                  activeTab === tab.key
                    ? 'bg-gradient-logo text-[#0a0a0a]'
                    : 'text-[#a0a0a0] hover:text-[#f5f5f5]'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-6 pb-16">
            {/* Overview */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Recent WODs */}
                <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[#f5f5f5] flex items-center gap-2">
                      <Dumbbell size={18} className="text-primary" /> Ultimos WODs
                    </h3>
                    <button onClick={() => setActiveTab('history')} className="text-xs text-primary flex items-center gap-1 hover:underline">
                      Ver todo <ChevronRight size={14} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    {recentWODs.slice(0, 3).map((wod, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-[#2a2a2a] last:border-0">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono text-[#666]">{wod.date}</span>
                          <span className="text-sm font-bold text-[#f5f5f5]">{wod.name}</span>
                          <span className="text-[10px] font-accent tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded">{wod.type}</span>
                        </div>
                        <span className="text-sm font-mono text-primary">{wod.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Photos */}
                <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[#f5f5f5] flex items-center gap-2">
                      <ImageIcon size={18} className="text-primary" /> Fotos vistas
                    </h3>
                    <Link to="/" className="text-xs text-primary flex items-center gap-1 hover:underline">
                      Ver galeria <ChevronRight size={14} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {galleryViews.map((photo, i) => (
                      <div key={i} className="aspect-square rounded overflow-hidden">
                        <img src={photo.src} alt="" className="w-full h-full object-cover hover:scale-110 transition-transform" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Class */}
                <div className="bg-gradient-logo/10 border border-primary/30 rounded-lg p-6">
                  <h3 className="font-bold text-[#f5f5f5] mb-2 flex items-center gap-2">
                    <Calendar size={18} className="text-primary" /> Proxima clase
                  </h3>
                  <p className="text-sm text-[#a0a0a0]">Miercoles 28 Mayo — 19:00</p>
                  <p className="text-sm text-primary font-bold mt-1">Weightlifting con Coach Martin</p>
                </div>
              </div>
            )}

            {/* Achievements */}
            {activeTab === 'achievements' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((ach, i) => (
                  <GSAPReveal key={ach.name} delay={i * 0.08} variant="scale-in">
                    <div className={`bg-surface border rounded-lg p-5 transition-all ${
                      ach.earned ? 'border-primary/30' : 'border-[#2a2a2a] opacity-50'
                    }`}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                        ach.earned ? 'bg-primary/15' : 'bg-[#2a2a2a]'
                      }`}>
                        <Trophy size={18} className={ach.earned ? 'text-primary' : 'text-[#666]'} />
                      </div>
                      <h4 className="font-bold text-[#f5f5f5] text-sm">{ach.name}</h4>
                      <p className="text-xs text-[#666] mt-1">{ach.desc}</p>
                      {ach.earned && (
                        <p className="text-[10px] font-mono text-primary mt-2">{ach.date}</p>
                      )}
                    </div>
                  </GSAPReveal>
                ))}
              </div>
            )}

            {/* History */}
            {activeTab === 'history' && (
              <div className="bg-surface border border-[#2a2a2a] rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-surface-elevated text-xs text-[#666] uppercase tracking-wider">
                      <th className="text-left p-4 font-bold">Fecha</th>
                      <th className="text-left p-4 font-bold">WOD</th>
                      <th className="text-left p-4 font-bold">Tipo</th>
                      <th className="text-left p-4 font-bold">Resultado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentWODs.map((wod, i) => (
                      <tr key={i} className="border-t border-[#2a2a2a] hover:bg-surface-elevated transition-colors">
                        <td className="p-4 text-sm text-[#a0a0a0] font-mono">{wod.date}</td>
                        <td className="p-4 text-sm font-bold text-[#f5f5f5]">{wod.name}</td>
                        <td className="p-4"><span className="text-[10px] font-accent tracking-wider text-primary bg-primary/15 px-2 py-0.5 rounded">{wod.type}</span></td>
                        <td className="p-4 text-sm font-mono text-primary">{wod.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Logout */}
            <div className="mt-8 text-center">
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#2a2a2a] text-[#a0a0a0] rounded-lg hover:border-destructive hover:text-destructive transition-all text-sm font-bold"
              >
                <LogOut size={16} /> Cerrar sesion
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
