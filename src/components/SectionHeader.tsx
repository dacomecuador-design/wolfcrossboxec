import GSAPReveal from './GSAPReveal';

interface Props {
  label: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({ label, title, description, centered = true, className = '' }: Props) {
  return (
    <GSAPReveal variant="fade-up" className={className}>
      <div className={centered ? 'text-center' : ''}>
        <span className="font-accent text-lg sm:text-xl md:text-2xl tracking-[0.15em] text-gradient-primary">{label}</span>
        <h2 className="text-[clamp(36px,5vw,72px)] font-extrabold text-[#f5f5f5] uppercase tracking-tight leading-none mt-2">
          {title}
        </h2>
        {description && (
          <p className={`text-[#a0a0a0] text-lg mt-4 leading-relaxed ${centered ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
            {description}
          </p>
        )}
      </div>
    </GSAPReveal>
  );
}
