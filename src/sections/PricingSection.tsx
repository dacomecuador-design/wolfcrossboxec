import { Check, Zap, Crown, Flame } from 'lucide-react';
import GSAPReveal from '@/components/GSAPReveal';
import { trpc } from '@/providers/trpc';

const iconMap: Record<string, React.ElementType> = {
  'drop-in': Flame,
  'semanal': Flame,
  'basico-mensual': Flame,
  'elite-mensual': Zap,
  'premium-mensual': Crown,
  'trimestral': Crown,
  'semestral': Crown,
  'anual': Crown,
};

const periodLabels: Record<string, string> = {
  'daily': 'dia',
  'weekly': 'semana',
  'monthly': 'mes',
  'quarterly': 'trimestre',
  'biannual': 'semestre',
  'annual': 'anio',
};

export default function PricingSection() {
  const { data: plans, isLoading } = trpc.membership.listPublic.useQuery();

  // Filter to show most relevant plans on landing (or all active ones)
  const displayPlans = (plans || [])
    .filter((p: any) => p.isActive)
    .sort((a: any, b: any) => a.sortOrder - b.sortOrder)
    .slice(0, 6); // Show up to 6 plans

  // Take the 3 most important for the main display
  const mainPlans = displayPlans.slice(0, 3);

  return (
    <section id="precios" className="bg-background py-24 lg:py-32">
      <div className="max-w-content mx-auto px-5 lg:px-12">
        <GSAPReveal variant="fade-up" className="text-center">
          <span className="font-accent text-lg sm:text-xl md:text-2xl tracking-[0.15em] text-gradient-primary">
            MEMBRESIAS
          </span>
          <h2 className="text-[clamp(36px,5vw,72px)] font-extrabold text-[#f5f5f5] uppercase tracking-tight leading-none mt-2">
            ELEGi TU PLAN
          </h2>
          <p className="text-[#a0a0a0] text-lg mt-4 max-w-xl mx-auto">
            Sin letra chica. Sin contratos de permanencia. Solo entrenar duro.
          </p>
        </GSAPReveal>

        {isLoading ? (
          <div className="text-center py-12 text-[#666]">Cargando planes...</div>
        ) : mainPlans.length === 0 ? (
          <div className="text-center py-12 text-[#666]">Planes no disponibles</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {mainPlans.map((plan: any, i: number) => {
                const Icon = iconMap[plan.slug] || Zap;
                const isPopular = plan.isPopular;
                const period = periodLabels[plan.duration] || plan.duration;

                // Build features from plan data
                const features = [
                  plan.duration === 'monthly' && plan.sessionsPerWeek ? `${plan.sessionsPerWeek} clases por semana` : 'Clases incluidas',
                  'Acceso a WODs grupales',
                  plan.includesOpenGym ? 'Open Box libre' : null,
                  plan.includesPersonalTraining ? 'Entrenamiento personal' : null,
                  plan.includesNutrition ? 'Plan de nutricion' : null,
                  'Duchas y lockers',
                ].filter(Boolean) as string[];

                return (
                  <GSAPReveal key={plan.id} delay={i * 0.15} variant="scale-in">
                    <div className={`relative rounded-lg p-6 lg:p-8 h-full flex flex-col ${
                      isPopular
                        ? 'bg-surface border-2 border-primary shadow-glow'
                        : 'bg-surface border border-[#2a2a2a] hover:border-[#3a3a3a]'
                    } transition-all`}>
                      {isPopular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="bg-gradient-logo text-[#0a0a0a] text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                            Recomendado
                          </span>
                        </div>
                      )}

                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                        isPopular ? 'bg-primary/15' : 'bg-surface-elevated'
                      }`}>
                        <Icon size={24} className={isPopular ? 'text-primary' : 'text-[#a0a0a0]'} />
                      </div>

                      <h3 className="font-accent text-2xl tracking-wider text-[#f5f5f5]">{plan.name}</h3>
                      <p className="text-sm text-[#666] mt-1">{plan.description}</p>

                      <div className="mt-4 mb-6">
                        <span className="text-4xl font-black text-[#f5f5f5]">${plan.currentPrice}</span>
                        <span className="text-sm text-[#666] ml-1">/{period}</span>
                        {plan.promoPrice && (
                          <div className="mt-1">
                            <span className="text-sm text-[#666] line-through">${plan.promoPrice}</span>
                            <span className="text-xs text-success ml-2">PROMO</span>
                          </div>
                        )}
                      </div>

                      <ul className="space-y-3 flex-1">
                        {features.map((feature: string, fi: number) => (
                          <li key={fi} className="flex items-start gap-2.5 text-sm text-[#a0a0a0]">
                            <Check size={16} className="text-primary mt-0.5 shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={`https://wa.me/593968586950?text=Hola!%20Quiero%20contratar%20el%20plan%20${encodeURIComponent(plan.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full mt-6 py-3.5 font-bold text-sm uppercase tracking-wider rounded text-center transition-all hover:scale-[1.02] active:scale-[0.98] ${
                          isPopular
                            ? 'bg-gradient-logo text-[#0a0a0a] shadow-glow'
                            : 'border border-[#2a2a2a] text-[#f5f5f5] hover:border-primary hover:text-primary'
                        }`}
                      >
                        {isPopular ? 'Unirme a la Jauria' : 'Empezar'}
                      </a>
                    </div>
                  </GSAPReveal>
                );
              })}
            </div>

            {/* Additional plans (4th+ shown in compact row) */}
            {displayPlans.length > 3 && (
              <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
                {displayPlans.slice(3).map((plan: any) => (
                  <div key={plan.id} className="bg-surface border border-[#2a2a2a] rounded-lg p-4 flex items-center justify-between hover:border-primary/30 transition-all">
                    <div>
                      <h4 className="text-sm font-bold text-[#f5f5f5]">{plan.name}</h4>
                      <p className="text-xs text-[#666]">{plan.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-black text-primary">${plan.currentPrice}</span>
                      <a href={`https://wa.me/593968586950?text=Hola!%20Quiero%20info%20sobre%20${encodeURIComponent(plan.name)}`} target="_blank" rel="noopener noreferrer" className="block text-[10px] text-primary hover:underline">Consultar</a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <p className="text-center text-xs text-[#666] mt-8">
          Todos los planes incluyen clase de prueba gratuita. Precios en USD. Sin contrato de permanencia.
        </p>
      </div>
    </section>
  );
}
