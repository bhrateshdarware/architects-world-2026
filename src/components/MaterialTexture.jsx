import React from 'react';

/**
 * Displays the photorealistic interior/exterior architectural material photograph
 * for each of the 12 Architects World material categories.
 */
export default function MaterialTexture({ image, alt = 'Architectural material', className = '' }) {
  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#F0F0F0] ${className}`}>
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover object-center select-none"
      />
    </div>
  );
}
