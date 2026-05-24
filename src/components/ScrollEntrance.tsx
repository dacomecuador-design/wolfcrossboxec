import { useRef, useEffect, useState, type ReactNode } from 'react';

type Variant = 'fade-up' | 'fade-in' | 'scale-in' | 'slide-left' | 'clip-reveal';

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

const variantStyles: Record<Variant, string> = {
  'fade-up': 'opacity-0 translate-y-10',
  'fade-in': 'opacity-0',
  'scale-in': 'opacity-0 scale-95',
  'slide-left': 'opacity-0 translate-x-[60px]',
  'clip-reveal': 'opacity-0',
};

const activeStyles: Record<Variant, string> = {
  'fade-up': 'opacity-100 translate-y-0',
  'fade-in': 'opacity-100',
  'scale-in': 'opacity-100 scale-100',
  'slide-left': 'opacity-100 translate-x-0',
  'clip-reveal': 'opacity-100',
};

export default function ScrollEntrance({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 700,
  className = '',
  threshold = 0.2,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.dataset.seen) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          el.dataset.seen = 'true';
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`transition-all ${isVisible ? activeStyles[variant] : variantStyles[variant]} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      }}
    >
      {children}
    </div>
  );
}
