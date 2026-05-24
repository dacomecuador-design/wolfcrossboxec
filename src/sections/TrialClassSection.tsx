import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Calendar, Clock, User, Phone, Mail, Check, Loader2, Gift } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import GSAPReveal from '@/components/GSAPReveal';

const schema = z.object({
  name: z.string().min(3, 'Minimo 3 caracteres'),
  phone: z.string().min(8, 'Telefono invalido'),
  email: z.string().email('Email invalido').optional().or(z.literal('')),
  day: z.string().min(1, 'Selecciona un dia'),
  time: z.string().min(1, 'Selecciona un horario'),
});

type FormData = z.infer<typeof schema>;

const DAYS = [
  { value: 'lunes', label: 'Lunes' },
  { value: 'martes', label: 'Martes' },
  { value: 'miercoles', label: 'Miercoles' },
  { value: 'jueves', label: 'Jueves' },
  { value: 'viernes', label: 'Viernes' },
  { value: 'sabado', label: 'Sabado' },
];

const TIMES = [
  { value: '07:00', label: '07:00 AM' },
  { value: '16:00', label: '04:00 PM' },
  { value: '17:00', label: '05:00 PM' },
  { value: '18:00', label: '06:00 PM' },
  { value: '19:00', label: '07:00 PM' },
  { value: '20:00', label: '08:00 PM' },
  { value: '21:00', label: '09:00 PM' },
];

export default function TrialClassSection() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    await new Promise(r => setTimeout(r, 800));
    setStatus('success');
    const dayLabel = DAYS.find(d => d.value === data.day)?.label || '';
    const timeLabel = TIMES.find(t => t.value === data.time)?.label || '';
    const msg = `Hola WolfcrossBox! Soy ${data.name}${data.phone ? ' (' + data.phone + ')' : ''}. Quiero agendar mi clase de prueba gratis${dayLabel ? ' para el ' + dayLabel : ''}${timeLabel ? ' a las ' + timeLabel : ''}.`;
    window.open(`https://wa.me/593968586950?text=${encodeURIComponent(msg)}`, '_blank');
    toast.success(`Abriendo WhatsApp para ${data.name}!`);
    reset();
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="clase-prueba" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src="/assets/wod-1.jpg" alt="" className="w-full h-full object-cover brightness-[0.2]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
      </div>

      <div className="relative z-10 max-w-content mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Info */}
          <div>
            <GSAPReveal variant="fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/15 border border-primary/30 rounded-full mb-6">
                <Gift size={16} className="text-primary" />
                <span className="text-base font-bold text-primary uppercase tracking-wider">Primera clase gratis</span>
              </div>
            </GSAPReveal>

            <GSAPReveal variant="fade-up" delay={0.1}>
              <h2 className="text-[clamp(36px,5vw,64px)] font-extrabold text-[#f5f5f5] uppercase tracking-tight leading-none">
                VENI A <span className="text-gradient-primary">PROBAR</span>
              </h2>
            </GSAPReveal>

            <GSAPReveal variant="fade-up" delay={0.2}>
              <p className="text-lg text-[#a0a0a0] mt-6 leading-relaxed max-w-md">
                Tu primera clase de crosstraining es completamente gratuita. No necesitas experiencia previa, solo ganas de superarte.
              </p>
            </GSAPReveal>

            <GSAPReveal variant="fade-up" delay={0.3}>
              <div className="mt-8 space-y-4">
                {[
                  { icon: Calendar, text: 'Clase de 60 minutos guiada por un coach' },
                  { icon: User, text: 'Sin experiencia previa necesaria' },
                  { icon: Clock, text: 'Horarios flexibles de lunes a sabado' },
                  { icon: Check, text: 'Equipamiento incluido' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <item.icon size={14} className="text-primary" />
                    </div>
                    <span className="text-sm text-[#a0a0a0]">{item.text}</span>
                  </div>
                ))}
              </div>
            </GSAPReveal>
          </div>

          {/* Right - Form */}
          <GSAPReveal variant="fade-up" delay={0.2}>
            <div className="bg-surface/80 backdrop-blur-xl border border-[#2a2a2a] rounded-lg p-6 lg:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mb-4">
                    <Check size={40} className="text-success" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#f5f5f5] mb-2">Mensaje enviado!</h3>
                  <p className="text-[#a0a0a0] mb-1">
                    Te redirigimos a WhatsApp para confirmar tu clase.
                  </p>
                  <p className="text-sm text-[#666]">Lleva ropa comoda y una botella de agua.</p>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-[#f5f5f5] mb-1">Reserva tu clase</h3>
                  <p className="text-sm text-[#666] mb-6">Completa tus datos y veni a entrenar con nosotros.</p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <Label className="text-xs font-bold text-[#a0a0a0] uppercase flex items-center gap-1.5">
                        <User size={12} /> Nombre completo
                      </Label>
                      <Input placeholder="Tu nombre" {...register('name')} className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666] focus:border-primary" />
                      {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-bold text-[#a0a0a0] uppercase flex items-center gap-1.5">
                          <Phone size={12} /> Telefono
                        </Label>
                        <Input type="tel" placeholder="+593..." {...register('phone')} className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666] focus:border-primary" />
                        {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                      </div>
                      <div>
                        <Label className="text-xs font-bold text-[#a0a0a0] uppercase flex items-center gap-1.5">
                          <Mail size={12} /> Email <span className="text-[#666] font-normal">(opcional)</span>
                        </Label>
                        <Input type="email" placeholder="tu@email.com" {...register('email')} className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666] focus:border-primary" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-bold text-[#a0a0a0] uppercase flex items-center gap-1.5">
                          <Calendar size={12} /> Dia
                        </Label>
                        <Select onValueChange={(v) => setValue('day', v)}>
                          <SelectTrigger className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5]">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            {DAYS.map(d => <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.day && <p className="text-xs text-destructive mt-1">{errors.day.message}</p>}
                      </div>
                      <div>
                        <Label className="text-xs font-bold text-[#a0a0a0] uppercase flex items-center gap-1.5">
                          <Clock size={12} /> Horario
                        </Label>
                        <Select onValueChange={(v) => setValue('time', v)}>
                          <SelectTrigger className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5]">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            {TIMES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.time && <p className="text-xs text-destructive mt-1">{errors.time.message}</p>}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-4 bg-gradient-logo text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:brightness-110 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2 shadow-glow mt-2"
                    >
                      {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
                      {status === 'loading' ? 'Abriendo WhatsApp...' : 'Pedir Mi Clase Gratis'}
                    </button>

                    <p className="text-xs text-[#666] text-center">
                      Te redirigimos a WhatsApp para confirmar tu clase.
                    </p>
                  </form>
                </>
              )}
            </div>
          </GSAPReveal>
        </div>
      </div>
    </section>
  );
}
