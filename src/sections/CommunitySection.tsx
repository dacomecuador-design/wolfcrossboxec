import { useEffect, useRef } from 'react';
import { Instagram } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const GRID_IMAGES = [
  ['/assets/community-1.jpg', '/assets/wod-2.jpg', '/assets/community-3.jpg'],
  ['/assets/wod-1.jpg', '/assets/oly-1.jpg', '/assets/community-2.jpg'],
  ['/assets/oly-2.jpg', '/assets/community-1.jpg', '/assets/gymnastics-1.jpg'],
  ['/assets/wod-3.jpg', '/assets/community-3.jpg', '/assets/entrenador-1.jpg'],
  ['/assets/community-2.jpg', '/assets/wod-1.jpg', '/assets/oly-2.jpg'],
  ['/assets/entrenador-2.jpg', '/assets/community-1.jpg', '/assets/wod-2.jpg'],
  ['/assets/gymnastics-1.jpg', '/assets/wod-3.jpg', '/assets/community-2.jpg'],
  ['/assets/oly-1.jpg', '/assets/community-3.jpg', '/assets/entrenador-3.jpg'],
  ['/assets/wod-1.jpg', '/assets/community-1.jpg', '/assets/oly-1.jpg'],
  ['/assets/community-2.jpg', '/assets/wod-2.jpg', '/assets/entrenador-4.jpg'],
  ['/assets/oly-2.jpg', '/assets/community-3.jpg', '/assets/wod-3.jpg'],
  ['/assets/community-1.jpg', '/assets/gymnastics-1.jpg', '/assets/community-2.jpg'],
];

export default function CommunitySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    const cta = ctaRef.current;
    if (!section || !grid) return;

    const ctx = gsap.context(() => {
      // Horizontal scroll of the grid
      gsap.to(grid, {
        x: () => -(grid.scrollWidth - window.innerWidth + 100),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: false,
        },
      });

      // Parallax vertical per column (alternating)
      const columns = grid.querySelectorAll('.grid-column');
      columns.forEach((col, i) => {
        const direction = i % 2 === 0 ? -20 : 20;
        gsap.to(col, {
          y: direction,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // CTA fade in
      if (cta) {
        gsap.fromTo(cta, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: {
            trigger: cta,
            start: 'top 80%',
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-background" style={{ height: '300vh' }}>
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 pt-20 pb-8 bg-background/80 backdrop-blur-sm">
        <div className="max-w-content mx-auto px-5 lg:px-12">
          <SectionHeader
            label="COMUNIDAD"
            title="UNA JAURIA QUE ENTRENA JUNTA"
          />
        </div>
      </div>

      {/* Horizontal Grid */}
      <div className="sticky top-[200px] overflow-hidden h-[60vh]">
        <div
          ref={gridRef}
          className="flex gap-4 px-8 will-change-transform"
          style={{ width: 'fit-content' }}
        >
          {GRID_IMAGES.map((column, ci) => (
            <div key={ci} className="grid-column flex flex-col gap-4 w-[200px] md:w-[240px] will-change-transform">
              {column.map((img, ri) => (
                <div
                  key={ri}
                  className={`rounded overflow-hidden ${
                    ri % 2 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Comunidad ${ci}-${ri}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Instagram CTA */}
      <div ref={ctaRef} className="sticky bottom-0 z-10 flex flex-col items-center justify-center gap-4 pb-16 pt-8 bg-gradient-to-t from-background via-background/90 to-transparent">
        <Instagram size={48} className="text-primary" />
        <p className="font-accent text-lg tracking-wider text-[#f5f5f5]">SEGUINOS EN INSTAGRAM</p>
        <p className="font-mono text-sm text-primary">@wolfcrossboxec</p>
        <a
          href="https://instagram.com/wolfcrossboxec"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 px-8 py-3 border border-primary text-primary font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/10 transition-all"
        >
          Ver Perfil
        </a>
      </div>
    </section>
  );
}
