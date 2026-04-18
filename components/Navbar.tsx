"use client";
import React, { useState, useEffect, useCallback, memo } from "react";
import { Home, User, Car, Star, Mail } from "lucide-react";

const NAV_LINKS = [
  { name: "Home",    id: "home",    icon: Home },
  { name: "About",   id: "about",   icon: User },
  { name: "Cars",    id: "cars",    icon: Car  },
  { name: "Reviews", id: "reviews", icon: Star },
  { name: "Contact", id: "contact", icon: Mail },
] as const;

type NavId = typeof NAV_LINKS[number]["id"];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const DesktopLink = memo(function DesktopLink({
  name, active, onClick, icon: Icon,
}: { name: string; active: boolean; onClick: () => void; icon: React.ElementType }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "'Syne', sans-serif",
        fontSize: 13.5,
        fontWeight: 600,
        letterSpacing: "-.025em",
        color: active ? "#fff" : "rgba(255,255,255,.52)",
        background: "none",
        border: "none",
        cursor: "pointer",
        position: "relative",
        padding: "4px 0",
        transition: "color .25s ease",
        whiteSpace: "nowrap",
      }}
    >
      <Icon size={15} strokeWidth={active ? 2.2 : 1.8} />
      {name}
      <span style={{
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        height: 1.5,
        background: "#fff",
        borderRadius: 2,
        opacity: active ? 0.48 : 0,
        transition: "opacity .25s ease",
      }} />
    </button>
  );
});

const MobileIconLink = memo(function MobileIconLink({
  name, active, onClick, icon: Icon,
}: { name: string; active: boolean; onClick: () => void; icon: React.ElementType }) {
  return (
    <button
      onClick={onClick}
      aria-label={name}
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        height: 52,
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: 0,
      }}
    >
      <Icon
        size={21}
        strokeWidth={active ? 2.2 : 1.6}
        color={active ? "#ffffff" : "rgba(255,255,255,0.42)"}
        style={{ transition: "color .22s ease" }}
      />
      <span style={{
        display: "block",
        width: 4,
        height: 4,
        borderRadius: "50%",
        background: "#fff",
        opacity: active ? 0.72 : 0,
        transition: "opacity .22s ease",
        flexShrink: 0,
      }} />
    </button>
  );
});

const Navbar = () => {
  const [active,   setActive]   = useState<NavId>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.35 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = useCallback((id: NavId) => { setActive(id); scrollToSection(id); }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&display=swap');

        .nb-desktop { display: flex !important; }
        .nb-mobile  { display: none  !important; }
        @media (max-width: 767px) {
          .nb-desktop { display: none !important; }
          .nb-mobile  { display: flex !important; }
        }

        /* Animated border via conic-gradient */
        @property --angle {
          syntax: "<angle>";
          inherits: false;
          initial-value: 0deg;
        }

        @keyframes rotateBorder {
          to { --angle: 360deg; }
        }

        .nb-pill-desktop,
        .nb-pill-mobile {
          position: relative;
        }

        .nb-pill-desktop::before,
        .nb-pill-mobile::before {
          content: "";
          position: absolute;
          inset: -1.5px;
          border-radius: inherit;
          padding: 1.5px;
          background: conic-gradient(
            from var(--angle),
            transparent 0deg,
            rgba(255,255,255,0.55) 60deg,
            rgba(255,255,255,0.9) 120deg,
            rgba(255,255,255,0.55) 180deg,
            transparent 240deg,
            transparent 360deg
          );
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: rotateBorder 4s linear infinite;
          pointer-events: none;
        }
      `}</style>

      {/* ── Desktop ── */}
      <nav
        className="nb-desktop"
        style={{
          position: "fixed", top: 24, left: 0, right: 0,
          zIndex: 100, justifyContent: "center", padding: "0 16px",
        }}
      >
        <div
          className="nb-pill-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%", maxWidth: 680,
            height: 55, padding: "0 36px",
            borderRadius: 999,
            background: scrolled
              ? "rgba(10, 10, 10, 0.94)"
              : "rgba(18, 18, 18, 0.52)",
            backdropFilter: "blur(28px) saturate(180%)",
            WebkitBackdropFilter: "blur(28px) saturate(180%)",
            boxShadow: scrolled
              ? "0 8px 40px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.04)"
              : "0 4px 32px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.06)",
            transition: "background .32s ease, box-shadow .32s ease",
          }}
        >
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <DesktopLink
                key={l.id} name={l.name} icon={l.icon}
                active={active === l.id}
                onClick={() => handleNav(l.id)}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* ── Mobile ── */}
      <nav
        className="nb-mobile nb-pill-mobile"
        style={{
          position: "fixed",
          top: 14, left: 10, right: 10,
          zIndex: 100,
          alignItems: "center",
          justifyContent: "center",
          height: 62,
          borderRadius: 22,
          background: scrolled
            ? "rgba(10, 10, 10, 0.94)"
            : "rgba(18, 18, 18, 0.52)",
          backdropFilter: "blur(28px) saturate(180%)",
          WebkitBackdropFilter: "blur(28px) saturate(180%)",
          boxShadow: scrolled
            ? "0 8px 40px rgba(0,0,0,0.65)"
            : "0 4px 32px rgba(0,0,0,0.32)",
          transition: "background .32s ease, box-shadow .32s ease",
        }}
      >
        <div style={{ display: "flex", flex: 1, alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <MobileIconLink
              key={l.id} name={l.name} icon={l.icon}
              active={active === l.id}
              onClick={() => handleNav(l.id)}
            />
          ))}
        </div>
      </nav>
    </>
  );
};

export default memo(Navbar);