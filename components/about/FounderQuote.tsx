"use client";

import React, { useState } from 'react';

interface FounderQuoteProps {
  quote: string;
  readMoreLabel: string;
  readLessLabel: string;
  maxLength?: number;
}

function getTruncatedText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  const sliced = text.slice(0, maxLength);
  const cut = /\s/.test(text[maxLength])
    ? sliced
    : sliced.lastIndexOf(' ') > 0
      ? sliced.slice(0, sliced.lastIndexOf(' '))
      : sliced;

  return `${cut.replace(/[.,;:\s]+$/, '')}...`;
}

export const FounderQuote: React.FC<FounderQuoteProps> = ({
  quote,
  readMoreLabel,
  readLessLabel,
  maxLength = 280,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const normalizedQuote = quote.trim();
  const isLong = normalizedQuote.length > maxLength;

  const displayedText =
    isLong && !isExpanded
      ? getTruncatedText(normalizedQuote, maxLength)
      : normalizedQuote;

  return (
    <div className="mb-8">
      <blockquote className="font-headline text-2xl leading-relaxed break-words text-balance">
        {displayedText}
      </blockquote>
      {isLong && (
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="mt-4 inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-[0.2em] font-semibold text-coffee-intense border-b border-coffee-intense/40 pb-0.5 hover:border-coffee-intense hover:text-coffee-medium active:bg-transparent active:text-coffee-medium transition-colors cursor-pointer"
        >
          {isExpanded ? readLessLabel : readMoreLabel}
        </button>
      )}
    </div>
  );
};
