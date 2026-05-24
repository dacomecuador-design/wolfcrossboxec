import { useState, useMemo } from 'react';
import { MessageCircle, Clock, X } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import GSAPReveal from '@/components/GSAPReveal';
import { trpc } from '@/providers/trpc';

const WEEKDAY_SHORT = ['LUN', 'MAR', 'MIE', 'JUE', 'VIE'];
const DAY_MAP = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];

const SPECIAL_CLASSES = [
  {
    title: 'Weightlifting',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h4"/><path d="M18 12h4"/><path d="M6 12v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/><path d="M6 12v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2"/>
      </svg>
    ),
    desc: 'Tecnica de levantamiento olimpico',
  },
  {
    title: 'Gymnastics',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="2"/><path d="M9 10h6"/><path d="M10 10v8l-2 3"/><path d="M14 10v8l2 3"/>
      </svg>
    ),
    desc: 'Movimientos gimnasticos y cuerpo libre',
  },
  {
    title: 'Mobility',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4"/><path d="m5 5 2.8 2.8"/><path d="m17 5-2.8 2.8"/><circle cx="12" cy="12" r="4"/><path d="M15 16l-3 6-3-6"/>
      </svg>
    ),
    desc: 'Movilidad y recuperacion activa',
  },
];

export default function ScheduleSection() {
  const [view, setView] = useState<'weekday' | 'saturday' | 'sunday'>('weekday');
  const { data: schedules, isLoading } = trpc.schedule.listPublic.useQuery();

  // Build schedule matrices from database data
  const { morningHours, eveningHours, morningClasses, eveningClasses, saturdaySchedules } = useMemo(() => {
    if (!schedules) {
      return { morningHours: [], eveningHours: [], morningClasses: {}, eveningClasses: {}, saturdaySchedules: [] };
    }

    // Filter weekday schedules (monday-friday)
    const weekdayScheds = schedules.filter((s: any) => DAY_MAP.includes(s.dayOfWeek));
    const saturdayScheds = schedules.filter((s: any) => s.dayOfWeek === 'saturday');

    // Group by hour
    const allHours = [...new Set(weekdayScheds.map((s: any) => s.startTime))].sort();
    const morningH = allHours.filter((h: string) => parseInt(h.split(':')[0]) < 12);
    const eveningH = allHours.filter((h: string) => parseInt(h.split(':')[0]) >= 12);

    // Build class matrices: Record<hour, string[] (5 days)>
    const morningC: Record<string, string[]> = {};
    const eveningC: Record<string, string[]> = {};

    morningH.forEach((hour: string) => {
      morningC[hour] = DAY_MAP.map((day) => {
        const s = weekdayScheds.find((x: any) => x.dayOfWeek === day && x.startTime === hour);
        return s?.classType || '-';
      });
    });

    eveningH.forEach((hour: string) => {
      eveningC[hour] = DAY_MAP.map((day) => {
        const s = weekdayScheds.find((x: any) => x.dayOfWeek === day && x.startTime === hour);
        return s?.classType || '-';
      });
    });

    return {
      morningHours: morningH,
      eveningHours: eveningH,
      morningClasses: morningC,
      eveningClasses: eveningC,
      saturdaySchedules: saturdayScheds,
    };
  }, [schedules]);

  return (
    <section id="horarios" className="bg-background py-24 lg:py-32">
      <div className="max-w-content mx-auto px-5 lg:px-12">
        <SectionHeader
          label="HORARIOS"
          title="ENCONTRA TU MEJOR MOMENTO"
          description="Entrenamientos de crosstraining adaptados a tu rutina. Clases de 60 minutos guiadas por nuestros coaches."
        />

        {/* Toggle */}
        <GSAPReveal delay={0.1} className="flex justify-center gap-2 mt-12 mb-12 flex-wrap">
          <button
            onClick={() => setView('weekday')}
            className={`px-6 py-3 font-bold text-sm uppercase tracking-wider rounded transition-all ${
              view === 'weekday'
                ? 'bg-gradient-logo text-[#0a0a0a]'
                : 'bg-surface border border-[#2a2a2a] text-[#a0a0a0] hover:text-[#f5f5f5]'
            }`}
          >
            Lunes a Viernes
          </button>
          <button
            onClick={() => setView('saturday')}
            className={`px-6 py-3 font-bold text-sm uppercase tracking-wider rounded transition-all ${
              view === 'saturday'
                ? 'bg-gradient-logo text-[#0a0a0a]'
                : 'bg-surface border border-[#2a2a2a] text-[#a0a0a0] hover:text-[#f5f5f5]'
            }`}
          >
            Sabado
          </button>
          <button
            onClick={() => setView('sunday')}
            className={`px-6 py-3 font-bold text-sm uppercase tracking-wider rounded transition-all ${
              view === 'sunday'
                ? 'bg-gradient-logo text-[#0a0a0a]'
                : 'bg-surface border border-[#2a2a2a] text-[#a0a0a0] hover:text-[#f5f5f5]'
            }`}
          >
            Domingo
          </button>
        </GSAPReveal>

        {isLoading ? (
          <div className="text-center py-12 text-[#666]">Cargando horarios...</div>
        ) : (
          <>
            {/* Weekday Schedule */}
            {view === 'weekday' && (
              <div className="overflow-x-auto scrollbar-hide">
                <div className="min-w-[900px]">
                  {/* Header */}
                  <div className="grid grid-cols-6 gap-2 mb-3">
                    <div className="text-xs font-mono text-[#666] uppercase tracking-wider p-2">Hora</div>
                    {WEEKDAY_SHORT.map((d) => (
                      <div key={d} className="text-xs font-bold text-[#a0a0a0] uppercase tracking-wider text-center p-2">
                        {d}
                      </div>
                    ))}
                  </div>

                  {/* Morning section */}
                  {morningHours.length > 0 && (
                    <>
                      <div className="flex items-center gap-3 mb-2 mt-4">
                        <Clock size={14} className="text-primary" />
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">Turno Manana</span>
                        <div className="flex-1 h-px bg-[#2a2a2a]" />
                      </div>
                      {morningHours.map((hour, hi) => (
                        <div key={hour} className="grid grid-cols-6 gap-2 mb-2">
                          <div className="text-xs font-mono text-[#666] p-3 flex items-center">{hour}</div>
                          {morningClasses[hour]?.map((cls: string, ci: number) => (
                            <GSAPReveal key={ci} delay={ci * 0.08 + hi * 0.04} variant="scale-in" duration={0.3}>
                              <div className={`p-3 rounded border transition-all ${
                                cls === '-' ? 'bg-surface/30 border-[#2a2a2a]/30 text-[#555]' : 'bg-surface border-[#2a2a2a] text-[#f5f5f5] hover:border-primary/50'
                              }`}>
                                <div className="text-xs font-bold">{cls}</div>
                              </div>
                            </GSAPReveal>
                          ))}
                        </div>
                      ))}
                    </>
                  )}

                  {/* Evening section */}
                  {eveningHours.length > 0 && (
                    <>
                      <div className="flex items-center gap-3 mb-2 mt-6">
                        <Clock size={14} className="text-accent" />
                        <span className="text-xs font-bold text-accent uppercase tracking-wider">Turno Tarde</span>
                        <div className="flex-1 h-px bg-[#2a2a2a]" />
                      </div>
                      {eveningHours.map((hour, hi) => (
                        <div key={hour} className="grid grid-cols-6 gap-2 mb-2">
                          <div className="text-xs font-mono text-[#666] p-3 flex items-center">{hour}</div>
                          {eveningClasses[hour]?.map((cls: string, ci: number) => (
                            <GSAPReveal key={ci} delay={ci * 0.08 + hi * 0.04} variant="scale-in" duration={0.3}>
                              <div className={`p-3 rounded border transition-all hover:scale-[1.02] cursor-default ${
                                cls === 'Open Box'
                                  ? 'bg-surface/50 border-[#2a2a2a]/50 text-[#a0a0a0]'
                                  : cls === '-'
                                  ? 'bg-surface/30 border-[#2a2a2a]/30 text-[#555]'
                                  : 'bg-surface border-[#2a2a2a] text-[#f5f5f5] hover:border-primary/50'
                              }`}>
                                <div className="text-xs font-bold">{cls}</div>
                              </div>
                            </GSAPReveal>
                          ))}
                        </div>
                      ))}
                    </>
                  )}

                  {morningHours.length === 0 && eveningHours.length === 0 && (
                    <div className="text-center py-12 text-[#666]">No hay horarios cargados para entre semana.</div>
                  )}
                </div>
              </div>
            )}

            {/* Saturday */}
            {view === 'saturday' && (
              saturdaySchedules.length > 0 ? (
                <div className="overflow-x-auto">
                  <div className="max-w-lg mx-auto">
                    <h3 className="text-center text-xl font-bold text-[#f5f5f5] mb-6">Horarios de Sabado</h3>
                    <div className="space-y-3">
                      {saturdaySchedules.map((s: any, i: number) => (
                        <GSAPReveal key={s.id} delay={i * 0.1} variant="scale-in">
                          <div className="bg-surface border border-[#2a2a2a] rounded-lg p-4 flex items-center justify-between hover:border-primary/30 transition-all">
                            <div>
                              <div className="text-xs font-bold text-primary">{s.classType}</div>
                              <div className="text-xs text-[#a0a0a0]">{s.trainer || 'Coach'}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-mono text-[#f5f5f5]">{s.startTime} - {s.endTime}</div>
                              {s.notes && <div className="text-[10px] text-[#666]">{s.notes}</div>}
                            </div>
                          </div>
                        </GSAPReveal>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-lg mx-auto text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-4">
                    <Clock size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-[#f5f5f5] mb-2">Horario a confirmar</h3>
                  <p className="text-sm text-[#a0a0a0] mb-6">
                    Los sabados el horario puede variar segun la programacion de la semana. Consultanos para saber los horarios disponibles.
                  </p>
                  <a
                    href="https://wa.me/593968586950?text=Hola!%20Quiero%20saber%20el%20horario%20de%20los%20sabados"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-logo text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:brightness-110 transition-all shadow-glow"
                  >
                    <MessageCircle size={18} /> Consultar por WhatsApp
                  </a>
                </div>
              )
            )}

            {/* Sunday */}
            {view === 'sunday' && (
              <div className="max-w-lg mx-auto text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#2a2a2a] flex items-center justify-center mx-auto mb-4">
                  <X size={32} className="text-[#666]" />
                </div>
                <h3 className="text-xl font-bold text-[#f5f5f5] mb-2">Cerrado</h3>
                <p className="text-sm text-[#a0a0a0] mb-2">
                  Los domingos el box permanece cerrado. Es tu dia de descanso y recuperacion.
                </p>
                <p className="text-xs text-[#666]">
                  Te esperamos el lunes con toda la energia.
                </p>
              </div>
            )}

            {/* Special Classes */}
            <div className="flex flex-wrap gap-4 justify-center mt-12">
              {SPECIAL_CLASSES.map((sc, i) => (
                <GSAPReveal key={sc.title} delay={i * 0.15} variant="scale-in">
                  <div className="bg-surface border border-[#2a2a2a] rounded-lg p-5 max-w-[260px] hover:border-primary/30 transition-all">
                    <div className="text-primary mb-2">{sc.icon}</div>
                    <h4 className="font-bold text-[#f5f5f5] text-sm mb-1">{sc.title}</h4>
                    <p className="text-xs text-[#a0a0a0]">{sc.desc}</p>
                  </div>
                </GSAPReveal>
              ))}
            </div>
          </>
        )}

        {/* Note */}
        <p className="text-center text-xs text-[#666] mt-8 flex items-center justify-center gap-2">
          <MessageCircle size={14} />
          Los horarios pueden variar en feriados y dias especiales. Consulta por WhatsApp para confirmar.
        </p>
      </div>
    </section>
  );
}
