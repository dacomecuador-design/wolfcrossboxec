import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ReactNode } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface GSAPRevealProps {
  children: ReactNode;
  variant?: 'fade-up' | 'fade-in' | 'scale-in' | 'slide-left' | 'clip-reveal';
  delay?: number;
  duration?: number;
  className?: string;
  stagger?: number;
  y?: number;
  x?: number;
}

export default function GSAPReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 0.8,
  className = '',
  y = 40,
  x = 0,
}: GSAPRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const getFromVars = () => {
      switch (variant) {
        case 'fade-up': return { opacity: 0, y };
        case 'fade-in': return { opacity: 0 };
        case 'scale-in': return { opacity: 0, scale: 0.9 };
        case 'slide-left': return { opacity: 0, x: x || 60 };
        case 'clip-reveal': return { opacity: 0, clipPath: 'inset(100% 0 0 0)' };
        default: return { opacity: 0, y };
      }
    };

    const getToVars = () => {
      const base = {
        opacity: 1,
        duration,
        delay,
        ease: 'power3.out',
      };
      switch (variant) {
        case 'fade-up': return { ...base, y: 0 };
        case 'fade-in': return base;
        case 'scale-in': return { ...base, scale: 1 };
        case 'slide-left': return { ...base, x: 0 };
        case 'clip-reveal': return { ...base, clipPath: 'inset(0% 0 0 0)' };
        default: return { ...base, y: 0 };
      }
    };

    gsap.set(el, getFromVars());

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(el, getToVars());
      },
    });

    return () => {
      trigger.kill();
    };
  }, [variant, delay, duration, y, x]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
