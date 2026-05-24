import { Instagram, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

const footerLinks = [
  { label: 'Inicio', id: 'inicio' },
  { label: 'Horarios', id: 'horarios' },
  { label: 'Galeria', id: 'galeria' },
  { label: 'Entrenadores', id: 'entrenadores' },
  { label: 'Clase Gratis', id: 'clase-prueba' },
  { label: 'Precios', id: 'precios' },
  { label: 'Contacto', id: 'contacto' },
];

export default function Footer() {
  const openWhatsApp = () => {
    window.open('https://wa.me/593968586950?text=Hola%20WolfcrossBox!', '_blank');
  };

  return (
    <footer className="bg-surface border-t border-[#2a2a2a]">
      <div className="max-w-content mx-auto px-5 lg:px-12 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/assets/logo-wolf.jpeg" 
                alt="WolfcrossBox" 
                className="h-12 w-12 rounded-full object-cover border-2 border-primary/50"
              />
              <div>
                <span className="font-accent text-2xl text-[#f5f5f5] block leading-tight">WOLFCROSS</span>
                <span className="font-accent text-[10px] tracking-widest text-[#666] block leading-tight">CROSSTRAINING &middot; DURAN</span>
              </div>
            </div>
            <p className="text-sm text-[#a0a0a0] leading-relaxed">
              Box de crosstraining en Duran, Cdla. El Recreo. Entrena con intensidad y forma parte de nuestra jauria.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.1em] text-[#666] mb-4">NAVEGACION</h4>
            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    className="text-sm text-[#a0a0a0] hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.1em] text-[#666] mb-4">CONTACTO</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#a0a0a0]">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                Duran, Cdla. El Recreo, Ecuador
              </li>
              <li className="flex items-start gap-2 text-sm text-[#a0a0a0]">
                <Phone size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p>+593 96 858 6950</p>
                  <button 
                    onClick={openWhatsApp}
                    className="text-xs text-[#25D366] flex items-center gap-1 mt-1 hover:underline"
                  >
                    <MessageCircle size={12} /> WhatsApp
                  </button>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#a0a0a0]">
                <Clock size={16} className="text-primary mt-0.5 shrink-0" />
                <div>
                  <p>Lun-Vie: 7:00-8:00 / 16:00-22:00</p>
                  <p className="text-xs text-[#666]">Sab: A confirmar | Dom: Cerrado</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-accent text-xs tracking-[0.1em] text-[#666] mb-4">SEGUINOS</h4>
            <div className="flex gap-4">
              <a href="https://instagram.com/wolfcrossboxec" target="_blank" rel="noopener noreferrer" className="text-[#a0a0a0] hover:text-primary hover:scale-110 transition-all">
                <Instagram size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2a2a2a] pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-[#666]">&copy; 2026 WolfcrossBox. Todos los derechos reservados.</p>
          <p className="text-xs text-[#666]">Hecho con sudor y pasion.</p>
        </div>
      </div>
    </footer>
  );
}
