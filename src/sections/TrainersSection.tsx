import Marquee from 'react-fast-marquee';
import { Instagram } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import GSAPReveal from '@/components/GSAPReveal';
import type { Trainer } from '@/types';

const trainers: Trainer[] = [
  {
    id: '1',
    name: 'Coach Martin',
    role: 'Head Coach',
    bio: 'Ex atleta de halterofilia. Especialista en levantamiento olimpico y programacion de fuerza. 10 anos de experiencia.',
    image: '/assets/entrenador-1.jpg',
    instagram: '@coachmartin',
  },
  {
    id: '2',
    name: 'Coach Lu',
    role: 'CrossFit & Gymnastics',
    bio: 'Especialista en movimientos gimnasticos y trabajo de cuerpo libre. Comprometida con la tecnica perfecta.',
    image: '/assets/entrenador-2.jpg',
    instagram: '@coachlu',
  },
  {
    id: '3',
    name: 'Coach Jere',
    role: 'Strength & Conditioning',
    bio: 'Fuerza y acondicionamiento. Apasionado por ayudar a atletas a encontrar su maximo potencial.',
    image: '/assets/entrenador-3.jpg',
    instagram: '@coachjere',
  },
  {
    id: '4',
    name: 'Coach Mili',
    role: 'Nutricion & WODs',
    bio: 'Nutricion deportiva y entrenamientos metabolicos. Cree en el balance cuerpo-mente.',
    image: '/assets/entrenador-4.jpg',
    instagram: '@coachmili',
  },
];

const marqueeImages = [
  '/assets/entrenador-1.jpg',
  '/assets/entrenador-2.jpg',
  '/assets/entrenador-3.jpg',
  '/assets/entrenador-4.jpg',
  '/assets/wod-1.jpg',
  '/assets/community-1.jpg',
];

export default function TrainersSection() {
  return (
    <section id="entrenadores" className="bg-surface py-24 lg:py-32 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-content mx-auto px-5 lg:px-12 mb-12">
        <SectionHeader
          label="EL EQUIPO"
          title="CONOCE A NUESTROS COACHES"
          description="Atletas apasionados dedicados a ayudarte a superar tus limites."
        />
      </div>

      {/* Horizontal Marquee */}
      <GSAPReveal variant="clip-reveal" duration={1}>
        <div className="h-[350px] md:h-[500px] overflow-hidden mb-16">
          <Marquee speed={40} gradient={false} pauseOnHover>
            {marqueeImages.map((img, i) => (
              <div key={i} className="h-[350px] md:h-[500px] mx-2 overflow-hidden rounded-lg">
                <img
                  src={img}
                  alt={`Entrenamiento ${i + 1}`}
                  className="h-full w-auto object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </GSAPReveal>

      {/* Trainer Cards */}
      <div className="max-w-content mx-auto px-5 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, i) => (
            <GSAPReveal key={trainer.id} delay={i * 0.15} variant="fade-up">
              <div className="bg-background border border-[#2a2a2a] rounded-lg overflow-hidden group hover:border-primary/30 transition-all hover:-translate-y-0.5 hover:shadow-glow">
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    {trainer.instagram && (
                      <a
                        href={`https://instagram.com/${trainer.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary-light transition-colors"
                      >
                        <Instagram size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#f5f5f5]">{trainer.name}</h3>
                  <p className="font-accent text-sm tracking-wider text-gradient-primary mt-0.5">{trainer.role.toUpperCase()}</p>
                  <p className="text-sm text-[#a0a0a0] mt-2 line-clamp-3">{trainer.bio}</p>
                </div>
              </div>
            </GSAPReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
