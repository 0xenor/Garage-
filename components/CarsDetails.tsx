"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowLeft, ChevronLeft, ChevronRight, Car, Fuel,
  Zap, Calendar, Settings2, Gauge, Tag, MessageCircle,
  Phone, ChevronDown, ChevronUp, Clock,
} from "lucide-react";

/* ══════════════════════════════════════════════
   DATA — swap images / specs as needed
══════════════════════════════════════════════ */
const CAR = {
  name: "Audi Q8",
  brand: "Audi",
  model: "Q8",
  price: 78000,
  year: 2024,
  fuel: "Hybrid",
  hp: 340,
  transmission: "Automatic",
  type: "SUV",
  km: "12,400 km",
  postedDaysAgo: 3,
  description: `The Audi Q8 is the flagship SUV of the Audi lineup, blending the practicality of an SUV with the sleek silhouette of a coupé. Powered by a sophisticated hybrid drivetrain producing 340 HP, it delivers effortless performance across all driving conditions.

Inside, the Q8 sets a new benchmark for luxury. The dual-screen MMI touch response system, Valcona leather sport seats, and ambient lighting system with 30 colour options create an environment of composed opulence. Every surface is precisely engineered — from the brushed aluminium inlays to the haptic-feedback controls.

Equipped with Audi's quattro all-wheel drive, adaptive air suspension, and night vision assist, the Q8 is as capable as it is comfortable. Whether navigating the city or commanding the open road, this is the SUV that refuses to compromise.`,
  images: [
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=85",
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=85",
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=85",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85",
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85",
  ],
};

const SPECS = [
  { icon: <Tag    size={16} strokeWidth={2} />, label: "Brand",        value: CAR.brand },
  { icon: <Car    size={16} strokeWidth={2} />, label: "Model",        value: CAR.model },
  { icon: <Fuel   size={16} strokeWidth={2} />, label: "Fuel Type",    value: CAR.fuel  },
  { icon: <Zap    size={16} strokeWidth={2} />, label: "Horsepower",   value: `${CAR.hp} HP` },
  { icon: <Calendar size={16} strokeWidth={2}/>,label: "Year",         value: CAR.year  },
  { icon: <Settings2 size={16} strokeWidth={2}/>,label:"Transmission", value: CAR.transmission },
  { icon: <Car    size={16} strokeWidth={2} />, label: "Type",         value: CAR.type  },
  { icon: <Gauge  size={16} strokeWidth={2} />, label: "Kilometrage",  value: CAR.km    },
];

function fmt(n: number) {
  return "$" + n.toLocaleString("en-US");
}

/* ══════════════════════════════════════════════
   IMAGE SLIDER
══════════════════════════════════════════════ */
function ImageSlider({ images }: { images: string[] }) {
  const [active, setActive]   = useState(0);
  const [fading, setFading]   = useState(false);
  const [dir,    setDir]      = useState<1 | -1>(1);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const go = useCallback((next: number, direction: 1 | -1 = 1) => {
    if (fading) return;
    setDir(direction);
    setFading(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActive(next);
      setFading(false);
    }, 320);
  }, [fading]);

  const prev = () => go((active - 1 + images.length) % images.length, -1);
  const next = () => go((active + 1) % images.length, 1);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

      {/* Main image */}
      <div style={{
        position: "relative",
        borderRadius: 20,
        overflow: "hidden",
        aspectRatio: "16/10",
        background: "#111",
        boxShadow: "0 24px 60px rgba(0,0,0,0.14)",
      }}>
        <img
          key={active}
          src={images[active]}
          alt="Car"
          style={{
            width: "100%", height: "100%",
            objectFit: "cover", display: "block",
            opacity: fading ? 0 : 1,
            transform: fading
              ? `translateX(${dir * 18}px) scale(0.98)`
              : "translateX(0) scale(1)",
            transition: "opacity .32s cubic-bezier(.25,.46,.45,.94), transform .32s cubic-bezier(.25,.46,.45,.94)",
            willChange: "opacity, transform",
          }}
        />

        {/* Prev / Next */}
        {[
          { onClick: prev, Icon: ChevronLeft,  side: "left:  14px" },
          { onClick: next, Icon: ChevronRight, side: "right: 14px" },
        ].map(({ onClick, Icon, side }) => (
          <button
            key={side}
            onClick={onClick}
            style={{
              position: "absolute",
              top: "50%", transform: "translateY(-50%)",
              ...(side.includes("left") ? { left: 14 } : { right: 14 }),
              width: 40, height: 40,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(8px)",
              border: "none",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
              transition: "background .18s ease, transform .18s ease",
              zIndex: 2,
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.88)")}
          >
            <Icon size={18} strokeWidth={2.2} color="#0d0d0d" />
          </button>
        ))}

        {/* Counter badge */}
        <div style={{
          position: "absolute", bottom: 14, right: 14,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(8px)",
          color: "#fff",
          fontSize: 12, fontWeight: 700,
          padding: "4px 10px", borderRadius: 20,
          fontFamily: "'Syne', sans-serif",
          letterSpacing: ".04em",
        }}>
          {active + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div style={{
        display: "flex", gap: 8, overflowX: "auto",
        paddingBottom: 4,
        scrollbarWidth: "none",
      }}>
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => go(i, i > active ? 1 : -1)}
            style={{
              flexShrink: 0,
              width: 72, height: 52,
              borderRadius: 10,
              overflow: "hidden",
              border: i === active
                ? "2.5px solid #0d0d0d"
                : "2.5px solid transparent",
              padding: 0,
              cursor: "pointer",
              transition: "border-color .2s ease, opacity .2s ease",
              opacity: i === active ? 1 : 0.55,
            }}
          >
            <img
              src={src}
              alt={`view-${i}`}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   SPEC CARD
══════════════════════════════════════════════ */
function SpecCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div style={{
      background: "#f4f5f7",
      borderRadius: 14,
      padding: "16px 18px",
      display: "flex",
      flexDirection: "column",
      gap: 10,
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <span style={{
          width: 32, height: 32,
          background: "#0d0d0d",
          borderRadius: 9,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", flexShrink: 0,
        }}>
          {icon}
        </span>
        <span style={{
          fontSize: 12, fontWeight: 600,
          color: "rgba(0,0,0,0.45)",
          fontFamily: "'Syne', sans-serif",
          letterSpacing: ".02em",
        }}>
          {label}
        </span>
      </div>
      <div style={{
        fontSize: 16, fontWeight: 800,
        color: "#0d0d0d",
        fontFamily: "'Syne', sans-serif",
        letterSpacing: "-.02em",
      }}>
        {value}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════
   DESCRIPTION with show more/less
══════════════════════════════════════════════ */
const DESC_LIMIT = 220;

function Description({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > DESC_LIMIT;
  const shown  = expanded || !isLong ? text : text.slice(0, DESC_LIMIT) + "…";

  return (
    <div style={{
      background: "#fff",
      border: "1px solid rgba(0,0,0,0.07)",
      borderRadius: 16,
      padding: "22px 24px",
    }}>
      <div style={{
        fontSize: "clamp(.88rem,2vw,.95rem)",
        fontWeight: 500,
        color: "rgba(0,0,0,0.62)",
        lineHeight: 1.78,
        fontFamily: "'Syne', sans-serif",
        overflow: "hidden",
        maxHeight: expanded ? 800 : isLong ? 120 : 800,
        transition: "max-height .45s cubic-bezier(.25,.46,.45,.94)",
        whiteSpace: "pre-line",
      }}>
        {shown}
      </div>

      {isLong && (
        <button
          onClick={() => setExpanded(e => !e)}
          style={{
            marginTop: 12,
            display: "flex", alignItems: "center", gap: 5,
            background: "none", border: "none", cursor: "pointer", padding: 0,
            fontFamily: "'Syne', sans-serif",
            fontSize: 13, fontWeight: 700,
            color: "#0d0d0d",
            letterSpacing: ".01em",
            transition: "opacity .2s ease",
          }}
        >
          {expanded ? <><ChevronUp size={15} /> Show Less</> : <><ChevronDown size={15} /> Show More</>}
        </button>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
export default function CarDetails() {
  const [entered, setEntered] = useState(false);
  useEffect(() => { const t = setTimeout(() => setEntered(true), 60); return () => clearTimeout(t); }, []);

  const enter = (delay: string): React.CSSProperties => ({
    opacity: entered ? 1 : 0,
    transform: entered ? "translateY(0)" : "translateY(22px)",
    transition: `opacity .75s cubic-bezier(.25,.46,.45,.94) ${delay}, transform .75s cubic-bezier(.25,.46,.45,.94) ${delay}`,
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .cd-page {
          min-height: 100vh;
          background: #f7f7f8;
          padding: clamp(80px,12vw,110px) 0 80px;
          font-family: 'Syne', sans-serif;
        }
        .cd-wrap {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 clamp(16px,5vw,40px);
        }

        /* Top section: image left, info right */
        .cd-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px, 4vw, 52px);
          align-items: start;
          margin-bottom: 52px;
        }
        @media (max-width: 780px) {
          .cd-top { grid-template-columns: 1fr; }
        }

        /* Specs grid */
        .cd-specs {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        @media (max-width: 480px) {
          .cd-specs { grid-template-columns: 1fr; }
        }

        /* CTA section */
        .cd-cta {
          background: #0d0d0d;
          border-radius: 20px;
          padding: clamp(28px, 5vw, 44px) clamp(24px, 5vw, 48px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          margin-top: 52px;
        }
        .cd-cta-btn {
          display: flex; align-items: center; gap: 9px;
          background: #fff; color: #0d0d0d;
          border: none; border-radius: 12px;
          padding: 14px 28px;
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 800;
          letter-spacing: -.01em;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease, box-shadow .2s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .cd-cta-btn:hover {
          background: #f0f0f0;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(255,255,255,0.15);
        }
        .cd-cta-btn-ghost {
          background: rgba(255,255,255,0.1);
          color: #fff;
          border: 1.5px solid rgba(255,255,255,0.2);
        }
        .cd-cta-btn-ghost:hover {
          background: rgba(255,255,255,0.18);
          transform: translateY(-2px);
        }

        /* Back link */
        .cd-back {
          display: inline-flex; align-items: center; gap: 7px;
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 600;
          color: rgba(0,0,0,0.5);
          text-decoration: none; background: none; border: none;
          cursor: pointer; margin-bottom: 28px;
          transition: color .2s ease;
          letter-spacing: -.01em;
          padding: 0;
        }
        .cd-back:hover { color: #0d0d0d; }

        /* Divider */
        .cd-divider {
          height: 1px;
          background: rgba(0,0,0,0.08);
          margin: 20px 0;
        }

        /* Scrollbar hide */
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="cd-page">
        <div className="cd-wrap">

          {/* Back */}
          <button className="cd-back" style={enter("0s")}>
            <ArrowLeft size={16} strokeWidth={2.2} />
            Back to Collection
          </button>

          {/* ── TOP: Image + Info ── */}
          <div className="cd-top">

            {/* Image slider */}
            <div style={enter(".08s")}>
              <ImageSlider images={CAR.images} />
            </div>

            {/* Right info panel */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>

              {/* Post date */}
              <div style={{
                ...enter(".12s"),
                display: "flex", alignItems: "center", gap: 6,
                marginBottom: 10,
              }}>
                <Clock size={13} strokeWidth={2} color="rgba(0,0,0,0.38)" />
                <span style={{
                  fontSize: 12, fontWeight: 600,
                  color: "rgba(0,0,0,0.38)",
                  letterSpacing: ".02em",
                }}>
                  Posted {CAR.postedDaysAgo} day{CAR.postedDaysAgo !== 1 ? "s" : ""} ago
                </span>
              </div>

              {/* Name */}
              <h1 style={{
                ...enter(".16s"),
                fontSize: "clamp(2rem,4.5vw,3rem)",
                fontWeight: 800,
                color: "#0d0d0d",
                letterSpacing: "-.05em",
                lineHeight: 1,
                marginBottom: 10,
              }}>
                {CAR.name}
              </h1>

              {/* Price */}
              <div style={{
                ...enter(".2s"),
                fontSize: "clamp(1.6rem,3.5vw,2.2rem)",
                fontWeight: 800,
                color: "#0d0d0d",
                letterSpacing: "-.04em",
                marginBottom: 18,
              }}>
                {fmt(CAR.price)}
              </div>

              <div className="cd-divider" />

              {/* Description */}
              <p style={{
                fontSize: 13, fontWeight: 600,
                color: "rgba(0,0,0,0.38)",
                letterSpacing: ".06em",
                textTransform: "uppercase",
                marginBottom: 10,
                marginTop: 4,
                ...enter(".24s"),
              }}>
                Description
              </p>
              <div style={enter(".26s")}>
                <Description text={CAR.description} />
              </div>

            </div>
          </div>

          {/* ── SPECS ── */}
          <div style={enter(".3s")}>
            <h2 style={{
              fontSize: "clamp(1.2rem,3vw,1.5rem)",
              fontWeight: 800,
              color: "#0d0d0d",
              letterSpacing: "-.03em",
              marginBottom: 16,
            }}>
              Specifications
            </h2>
            <div className="cd-specs">
              {SPECS.map(s => (
                <SpecCard key={s.label} icon={s.icon} label={s.label} value={s.value} />
              ))}
            </div>
          </div>

          {/* ── CTA ── */}
          <div className="cd-cta" style={enter(".38s")}>
            <div>
              <div style={{
                fontSize: "clamp(1.1rem,3vw,1.45rem)",
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-.03em",
                marginBottom: 6,
              }}>
                Interested in the {CAR.name}?
              </div>
              <div style={{
                fontSize: 13,
                fontWeight: 500,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.5,
              }}>
                Contact us today and our team will guide you through the purchase.
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="cd-cta-btn">
                <MessageCircle size={15} strokeWidth={2.2} />
                WhatsApp Us
              </button>
              <button className="cd-cta-btn cd-cta-btn-ghost">
                <Phone size={15} strokeWidth={2.2} />
                Call Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}