"use client";

import React, { useState } from "react";

const BRANDS = [
  {
    name: "BMW",
    logo: "https://cdn.simpleicons.org/bmw/111111",
  },
  {
    name: "Audi",
    logo: "https://cdn.simpleicons.org/audi/111111",
  },
  {
    name: "Porsche",
    logo: "https://cdn.simpleicons.org/porsche/111111",
  },
  {
    name: "Mercedes",
    logo: "https://cdn.simpleicons.org/mercedes/111111",
  },
  {
    name: "Volkswagen",
    logo: "https://cdn.simpleicons.org/volkswagen/111111",
  },
  {
    name: "Toyota",
    logo: "https://cdn.simpleicons.org/toyota/111111",
  },
  {
    name: "Tesla",
    logo: "https://cdn.simpleicons.org/tesla/111111",
  },
  {
    name: "Volvo",
    logo: "https://cdn.simpleicons.org/volvo/111111",
  },
];

const TRACK = [...BRANDS, ...BRANDS, ...BRANDS];

function BrandItem({ name, logo }: { name: string; logo: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        padding: "0 clamp(24px, 4vw, 48px)",
        cursor: "default",
        flexShrink: 0,
        transition: "transform 0.3s cubic-bezier(.25,.46,.45,.94)",
        transform: hovered ? "scale(1.12)" : "scale(1)",
      }}
    >
      <img
        src={logo}
        alt={name}
        width={44}
        height={44}
        style={{
          objectFit: "contain",
          display: "block",
          opacity: hovered ? 0.95 : 0.7,
          filter: hovered
            ? "grayscale(0%) brightness(0.15)"
            : "grayscale(100%) brightness(0.3)",
          transition:
            "opacity 0.3s ease, filter 0.3s ease",
          userSelect: "none",
          pointerEvents: "none",
        }}
        draggable={false}
      />
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: hovered ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.22)",
          transition: "color 0.3s ease",
          fontFamily: "var(--font-syne), sans-serif",
          whiteSpace: "nowrap",
        }}
      >
        {name}
      </span>
    </div>
  );
}

export default function Brands() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <style>{`
        @keyframes brandScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }

        .brands-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: brandScroll 28s linear infinite;
          will-change: transform;
        }

        .brands-track.paused {
          animation-play-state: paused;
        }

        .brands-separator {
          width: 1px;
          height: 24px;
          background: rgba(0, 0, 0, 0.1);
          flex-shrink: 0;
        }

        .brands-fade-l,
        .brands-fade-r {
          position: absolute;
          top: 0; bottom: 0;
          width: clamp(48px, 10vw, 120px);
          z-index: 2;
          pointer-events: none;
        }
        .brands-fade-l {
          left: 0;
          background: linear-gradient(to right, #f5f5f7, transparent);
        }
        .brands-fade-r {
          right: 0;
          background: linear-gradient(to left, #f5f5f7, transparent);
        }
      `}</style>

      <section
        style={{
          background: "#ffffff",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
          padding: "clamp(32px, 5vw, 52px) 0",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Label */}
        <p
          style={{
            textAlign: "center",
            fontSize: "clamp(9px, 1.2vw, 10px)",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(0,0,0,0.28)",
            marginBottom: "clamp(20px, 3vw, 32px)",
            fontFamily: "var(--font-syne), sans-serif",
          }}
        >
          Cars Available
        </p>

        {/* Carousel */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="brands-fade-l" />
          <div className="brands-fade-r" />

          <div style={{ overflow: "hidden" }}>
            <div className={`brands-track${paused ? " paused" : ""}`}>
              {TRACK.map((brand, i) => (
                <React.Fragment key={`${brand.name}-${i}`}>
                  <BrandItem name={brand.name} logo={brand.logo} />
                  {i < TRACK.length - 1 && (
                    <div className="brands-separator" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}