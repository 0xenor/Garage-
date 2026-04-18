"use client";

import React, { useEffect, useRef, useState } from "react";

const stats = [
  { value: 14,  suffix: "+", label: "Years Experience" },
  { value: 365, suffix: "+", label: "Cars Sold"        },
  { value: 99, suffix: "%", label: "Satisfaction"     },
];

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function useCountUp(target: number, duration = 2600, delay = 0, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const t = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setCount(Math.round(easeOutQuart(p) * target));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); };
  }, [active, target, duration, delay]);
  return count;
}

function StatCounter({ value, suffix, label, delay, active }: {
  value: number; suffix: string; label: string; delay: number; active: boolean;
}) {
  const count = useCountUp(value, 2600, delay, active);
  return (
    <div style={{
      opacity:   active ? 1 : 0,
      transform: active ? "translateY(0)" : "translateY(18px)",
      transition: `opacity 1s cubic-bezier(.25,.46,.45,.94) ${delay}ms,
                   transform 1s cubic-bezier(.25,.46,.45,.94) ${delay}ms`,
      minWidth: 0,
    }}>
      <div style={{
        fontSize: "clamp(1.5rem, 5vw, 2.4rem)",
        fontWeight: 800,
        color: "#0d0d0d",
        letterSpacing: "-.04em",
        lineHeight: 1,
        fontVariantNumeric: "tabular-nums",
        fontFamily: "'Syne', sans-serif",
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontSize: "clamp(11px, 2.5vw, 13px)",
        fontWeight: 600,
        color: "rgba(0,0,0,.4)",
        marginTop: 5,
        letterSpacing: ".02em",
        fontFamily: "'Syne', sans-serif",
      }}>
        {label}
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef   = useRef<HTMLDivElement>(null);
  const [vis,  setVis]  = useState(false);
  const [sVis, setSVis] = useState(false);

  useEffect(() => {
    function observe(el: Element | null, cb: () => void, thresh = 0.08) {
      if (!el) return () => {};
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { cb(); io.disconnect(); }
      }, { threshold: thresh });
      io.observe(el);
      return () => io.disconnect();
    }
    const a = observe(sectionRef.current, () => setVis(true));
    const b = observe(statsRef.current,   () => setSVis(true), 0.4);
    return () => { a(); b(); };
  }, []);

  const enter = (delay: string, axis: "Y" | "X" = "Y", dist = 26): React.CSSProperties => ({
    opacity:    vis ? 1 : 0,
    transform:  vis
      ? "translate(0,0)"
      : axis === "Y" ? `translateY(${dist}px)` : `translate(${dist}px, 10px)`,
    transition: `opacity 1.15s cubic-bezier(.25,.46,.45,.94) ${delay},
                 transform 1.15s cubic-bezier(.25,.46,.45,.94) ${delay}`,
    willChange: "opacity, transform",
  });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap');

        @keyframes floatBadge {
          0%,100% { transform: rotate(-2deg) translateY(0);    }
          50%     { transform: rotate(-2deg) translateY(-7px); }
        }
        .badge-float { animation: floatBadge 4s ease-in-out infinite; }

        .about-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 7vw, 80px);
          align-items: center;
        }

        @media (max-width: 680px) {
          .about-inner {
            grid-template-columns: 1fr !important;
          }
          .about-img-col  { order: -1; }
          .about-text-col { order:  1; }
        }
      `}</style>

      <section
        id="about"
        ref={sectionRef}
        style={{
          background: "#ffffff",
          padding: "clamp(60px, 10vw, 100px) 0",
          fontFamily: "'Syne', sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          className="about-inner"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 clamp(20px, 5vw, 40px)",
          }}
        >
          {/* ── Text ── */}
          <div className="about-text-col">
            <h2 style={{
              fontSize: "clamp(2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              color: "#0d0d0d",
              letterSpacing: "-.04em",
              lineHeight: 1.05,
              margin: "0 0 clamp(16px, 3vw, 28px)",
              ...enter(".05s"),
            }}>
              About Our<br />Garage
            </h2>

            {[
              { text: "Welcome to the premier destination for luxury and performance vehicles. With over 14 years of experience in the automotive industry, we pride ourselves on offering an exceptional selection of the world's finest automobiles.", delay: ".15s" },
              { text: "Our team of automotive experts carefully curates each vehicle in our collection, ensuring every car meets our rigorous standards for quality, performance, and luxury — from exotic sports cars to prestigious sedans and powerful SUVs.", delay: ".25s" },
              { text: "We believe in building lasting relationships with our clients, providing personalized service and expert guidance throughout your car-buying journey. Visit our showroom and experience the difference passion and expertise can make.", delay: ".34s", mb: true },
            ].map(({ text, delay, mb }, i) => (
              <p key={i} style={{
                ...pStyle,
                marginBottom: mb ? "clamp(28px, 5vw, 44px)" : "clamp(12px, 2vw, 20px)",
                ...enter(delay),
              }}>
                {text}
              </p>
            ))}

            <div
              ref={statsRef}
              style={{ display: "flex", gap: "clamp(20px, 5vw, 44px)", flexWrap: "wrap" }}
            >
              {stats.map((s, i) => (
                <StatCounter
                  key={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  label={s.label}
                  delay={i * 190}
                  active={sVis}
                />
              ))}
            </div>
          </div>

          <div
            className="about-img-col"
            style={{ position: "relative", ...enter(".22s", "X", 34) }}
          >
            <div style={{
              borderRadius: "clamp(14px, 2vw, 20px)",
              overflow: "hidden",
              boxShadow: "0 28px 90px rgba(0,0,0,0.17)",
              aspectRatio: "4/3",
              background: "#111",
            }}>
              <img
                src="https://res.cloudinary.com/dumqbtseq/image/upload/v1776027620/garage_i3tzp4.png"
                alt="Showroom"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", display: "block",
                  transform: vis ? "scale(1)" : "scale(1.06)",
                  transition: "transform 1.8s cubic-bezier(.25,.46,.45,.94) .22s",
                  willChange: "transform",
                }}
              />
            </div>

            <div
              className={vis ? "badge-float" : ""}
              style={{
                position: "absolute",
                bottom: "clamp(-14px, -2.5vw, -20px)",
                left:   "clamp(-12px, -2.5vw, -28px)",
                background: "linear-gradient(145deg, #2b1d0e 0%, #160e07 100%)",
                borderRadius: "clamp(10px, 1.5vw, 16px)",
                padding: "clamp(12px, 2vw, 18px) clamp(14px, 2.5vw, 24px)",
                boxShadow: "0 16px 52px rgba(0,0,0,.38), 0 4px 14px rgba(0,0,0,.24), inset 0 1px 0 rgba(255,255,255,.06)",
                transform: "rotate(-2deg)",
                minWidth: "clamp(110px, 18vw, 148px)",
                userSelect: "none",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", inset: 0, borderRadius: "inherit",
                background: "linear-gradient(135deg, rgba(255,200,110,.07) 0%, transparent 55%)",
                pointerEvents: "none",
              }} />
              <div style={{
                fontSize: "clamp(18px, 3.5vw, 26px)",
                fontWeight: 800, color: "#f0e4d0",
                letterSpacing: "-.04em", lineHeight: 1.1,
                fontFamily: "'Syne', sans-serif", position: "relative",
              }}>
                14+ Years
              </div>
              <div style={{
                fontSize: "clamp(9px, 1.5vw, 11px)",
                fontWeight: 700, color: "rgba(240,228,208,.45)",
                letterSpacing: ".09em", textTransform: "uppercase",
                marginTop: 4, fontFamily: "'Syne', sans-serif", position: "relative",
              }}>
                Experience
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const pStyle: React.CSSProperties = {
  fontSize: "clamp(.85rem, 2.2vw, .97rem)",
  fontWeight: 500,
  color: "rgba(0,0,0,.58)",
  lineHeight: 1.78,
  marginBottom: 20,
};