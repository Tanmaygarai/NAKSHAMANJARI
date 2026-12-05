import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function LotusDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C8932E]" />
      <svg
        width="36"
        height="22"
        viewBox="0 0 60 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#C8932E] shrink-0"
      >
        <path
          d="M30 4C34 11 35 19 30 26C25 19 26 11 30 4Z"
          fill="currentColor"
          fillOpacity="0.92"
        />
        <path
          d="M27 25C18 21 14 13 17 8C22 13 25 18 27 25Z"
          fill="currentColor"
          fillOpacity="0.78"
        />
        <path
          d="M33 25C42 21 46 13 43 8C38 13 35 18 33 25Z"
          fill="currentColor"
          fillOpacity="0.78"
        />
        <path
          d="M24 27C13 27 7 21 8 15C14 18 20 22 24 27Z"
          fill="currentColor"
          fillOpacity="0.58"
        />
        <path
          d="M36 27C47 27 53 21 52 15C46 18 40 22 36 27Z"
          fill="currentColor"
          fillOpacity="0.58"
        />
        <circle cx="30" cy="31" r="2" fill="#6B0F1F" />
        <circle cx="8" cy="29" r="1.5" fill="currentColor" />
        <circle cx="52" cy="29" r="1.5" fill="currentColor" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C8932E]" />
    </div>
  );
}

interface SectionHeadingProps {
  title: string;
  banglaTitle?: string;
  subtitle?: string;
  viewAllTo?: string;
  viewAllLabel?: string;
}

export function SectionHeading({
  title,
  banglaTitle,
  subtitle,
  viewAllTo,
  viewAllLabel = 'View All',
}: SectionHeadingProps) {
  return (
    <div className="relative mb-8 sm:mb-10">
      <div className="text-center max-w-2xl mx-auto px-4">
        {banglaTitle && (
          <p className="font-bangla text-sm sm:text-base text-[#6B0F1F]/85 tracking-wide mb-1">
            {banglaTitle}
          </p>
        )}
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#6B0F1F] tracking-tight leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-[15px] text-[#6E4A42] leading-relaxed">
            {subtitle}
          </p>
        )}
        <LotusDivider className="mt-3" />
      </div>

      {viewAllTo && (
        <div className="mt-4 sm:mt-0 sm:absolute sm:right-0 sm:top-1/2 sm:-translate-y-1/2 flex justify-center">
          <Link
            to={viewAllTo}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-[#6B0F1F] border border-[#C8932E]/70 bg-[#FDF7EA] hover:bg-[#6B0F1F] hover:text-[#FBF1DC] hover:border-[#6B0F1F] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B0F1F]"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
