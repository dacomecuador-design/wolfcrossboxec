import { useState } from 'react';
import { MapPin, Phone, Clock, Check, Loader2, MessageCircle } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import GSAPReveal from '@/components/GSAPReveal';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate brief loading then open WhatsApp
    setTimeout(() => {
      setStatus('success');
      const text = `Hola WolfcrossBox! Soy ${formData.name || 'un interesado'}. ${formData.message || 'Quiero informacion sobre los entrenamientos.'}`;
      window.open(`https://wa.me/593968586950?text=${encodeURIComponent(text)}`, '_blank');
      setTimeout(() => setStatus('idle'), 3000);
    }, 800);
  };

  const openWhatsApp = (presetMessage?: string) => {
    const text = presetMessage || `Hola WolfcrossBox! Quiero informacion sobre los entrenamientos.`;
    window.open(`https://wa.me/593968586950?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contacto" className="bg-background py-24 lg:py-32">
      <div className="max-w-content mx-auto px-5 lg:px-12">
        <SectionHeader
          label="CONTACTO"
          title="SUMATE A LA JAURIA"
          description="Escribinos por WhatsApp y veni a probar una clase de prueba gratis."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Info Column */}
          <GSAPReveal delay={0.1} variant="fade-up">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f5f5] font-bold">Duran, Cdla. El Recreo, Ecuador</p>
                  <p className="text-xs text-[#666] mt-1">A la vuelta del Colegio Jefferson, calle principal</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={24} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f5f5] font-bold">+593 96 858 6950</p>
                  <p className="text-xs text-[#666]">WhatsApp / Llamadas</p>
                  <button
                    onClick={() => openWhatsApp()}
                    className="mt-2 text-xs text-primary hover:underline flex items-center gap-1"
                  >
                    <MessageCircle size={12} /> Escribir por WhatsApp
                  </button>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock size={24} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#f5f5f5] font-bold">Lunes a Viernes</p>
                  <p className="text-sm text-[#a0a0a0]">Manana: 7:00 - 8:00</p>
                  <p className="text-sm text-[#a0a0a0]">Tarde: 16:00 - 22:00</p>
                  <p className="text-sm text-[#a0a0a0] mt-1">Sabado: Horario a confirmar</p>
                  <p className="text-sm text-[#666] mt-1">Domingo: Cerrado</p>
                </div>
              </div>

              {/* Google Maps */}
              <div className="mt-4 h-[250px] rounded-lg border border-[#2a2a2a] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3987.215788995!2d-79.806184!3d-2.174144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMsKwMTAnMjYuOSJTOPC0Nzk0OC4xMjciVw!5e0!3m2!1ses!2sec!4v1716500000000!5m2!1ses!2sec"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'brightness(0.7) contrast(1.1)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="WolfcrossBox Ubicacion"
                />
              </div>
            </div>
          </GSAPReveal>

          {/* WhatsApp Form Column */}
          <GSAPReveal delay={0.2} variant="fade-up">
            <div className="bg-surface border border-[#2a2a2a] rounded-lg p-6 lg:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mb-4">
                    <Check size={32} className="text-success" />
                  </div>
                  <h3 className="text-xl font-bold text-[#f5f5f5] mb-2">Abriendo WhatsApp!</h3>
                  <p className="text-[#a0a0a0]">Te redirigimos para que nos escribas.</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-[#25D366]/15 flex items-center justify-center">
                      <MessageCircle size={20} className="text-[#25D366]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#f5f5f5]">Escribinos por WhatsApp</h3>
                      <p className="text-xs text-[#666]">Respondemos al instante</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label className="text-xs font-bold text-[#a0a0a0] uppercase">Tu nombre</Label>
                      <Input
                        placeholder="Como te llamas?"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666] focus:border-primary focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-bold text-[#a0a0a0] uppercase">Mensaje</Label>
                      <Textarea
                        rows={4}
                        placeholder="Contanos que te gustaria saber..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-1 bg-background border-[#2a2a2a] text-[#f5f5f5] placeholder:text-[#666] focus:border-primary focus:ring-primary/20 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-4 bg-[#25D366] text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:brightness-110 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
                      {status === 'loading' ? 'Abriendo WhatsApp...' : 'Enviar por WhatsApp'}
                    </button>
                  </form>

                  {/* Quick WhatsApp buttons */}
                  <div className="mt-4 pt-4 border-t border-[#2a2a2a]">
                    <p className="text-xs text-[#666] mb-3 text-center">O escribinos directamente:</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: 'Clase gratis', msg: 'Hola! Quiero agendar mi clase de prueba gratis.' },
                        { label: 'Horarios', msg: 'Hola! Quiero saber los horarios disponibles.' },
                        { label: 'Precios', msg: 'Hola! Quiero informacion sobre los planes y precios.' },
                      ].map((btn) => (
                        <button
                          key={btn.label}
                          onClick={() => openWhatsApp(btn.msg)}
                          className="flex-1 min-w-[80px] px-3 py-2 bg-surface-elevated border border-[#2a2a2a] text-xs text-[#a0a0a0] rounded hover:border-[#25D366] hover:text-[#25D366] transition-all"
                        >
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </GSAPReveal>
        </div>
      </div>
    </section>
  );
}
