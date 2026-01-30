'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const AccordionItem = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-4 text-left font-bold text-text hover:text-primary transition-colors"
      >
        {title}
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && (
        <div className="pb-4 text-text-muted leading-relaxed animate-fadeIn">
          {children}
        </div>
      )}
    </div>
  );
};