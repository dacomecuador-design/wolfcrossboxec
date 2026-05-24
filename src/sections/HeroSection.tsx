import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';

const GRID_WORDS = [
  'fuerza', 'potencia', 'resistencia', 'disciplina', 'superacion', 'comunidad',
  'agilidad', 'velocidad', 'equilibrio', 'flexibilidad', 'determinacion', 'coraje',
  'enfocado', 'inquebrantable', 'intenso', 'wolfcross', 'crosstraining', 'duran',
  'entrenar', 'sudar', 'lograr', 'repetir', 'progreso', 'transformacion',
  'mente', 'cuerpo', 'espiritu', 'metas', 'limites', 'romper',
];

const ROW_CONFIG = [
  { rotateX: 35, translateZ: -200 },
  { rotateX: 25, translateZ: -150 },
  { rotateX: 15, translateZ: -50 },
  { rotateX: 5, translateZ: 0 },
  { rotateX: -5, translateZ: -50 },
  { rotateX: -15, translateZ: -100 },
  { rotateX: -20, translateZ: -150 },
  { rotateX: -25, translateZ: -200 },
];

function getGridWords(): (string | null)[][] {
  const rows: (string | null)[][] = [];
  let wordIdx = 0;
  for (let r = 0; r < 8; r++) {
    const row: (string | null)[] = [];
    for (let c = 0; c < 6; c++) {
      if (wordIdx < GRID_WORDS.length) {
        row.push(GRID_WORDS[wordIdx++]);
      } else {
        row.push(null);
      }
    }
    rows.push(row);
  }
  return rows;
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const gridWords = getGridWords();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const tl = gsap.timeline({ delay: 0.3 });

    // Grid cells stagger
    if (gridRef.current) {
      const cells = gridRef.current.querySelectorAll('.grid-cell');
      tl.fromTo(cells, { opacity: 0 }, { opacity: 0.4, stagger: 0.02, duration: 1.5, ease: 'power2.out' }, 0);
    }

    // Logo - pulse in
    if (logoRef.current) {
      tl.fromTo(logoRef.current, 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }, 
        0.3
      );
    }

    // Badge
    if (badgeRef.current) {
      tl.fromTo(badgeRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.6);
    }

    // Title letter by letter
    if (titleRef.current) {
      const lines = titleRef.current.querySelectorAll('.title-line');
      lines.forEach((line, li) => {
        const chars = line.querySelectorAll('.char');
        tl.fromTo(chars, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, stagger: 0.04, duration: 0.5, ease: 'power3.out'
        }, 0.7 + li * 0.2);
      });
    }

    // Subtitle
    if (subtitleRef.current) {
      tl.fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.3);
    }

    // CTAs
    if (ctaRef.current) {
      tl.fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 1.5);
    }

    // Scroll indicator
    if (scrollIndicatorRef.current) {
      tl.fromTo(scrollIndicatorRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 2);
    }

    return () => { tl.kill(); };
  }, [loaded]);

  const splitLetters = (text: string) =>
    text.split('').map((char, i) => (
      <span key={i} className="char inline-block opacity-0">{char}</span>
    ));

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" ref={sectionRef} className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover brightness-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 to-[#0a0a0a]/80" />
      </div>

      {/* 3D Perspective Text Grid */}
      <div ref={gridRef} className="absolute inset-0 z-[1] perspective-grid flex flex-col items-center justify-center opacity-0">
        {gridWords.map((row, ri) => (
          <div
            key={ri}
            className="flex gap-2 my-1"
            style={{
              transform: `rotateX(${ROW_CONFIG[ri].rotateX}deg) translateZ(${ROW_CONFIG[ri].translateZ}px)`,
            }}
          >
            {row.map((word, ci) => (
              <div
                key={ci}
                className={`grid-cell px-3 py-1.5 border border-[#2a2a2a]/30 rounded text-xs uppercase tracking-wider opacity-0 ${
                  word === 'wolfcross' || word === 'crosstraining' || word === 'duran'
                    ? 'text-primary bg-primary/10 font-bold'
                    : 'text-[#a0a0a0] bg-[#141414]/40'
                }`}
              >
                {word || '\u00A0'}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,10,0.85)_100%)]" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-[900px] px-5">
        
        {/* Logo oficial grande */}
        <div ref={logoRef} className="opacity-0 mb-6 flex justify-center">
          <div className="relative">
            <img 
              src="/assets/logo-wolf.jpeg" 
              alt="WolfcrossBox" 
              className="h-[120px] w-[120px] sm:h-[160px] sm:w-[160px] rounded-full object-cover border-[3px] border-primary/60 shadow-glow"
            />
            {/* Glow effect behind logo */}
            <div className="absolute inset-0 rounded-full bg-gradient-logo opacity-20 blur-2xl -z-10 scale-125" />
          </div>
        </div>

        {/* Badge */}
        <div ref={badgeRef} className="opacity-0 mb-6">
          <span className="font-accent text-base sm:text-lg tracking-[0.12em] text-gradient-primary">
            CROSSTRAINING - FUNCIONAL - MUSCULACION — DURAN, CDLA. EL RECREO
          </span>
        </div>

        {/* Main Title */}
        <h1 ref={titleRef} className="text-[clamp(48px,12vw,140px)] font-black text-[#f5f5f5] uppercase tracking-tighter leading-[0.85] mb-2">
          <span className="title-line block">{splitLetters('WOLF')}</span>
          <span className="title-line block">{splitLetters('CROSS')}</span>
        </h1>

        {/* Subtitle */}
        <p ref={subtitleRef} className="opacity-0 text-xl sm:text-2xl text-[#a0a0a0] mt-6 max-w-[600px] mx-auto font-light">
          Entrena con intensidad. Forma parte de la jauria.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <button
            onClick={() => scrollToSection('contacto')}
            className="px-8 py-4 bg-gradient-logo text-[#0a0a0a] font-bold text-sm uppercase tracking-wider rounded hover:brightness-110 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-glow"
          >
            Inscribite Ahora
          </button>
          <button
            onClick={() => scrollToSection('horarios')}
            className="px-8 py-4 border border-[#f5f5f5]/30 text-[#f5f5f5] font-bold text-sm uppercase tracking-wider rounded hover:border-primary hover:text-primary transition-all"
          >
            Ver Horarios
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div ref={scrollIndicatorRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 flex flex-col items-center gap-2">
        <span className="text-xs text-[#666] font-accent tracking-wider">Descubri mas</span>
        <ChevronDown size={20} className="text-[#666] animate-bounce-down" />
      </div>
    </section>
  );
}
