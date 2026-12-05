import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useRef } from 'react';

interface HorizontalCarouselProps {
  children: React.ReactNode;
  ariaLabel: string;
  itemClassName?: string;
}

export function HorizontalCarousel({ children, ariaLabel }: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.78, 280);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative group/carousel" role="region" aria-label={ariaLabel}>
      {/* Desktop Left Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label={`Scroll ${ariaLabel} left`}
        className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-[#FDF7EA] border border-[#C8932E] text-[#6B0F1F] shadow-md absolute -left-4 top-1/2 -translate-y-1/2 z-10 opacity-90 hover:bg-[#6B0F1F] hover:text-[#FBF1DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6B0F1F]"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Scrollable Track */}
      <div
        ref={trackRef}
        className="flex gap-3.5 sm:gap-4 lg:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2"
      >
        {children}
      </div>

      {/* Desktop Right Arrow */}
      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label={`Scroll ${ariaLabel} right`}
        className="hidden lg:flex items-center justify-center w-10 h-10 rounded-full bg-[#FDF7EA] border border-[#C8932E] text-[#6B0F1F] shadow-md absolute -right-4 top-1/2 -translate-y-1/2 z-10 opacity-90 hover:bg-[#6B0F1F] hover:text-[#FBF1DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#6B0F1F]"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
