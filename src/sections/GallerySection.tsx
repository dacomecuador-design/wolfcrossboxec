import { useState, useRef, useCallback } from 'react';
import SectionHeader from '@/components/SectionHeader';
import ScrollEntrance from '@/components/ScrollEntrance';

interface Card {
  id: number;
  image: string;
  badge: string;
  date: string;
  badgeLabel: string;
}

const cards: Card[] = [
  { id: 1, image: '/assets/wod-1.jpg', badge: 'WOD', badgeLabel: 'WORKOUT OF THE DAY', date: '24 MAY 2025' },
  { id: 2, image: '/assets/wod-2.jpg', badge: 'OLY', badgeLabel: 'OLYMPIC LIFTING', date: '22 MAY 2025' },
  { id: 3, image: '/assets/wod-3.jpg', badge: 'GYMNASTICS', badgeLabel: 'GYMNASTICS', date: '20 MAY 2025' },
  { id: 4, image: '/assets/oly-1.jpg', badge: 'OLY', badgeLabel: 'OLYMPIC LIFTING', date: '18 MAY 2025' },
  { id: 5, image: '/assets/oly-2.jpg', badge: 'WOD', badgeLabel: 'WORKOUT OF THE DAY', date: '16 MAY 2025' },
  { id: 6, image: '/assets/gymnastics-1.jpg', badge: 'GYMNASTICS', badgeLabel: 'GYMNASTICS', date: '14 MAY 2025' },
];

export default function GallerySection() {
  const [cardList, setCardList] = useState<Card[]>(cards);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState(0);
  const dragStartX = useRef(0);
  const currentOffset = useRef(0);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    currentOffset.current = 0;
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    const offset = e.clientX - dragStartX.current;
    currentOffset.current = offset;
    setDragOffset(offset);
    setRotation(offset * 0.05);
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    const offset = currentOffset.current;
    if (Math.abs(offset) > 150) {
      setCardList(prev => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    }

    setDragOffset(0);
    setRotation(0);
  }, [isDragging]);

  const goToCard = (index: number) => {
    setCardList(prev => {
      const rotated = [...prev];
      for (let i = 0; i < index; i++) {
        const [first, ...rest] = rotated;
        rotated.splice(0, rotated.length, ...rest, first);
      }
      return rotated;
    });
  };

  const currentCard = cardList[0];

  return (
    <section id="galeria" className="bg-background py-24 lg:py-32 overflow-hidden">
      <div className="max-w-content mx-auto px-5 lg:px-12">
        
        {/* Header - arriba, full width */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
          <div className="lg:max-w-[500px]">
            <SectionHeader
              label="GALERIA"
              title="CADA GOTA DE SUDOR CUENTA"
              description="Arrastra para explorar los momentos mas intensos de nuestros entrenamientos."
              centered={false}
            />
          </div>
          
          {/* Counter + Dots - a la derecha en desktop */}
          <ScrollEntrance delay={200} className="flex flex-col items-start lg:items-end gap-2 shrink-0">
            <div className="font-mono text-2xl text-[#a0a0a0]">
              <span className="text-primary">{String(cardList.indexOf(currentCard) + 1).padStart(2, '0')}</span>
              <span className="mx-2">/</span>
              <span>{String(cards.length).padStart(2, '0')}</span>
            </div>
            <span className="font-accent text-sm tracking-wider text-primary">
              {currentCard.badge} — {currentCard.badgeLabel}
            </span>
            <div className="flex gap-2 mt-1">
              {cards.map((card) => {
                const isActive = card.id === currentCard.id;
                return (
                  <button
                    key={card.id}
                    onClick={() => {
                      const idx = cardList.indexOf(card);
                      if (idx >= 0) goToCard(idx);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      isActive ? 'bg-primary w-6' : 'w-2 bg-[#2a2a2a] hover:bg-[#666]'
                    }`}
                  />
                );
              })}
            </div>
          </ScrollEntrance>
        </div>

        {/* Cards Stack - centrado */}
        <div className="flex justify-center">
          <ScrollEntrance variant="scale-in">
            <div className="relative w-[280px] sm:w-[360px] lg:w-[400px] h-[360px] sm:h-[460px] lg:h-[500px]">
              {cardList.slice(0, 3).map((card, index) => (
                <div
                  key={card.id}
                  className="absolute inset-0 rounded-lg overflow-hidden select-none"
                  style={{
                    transform: index === 0
                      ? `translateX(${dragOffset}px) rotate(${rotation}deg) scale(1)`
                      : `translateY(${index * 20}px) scale(${1 - index * 0.1})`,
                    filter: index === 0 ? 'none' : `brightness(${1 - index * 0.2})`,
                    zIndex: 3 - index,
                    transition: isDragging && index === 0 ? 'none' : 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    touchAction: 'none',
                  }}
                  onPointerDown={index === 0 ? handlePointerDown : undefined}
                  onPointerMove={index === 0 ? handlePointerMove : undefined}
                  onPointerUp={index === 0 ? handlePointerUp : undefined}
                >
                  <img
                    src={card.image}
                    alt={card.badge}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  {/* Badge */}
                  <span className="absolute top-4 left-4 font-accent text-xs tracking-wider text-primary bg-primary/15 px-3 py-1 rounded-sm">
                    {card.badge}
                  </span>
                  {/* Date */}
                  <span className="absolute bottom-4 right-4 font-mono text-xs text-[#f5f5f5]">
                    {card.date}
                  </span>
                </div>
              ))}
            </div>
          </ScrollEntrance>
        </div>
      </div>
    </section>
  );
}
