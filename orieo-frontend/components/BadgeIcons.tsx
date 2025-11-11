
import React from 'react';

// A base component for badges to avoid repetition
const BadgeBase: React.FC<React.SVGProps<SVGSVGElement> & { children: React.ReactNode }> = ({ children, ...props }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="3" className="text-gray-300" />
    {children}
  </svg>
);

export const MarketingBadge: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <BadgeBase {...props}>
    <path d="M20 40L28 32L36 40L44 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-500" />
    <path d="M24 24H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-400" />
    <path d="M32 24V40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-red-500" />
  </BadgeBase>
);

export const FinanceBadge: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <BadgeBase {...props}>
    <path d="M26 24V40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-500" />
    <path d="M38 24V40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-500" />
    <path d="M22 32H42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-500" />
    <path d="M28 24H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-400" />
    <path d="M28 40H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-400" />
  </BadgeBase>
);

export const ManagementBadge: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <BadgeBase {...props}>
    <circle cx="32" cy="26" r="6" stroke="currentColor" strokeWidth="3" className="text-blue-500" />
    <path d="M22 42C22 36.4772 26.4772 32 32 32C37.5228 32 42 36.4772 42 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-blue-500" />
  </BadgeBase>
);

export const LogisticsBadge: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <BadgeBase {...props}>
    <path d="M20 36H26V28H40V36H44L50 42H14L20 36Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500" />
    <circle cx="26" cy="42" r="3" stroke="currentColor" strokeWidth="3" className="text-yellow-500" />
    <circle cx="38" cy="42" r="3" stroke="currentColor" strokeWidth="3" className="text-yellow-500" />
  </BadgeBase>
);
