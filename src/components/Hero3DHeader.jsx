import React, { useEffect, useRef, useState } from 'react';
import { BUSINESS_INFO, MATERIAL_CATEGORIES } from '../data/catalog';

function smoothStep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Concave 3D Panoramic Carousel in Pale Chocolate -> Light Mocha -> Espresso gradients
 */
export default function Hero3DHeader({ onInspectMaterial }) {
  const [angle, setAngle] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  const dragRef = useRef({ active: false, startX: 0, startAngle: 0, moved: false });
  const speedRef = useRef(0);
  const hoveredRef = useRef(false);
  const animRef = useRef(null);
  const lastTimeRef = useRef(null);

  useEffect(() => {
    hoveredRef.current = hoveredIdx !== null;
  }, [hoveredIdx]);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const targetCruiseSpeed = 7.5;

    const tick = (time) => {
      if (lastTimeRef.current !== null) {
        const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
        const targetSpeed =
          hoveredRef.current || dragRef.current.active ? 0 : targetCruiseSpeed;

        speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 3.5);

        if (Math.abs(speedRef.current) > 0.01) {
          setAngle((prev) => (prev - speedRef.current * dt) % 360);
        }
      }
      lastTimeRef.current = time;
      animRef.current = requestAnimationFrame(tick);
    };

    animRef.current = requestAnimationFrame(tick);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const radius = viewportWidth >= 1280 ? 640 : viewportWidth >= 768 ? 480 : 310;
  const cardWidth = viewportWidth >= 1280 ? 310 : viewportWidth >= 768 ? 235 : 160;
  const cardHeight = viewportWidth >= 1280 ? 395 : viewportWidth >= 768 ? 295 : 210;
  const stageHeight = viewportWidth >= 1280 ? 420 : viewportWidth >= 768 ? 320 : 235;

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, startAngle: angle, moved: false };
  };

  const handlePointerMove = (e) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 4) dragRef.current.moved = true;
      setAngle(dragRef.current.startAngle + dx * 0.2);
    }
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleCardSelect = (cat) => {
    if (dragRef.current.moved) return;
    onInspectMaterial?.(cat.id);
    const el = document.getElementById(`material-${cat.id}`) || document.getElementById('materials');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="top"
      className="relative bg-white pt-32 sm:pt-36 pb-8 sm:pb-14 overflow-hidden"
    >
      {/* Warm Light Mocha & Espresso corner ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 w-[760px] h-[680px] rounded-full opacity-80 blur-[95px]"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, rgba(245, 238, 219, 0.95) 0%, rgba(107, 81, 64, 0.16) 46%, rgba(241, 234, 224, 0) 76%)',
        }}
      />

      {/* Centered 2-Line Hero Heading & Subtitle */}
      <div className="vp-hero-enter relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-5">
        <h1 className="max-w-[920px] mx-auto text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.08] text-[#3D2B1F]">
          Elevate Your Spaces,
          <br />
          Redefine Every Surface.
        </h1>

        <p className="max-w-[660px] mx-auto text-sm sm:text-base text-[#6B5140]/85 leading-relaxed">
          {BUSINESS_INFO.brandName} redefines modern living through elite interior, exterior &amp;
          home decoration materials — plywood, veneers, laminates, Corian, louvers, and more across
          India.
        </p>
      </div>

      {/* 3D Panoramic Carousel strictly aligned inside max-w-[1200px] */}
      <div className="vp-hero-enter relative z-10 mt-6 sm:mt-8 px-4 sm:px-6 lg:px-10">
        <div
          className="max-w-[1200px] mx-auto relative overflow-hidden rounded-[18px] select-none cursor-grab active:cursor-grabbing"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div
            className="vp-stage-3d relative w-full"
            style={{ height: `${stageHeight}px` }}
          >
            {MATERIAL_CATEGORIES.map((cat, idx) => {
              const raw = (idx * 30 + angle) % 360;
              const rel = ((raw + 540) % 360) - 180;
              const absRel = Math.abs(rel);

              const edgeFade = 1 - smoothStep(66, 88, absRel);
              const isVisible = absRel < 89;
              const isHovered = hoveredIdx === idx;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => handleCardSelect(cat)}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    marginLeft: `-${cardWidth / 2}px`,
                    marginTop: `-${cardHeight / 2}px`,
                    transform: `rotateY(${rel}deg) translateZ(-${radius}px)`,
                    opacity: isVisible ? edgeFade : 0,
                    visibility: isVisible ? 'visible' : 'hidden',
                    pointerEvents: absRel < 78 ? 'auto' : 'none',
                  }}
                  className="vp-card-3d cursor-pointer group"
                >
                  <div
                    className={`relative w-full h-full rounded-[16px] overflow-hidden bg-gradient-to-b from-[#F1EAE0] to-[#F5EEDB] border transition-shadow duration-300 ${isHovered
                      ? 'border-[#6B5140]/60 shadow-[0_24px_55px_rgba(107,81,64,0.28)] ring-2 ring-[#6B5140]/40'
                      : 'border-[#6B5140]/15 shadow-[0_14px_32px_rgba(61,43,31,0.14)]'
                      }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      draggable={false}
                      fetchpriority={absRel < 45 ? 'high' : 'low'}
                      decoding={absRel < 45 ? 'sync' : 'async'}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#3D2B1F]/85 via-[#6B5140]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="text-[11px] font-medium uppercase tracking-wider text-[#F5EEDB]">
                        {cat.zone}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-[#F1EAE0]">
                        {cat.shortName}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
