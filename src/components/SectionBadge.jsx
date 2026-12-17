import React from 'react';

export default function SectionBadge({ label }) {
  return (
    <div className="inline-flex items-center justify-center gap-3">
      <span className="vp-line-left" aria-hidden="true" />
      <span className="text-sm font-medium text-[#6B5140] tracking-tight whitespace-nowrap">
        {label}
      </span>
      <span className="vp-line-right" aria-hidden="true" />
    </div>
  );
}
