import { useEffect, useRef } from 'react';
import GSAPReveal from '@/components/GSAPReveal';

export default function QuoteSection() {
  const textRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const currentSkew = useRef(0);
  const rafId = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const velocity = scrollY - lastScrollY.current;
      lastScrollY.current = scrollY;

      const targetSkew = Math.max(-15, Math.min(15, velocity * 0.5));
      currentSkew.current += (targetSkew - currentSkew.current) * 0.1;

      if (textRef.current) {
        textRef.current.style.transform = `skewX(${currentSkew.current}deg)`;
      }
    };

    const animate = () => {
      currentSkew.current *= 0.95;
      if (Math.abs(currentSkew.current) < 0.01) currentSkew.current = 0;
      if (textRef.current) {
        textRef.current.style.transform = `skewX(${currentSkew.current}deg)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/texture-dark.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[#0a0a0a]/85" />
      <div className="relative z-10 max-w-[1000px] mx-auto px-5 lg:px-12 text-center">
        <GSAPReveal variant="fade-up">
          <div ref={textRef} className="transition-transform will-change-transform">
            <p className="text-[clamp(28px,5.5vw,72px)] font-black text-[#f5f5f5] uppercase leading-[1.1] tracking-tight">
              Somos lo que hacemos dia a dia. De modo que la excelencia no es un acto, sino un habito.
            </p>
          </div>
        </GSAPReveal>
        <GSAPReveal delay={0.3}>
          <p className="font-accent text-xl sm:text-2xl tracking-[0.12em] text-gradient-primary mt-8">— ARISTOTELES</p>
        </GSAPReveal>
      </div>
    </section>
  );
}
