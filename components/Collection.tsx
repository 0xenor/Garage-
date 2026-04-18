"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Fuel, Zap, Car, ChevronRight, ArrowLeft,
  ChevronLeft, ChevronDown, ChevronUp,
  Tag, Calendar, Settings2, Gauge,
  MessageCircle, Phone, Clock,
} from "lucide-react";

/* ═══════════════════════════════════════════
   TYPES
═══════════════════════════════════════════ */
type CarEntry = {
  id: number; name: string; brand: string; model: string;
  price: number; fuel: string; hp: number; type: string;
  transmission: string; year: number; km: string;
  postedDaysAgo: number; description: string;
  img: string; images: string[];
};

/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const CARS: CarEntry[] = [
  {
    id: 1, name: "Audi RSQ8", brand: "Audi", model: "RSQ8",
    price: 220000, fuel: "Essence", hp: 631, type: "SUV",
    transmission: "Automatic", year: 2026, km: "1,200 km", postedDaysAgo: 6,
    description: `The Audi RS Q8 is a top-tier performance SUV combining luxury and supercar-level power. It comes with a 4.0L twin-turbo V8 engine shared with Lamborghini Urus, delivering extreme acceleration while keeping full comfort and advanced tech inside. Perfect mix between daily usability and sports car performance.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776036168/audi_wscptt.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776036168/audi_wscptt.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776035992/rsq_wce9ow.png",
    ],
  },
  {
    id: 2, name: "Mercedes CLA 220d", brand: "Mercedes", model: "CLA",
    price: 44300, fuel: "Diesel", hp: 190, type: "Sedan",
    transmission: "Automatic", year: 2023, km: "41,000 km", postedDaysAgo: 5,
    description: `The Mercedes CLA 220d is a stylish compact luxury coupe that focuses on fuel efficiency + premium comfort. With its 2.0L diesel engine and around 190 hp, it delivers strong torque, smooth highway performance, and very low fuel consumption. It’s not a sports car, but more a premium daily driver with elegant design and solid German engineering.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032356/cla2_c3mpek.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032356/cla2_c3mpek.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776031997/cla_zhsogj.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032411/cla3_xmyuz5.png",
    ],
  },
  {
    id: 3, name: "Porsche Macan", brand: "Porsche", model: "Macan",
    price: 84000, fuel: "Petrol", hp: 261, type: "SUV",
    transmission: "PDK", year: 2024, km: "34,500 km", postedDaysAgo: 1,
    description: `The Porsche Macan is a compact luxury SUV with real sports car DNA. It’s smaller than the Cayenne but much more agile and sporty. Even the base version feels quick, while the S and GTS models deliver serious performance close to sports cars. It combines Porsche handling, premium interior, and everyday usability, making it one of the most fun SUVs in its class.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032913/macan5_bufgzq.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032913/macan5_bufgzq.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032885/macan4_mjkkh1.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776032833/macan3_xtc6nq.png",
    ],
  },
  {
    id: 4, name: "Toyota Corolla", brand: "Toyota", model: "Corolla",
    price: 26000, fuel: "Hybrid", hp: 126, type: "Sedan",
    transmission: "Automatic", year: 2020, km: "86,400 km", postedDaysAgo: 3,
    description: `The Toyota Corolla is one of the most reliable and fuel-efficient cars in the world. It’s built for daily driving, comfort, and low maintenance costs. The hybrid versions are especially popular because they save fuel while still giving smooth performance. It’s not a sport car, but a perfect daily car for city + highway use.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776033671/toyota_lmuyfx.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776033671/toyota_lmuyfx.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776034158/corolla2_iomfen.png",
    ],
  },
  {
    id: 5, name: "Tesla Model S", brand: "Tesla", model: "Model S Plaid",
    price: 78300, fuel: "Electric", hp: 670, type: "Sedan",
    transmission: "Single-Speed", year: 2021, km: "56,824 km", postedDaysAgo: 4,
    description: `The Tesla Model S Plaid redefines what a sedan can be. Three electric motors combine to produce 670 HP, enabling a 0–100 km/h time under 2 seconds.\n\nThe 17-inch cinematic display, yoke steering, and over-the-air updates keep the Model S perpetually current. Range of over 600 km on a single charge means you go further between stops than almost any competitor.\n\nThis is the future of performance, delivered today.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776034563/tesla_god4j4.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776034563/tesla_god4j4.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776034816/tesla_S_qhzene.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776034657/model_S_vnutii.png",
      
    ],
  },
  {
    id: 6, name: "Bmw 320d", brand: "BMW", model: "320d",
    price: 14500, fuel: "Diesel", hp: 175, type: "Sport",
    transmission: "Manuel", year: 2016, km: "106,150 km", postedDaysAgo: 6,
    description: `The BMW Série 3 2016 is one of the best sporty daily sedans in its class. The 320d version is very popular because it offers a good balance between fuel efficiency, strong torque, and driving pleasure. It’s not a luxury SUV like Porsche Macan, but it gives a very smooth and “premium German driving feel”, especially on highways.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776035471/bmw_e3u2fr.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776035471/bmw_e3u2fr.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776035507/serie_3_fvqjve.png",
    ],
  },
  {
    id: 7, name: "Volkswagen Touareg R-Line", brand: "Volkswagen", model: "Touareg R-Line",
    price: 86000, fuel: "Diesel", hp: 286, type: "SUV",
    transmission: "Automatic", year: 2023, km: "46,200 km", postedDaysAgo: 1,
    description: `The Volkswagen Touareg R-Line is a big premium SUV focused on comfort, space, and long-distance driving. It shares technology with Audi Q7/Q8, offering strong V6 diesel power, very smooth ride, and high-end interior features. It’s not a sporty SUV like Macan or RS models, but more a luxury family + highway cruiser with strong performance and stability.`,
    img: "https://res.cloudinary.com/dumqbtseq/image/upload/v1776037828/rline_qhlfjp.png",
    images: [
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776037828/rline_qhlfjp.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776037912/rlinee_uupdev.png",
      "https://res.cloudinary.com/dumqbtseq/image/upload/v1776038026/touareg_n2pb23.png",
    ],
  },
  {
    id: 8, name: "Volvo S-60", brand: "Volvo", model: "S-60",
    price: 26400, fuel: "Hybrid", hp: 250, type: "Sedan",
    transmission: "Dual-Clutch", year: 2023, km: "7,600 km", postedDaysAgo: 8,
    description: `The Bentley Continental GT is the definitive grand tourer — built to cover vast distances in total comfort and style. Its 4.0-litre twin-turbo V8 produces 550 HP with sublime refinement.\n\n10.9 square feet of hide, 88 individually crafted diamond-quilted cushions, and a 3D-animated rotating instrument panel define the interior. Every surface is hand-finished in Bentley's Crewe factory.\n\nThe Continental GT is not merely purchased — it is acquired.`,
    img: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=85",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=85",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85",
    ],
  },
  {
    id: 9, name: "Audi A6", brand: "Audi", model: "A6 40 TDI",
    price: 65000, fuel: "Diesel", hp: 245, type: "Sedan",
    transmission: "S tronic", year: 2023, km: "18,900 km", postedDaysAgo: 10,
    description: `The Audi A6 is the sweet spot in the Audi executive saloon range — premium enough to impress, practical enough for every day. The 2.0-litre TDI delivers 245 HP with exceptional efficiency.\n\nThe dual MMI touch displays eliminate virtually every physical button. The virtual cockpit pro offers a configurable digital instrument cluster, and the air quality package keeps the cabin pristine.\n\nFor those who need to project success without excess, the A6 is the rational and deeply satisfying choice.`,
    img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=85",
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=85",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=85",
    ],
  },
];

const CAR_TYPES    = ["All", "SUV", "Luxury", "Sport", "Sedan"];
const PRICE_RANGES = [
  { label: "All",          min: 0,      max: Infinity },
  { label: "Under $80k",   min: 0,      max: 80000    },
  { label: "$80k – $120k", min: 80000,  max: 120000   },
  { label: "Above $120k",  min: 120000, max: Infinity  },
];

const fmt = (n: number) => "$" + n.toLocaleString("en-US");

/* ═══════════════════════════════════════════
   INTERSECTION HOOK
═══════════════════════════════════════════ */
function useInView(threshold = 0.06) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, vis };
}

/* ═══════════════════════════════════════════
   IMAGE SLIDER
═══════════════════════════════════════════ */
function ImageSlider({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const [dir, setDir]       = useState<1 | -1>(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const go = useCallback((next: number, d: 1 | -1 = 1) => {
    if (fading) return;
    setDir(d); setFading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setActive(next); setFading(false); }, 300);
  }, [fading]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const prev = () => go((active - 1 + images.length) % images.length, -1);
  const next = () => go((active + 1) % images.length, 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {/* Main frame */}
      <div style={{
        position: "relative", borderRadius: 16, overflow: "hidden",
        aspectRatio: "16/10", background: "#111",
        boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
      }}>
        <img
          key={active} src={images[active]} alt="Car"
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            opacity: fading ? 0 : 1,
            transform: fading ? `translateX(${dir * 14}px) scale(0.98)` : "translateX(0) scale(1)",
            transition: "opacity .3s ease, transform .3s ease",
          }}
        />
        {/* Arrows */}
        {([
          { fn: prev, Icon: ChevronLeft,  style: { left: 10 }  },
          { fn: next, Icon: ChevronRight, style: { right: 10 } },
        ] as const).map(({ fn, Icon, style: pos }, idx) => (
          <button key={idx} onClick={fn} style={{
            position: "absolute", top: "50%", transform: "translateY(-50%)",
            ...pos, width: 36, height: 36, borderRadius: "50%",
            background: "rgba(255,255,255,0.88)", border: "none",
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", zIndex: 2,
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
            transition: "background .15s",
          }}
            onMouseEnter={e => (e.currentTarget.style.background = "#fff")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.88)")}
          >
            <Icon size={16} strokeWidth={2.2} color="#0d0d0d" />
          </button>
        ))}
        {/* Counter */}
        <span style={{
          position: "absolute", bottom: 10, right: 10,
          background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)",
          color: "#fff", fontSize: 11, fontWeight: 700,
          padding: "3px 9px", borderRadius: 20,
          fontFamily: "'Syne',sans-serif",
        }}>
          {active + 1} / {images.length}
        </span>
      </div>

      {/* Thumbnails */}
      <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 2, scrollbarWidth: "none" }}>
        {images.map((src, i) => (
          <button key={i} onClick={() => go(i, i > active ? 1 : -1)} style={{
            flexShrink: 0, width: 64, height: 44, padding: 0,
            borderRadius: 8, overflow: "hidden",
            border: i === active ? "2.5px solid #0d0d0d" : "2.5px solid transparent",
            opacity: i === active ? 1 : 0.5, cursor: "pointer",
            transition: "border-color .2s, opacity .2s",
          }}>
            <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SPEC CARD
═══════════════════════════════════════════ */
function SpecCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div style={{
      background: "#f4f5f7", borderRadius: 12,
      padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          width: 28, height: 28, background: "#0d0d0d", borderRadius: 7,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", flexShrink: 0,
        }}>{icon}</span>
        <span style={{
          fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.42)",
          fontFamily: "'Syne',sans-serif", letterSpacing: ".03em",
        }}>{label}</span>
      </div>
      <div style={{
        fontSize: 15, fontWeight: 800, color: "#0d0d0d",
        fontFamily: "'Syne',sans-serif", letterSpacing: "-.02em",
      }}>{value}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   DESCRIPTION TOGGLE
═══════════════════════════════════════════ */
function Description({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const isLong = text.length > 220;
  return (
    <div style={{
      background: "#fff", border: "1px solid rgba(0,0,0,0.07)",
      borderRadius: 14, padding: "18px 20px",
    }}>
      <div style={{
        fontSize: "clamp(.85rem,2vw,.93rem)", fontWeight: 500,
        color: "rgba(0,0,0,0.6)", lineHeight: 1.76,
        fontFamily: "'Syne',sans-serif", whiteSpace: "pre-line",
        overflow: "hidden",
        maxHeight: open ? 1000 : isLong ? 108 : 1000,
        transition: "max-height .42s cubic-bezier(.25,.46,.45,.94)",
      }}>{text}</div>
      {isLong && (
        <button onClick={() => setOpen(o => !o)} style={{
          marginTop: 9, display: "flex", alignItems: "center", gap: 4,
          background: "none", border: "none", cursor: "pointer", padding: 0,
          fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 700, color: "#0d0d0d",
        }}>
          {open ? <><ChevronUp size={12} /> Show Less</> : <><ChevronDown size={12} /> Show More</>}
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   FILTER BUTTON
═══════════════════════════════════════════ */
function FilterBtn({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      width: "100%", padding: "9px 13px", textAlign: "left",
      borderRadius: 9, border: "none",
      background: active ? "#0d0d0d" : "transparent",
      color: active ? "#fff" : "rgba(0,0,0,0.62)",
      fontFamily: "'Syne',sans-serif", fontSize: 13.5,
      fontWeight: active ? 700 : 500, cursor: "pointer",
      transition: "background .18s, color .18s",
    }}>{label}</button>
  );
}

/* ═══════════════════════════════════════════
   CAR CARD
═══════════════════════════════════════════ */
function CarCard({ car, index, visible, onSelect }: {
  car: CarEntry; index: number; visible: boolean;
  onSelect: (car: CarEntry) => void;
}) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "#fff", borderRadius: 18, overflow: "hidden",
        boxShadow: hov ? "0 18px 52px rgba(0,0,0,0.13)" : "0 2px 14px rgba(0,0,0,0.07)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? hov ? "translateY(-4px)" : "translateY(0)"
          : "translateY(24px)",
        transition: `
          opacity .6s cubic-bezier(.25,.46,.45,.94) ${index * 70}ms,
          transform .6s cubic-bezier(.25,.46,.45,.94) ${index * 70}ms,
          box-shadow .25s ease
        `,
        display: "flex", flexDirection: "column",
      }}
    >
      {/* Image */}
      <div style={{ height: 190, overflow: "hidden", position: "relative", background: "#f3f3f3", flexShrink: 0 }}>
        <img src={car.img} alt={car.name} style={{
          width: "100%", height: "100%", objectFit: "cover", display: "block",
          transform: hov ? "scale(1.06)" : "scale(1)",
          transition: "transform .65s cubic-bezier(.25,.46,.45,.94)",
        }} />
        <span style={{
          position: "absolute", top: 10, right: 10,
          background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)",
          color: "#fff", fontSize: 10, fontWeight: 700,
          letterSpacing: ".07em", textTransform: "uppercase",
          padding: "3px 9px", borderRadius: 20,
          fontFamily: "'Syne',sans-serif",
        }}>{car.type}</span>
      </div>

      {/* Body */}
      <div style={{ padding: "16px 16px 18px", display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{
          fontFamily: "'Syne',sans-serif", fontSize: 15.5, fontWeight: 800,
          color: "#0d0d0d", letterSpacing: "-.03em", margin: "0 0 4px", lineHeight: 1.2,
        }}>{car.name}</h3>

        <div style={{
          fontFamily: "'Syne',sans-serif", fontSize: 19, fontWeight: 800,
          color: "#0d0d0d", letterSpacing: "-.04em", margin: "0 0 11px",
        }}>{fmt(car.price)}</div>

        {/* Mini specs */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
          {[
            { icon: <Fuel size={11} strokeWidth={1.8} />, label: car.fuel },
            { icon: <Zap  size={11} strokeWidth={1.8} />, label: `${car.hp} HP` },
            { icon: <Car  size={11} strokeWidth={1.8} />, label: car.type },
          ].map(({ icon, label }) => (
            <span key={label} style={{
              display: "flex", alignItems: "center", gap: 4,
              fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.44)",
              fontFamily: "'Syne',sans-serif",
            }}>{icon}{label}</span>
          ))}
        </div>

        {/* ── THIS is the fix: onClick passes car to parent ── */}
        <button
          onClick={() => onSelect(car)}
          style={{
            marginTop: "auto", width: "100%", height: 41,
            background: hov ? "#1a1a1a" : "#0d0d0d", color: "#fff",
            border: "none", borderRadius: 10,
            fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700,
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 6,
            transition: "background .18s",
          }}
        >
          Check Details
          <ChevronRight size={13} strokeWidth={2.2} style={{
            transform: hov ? "translateX(2px)" : "translateX(0)",
            transition: "transform .2s",
          }} />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CAR DETAIL VIEW
═══════════════════════════════════════════ */
function CarDetailView({ car, onBack }: { car: CarEntry; onBack: () => void }) {
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVis(true), 50);
    return () => clearTimeout(t);
  }, []);

  const enter = (delay: string): React.CSSProperties => ({
    opacity: vis ? 1 : 0,
    transform: vis ? "translateY(0)" : "translateY(20px)",
    transition: `opacity .7s cubic-bezier(.25,.46,.45,.94) ${delay}, transform .7s cubic-bezier(.25,.46,.45,.94) ${delay}`,
  });

  const specs = [
    { icon: <Tag       size={13} strokeWidth={2} />, label: "Brand",        value: car.brand },
    { icon: <Car       size={13} strokeWidth={2} />, label: "Model",        value: car.model },
    { icon: <Fuel      size={13} strokeWidth={2} />, label: "Fuel Type",    value: car.fuel  },
    { icon: <Zap       size={13} strokeWidth={2} />, label: "Horsepower",   value: `${car.hp} HP` },
    { icon: <Calendar  size={13} strokeWidth={2} />, label: "Year",         value: String(car.year) },
    { icon: <Settings2 size={13} strokeWidth={2} />, label: "Transmission", value: car.transmission },
    { icon: <Car       size={13} strokeWidth={2} />, label: "Type",         value: car.type  },
    { icon: <Gauge     size={13} strokeWidth={2} />, label: "Kilometrage",  value: car.km    },
  ];

  return (
    <div>
      {/* Back */}
      <button
        onClick={onBack}
        style={{
          ...enter("0s"),
          display: "inline-flex", alignItems: "center", gap: 6,
          fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 600,
          color: "rgba(0,0,0,0.45)", background: "none", border: "none",
          cursor: "pointer", marginBottom: 22, padding: 0,
          transition: "color .2s ease, opacity .7s ease, transform .7s ease",
        }}
        onMouseEnter={e => (e.currentTarget.style.color = "#0d0d0d")}
        onMouseLeave={e => (e.currentTarget.style.color = "rgba(0,0,0,0.45)")}
      >
        <ArrowLeft size={14} strokeWidth={2.2} /> Back to Collection
      </button>

      {/* ── Top grid: image | info ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
        gap: "clamp(20px,4vw,48px)",
        alignItems: "start",
        marginBottom: 40,
      }}>
        {/* Slider */}
        <div style={enter(".06s")}>
          <ImageSlider images={car.images} />
        </div>

        {/* Info */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ ...enter(".1s"), display: "flex", alignItems: "center", gap: 5, marginBottom: 7 }}>
            <Clock size={11} strokeWidth={2} color="rgba(0,0,0,0.35)" />
            <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(0,0,0,0.35)", fontFamily: "'Syne',sans-serif" }}>
              Posted {car.postedDaysAgo} day{car.postedDaysAgo !== 1 ? "s" : ""} ago
            </span>
          </div>

          <h1 style={{
            ...enter(".14s"),
            fontSize: "clamp(1.7rem,4vw,2.8rem)", fontWeight: 800,
            color: "#0d0d0d", letterSpacing: "-.05em", lineHeight: 1, margin: "0 0 8px",
            fontFamily: "'Syne',sans-serif",
          }}>{car.name}</h1>

          <div style={{
            ...enter(".18s"),
            fontSize: "clamp(1.3rem,3vw,2rem)", fontWeight: 800,
            color: "#0d0d0d", letterSpacing: "-.04em", marginBottom: 16,
            fontFamily: "'Syne',sans-serif",
          }}>{fmt(car.price)}</div>

          <div style={{ height: 1, background: "rgba(0,0,0,0.08)", margin: "0 0 15px" }} />

          <p style={{
            ...enter(".21s"),
            fontSize: 10.5, fontWeight: 700, color: "rgba(0,0,0,0.35)",
            letterSpacing: ".07em", textTransform: "uppercase",
            margin: "0 0 9px", fontFamily: "'Syne',sans-serif",
          }}>Description</p>

          <div style={enter(".24s")}>
            <Description text={car.description} />
          </div>
        </div>
      </div>

      {/* ── Specs ── */}
      <div style={enter(".3s")}>
        <h2 style={{
          fontSize: "clamp(1.1rem,2.5vw,1.4rem)", fontWeight: 800,
          color: "#0d0d0d", letterSpacing: "-.03em",
          margin: "0 0 12px", fontFamily: "'Syne',sans-serif",
        }}>Specifications</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))",
          gap: 10,
        }}>
          {specs.map(s => <SpecCard key={s.label} icon={s.icon} label={s.label} value={s.value} />)}
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{
        ...enter(".38s"),
        background: "#0d0d0d", borderRadius: 18, marginTop: 40,
        padding: "clamp(22px,4vw,40px) clamp(18px,4vw,44px)",
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
        gap: 20, flexWrap: "wrap",
      }}>
        <div>
          <div style={{
            fontSize: "clamp(.95rem,2.5vw,1.3rem)", fontWeight: 800,
            color: "#fff", letterSpacing: "-.03em", marginBottom: 5,
            fontFamily: "'Syne',sans-serif",
          }}>Interested in the {car.name}?</div>
          <div style={{ fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.45)", fontFamily: "'Syne',sans-serif" }}>
            Contact us and our team will guide you through the purchase.
          </div>
        </div>
        <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
          <button style={{
            display: "flex", alignItems: "center", gap: 7,
            background: "#fff", color: "#0d0d0d", border: "none",
            borderRadius: 10, padding: "12px 22px",
            fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 800,
            cursor: "pointer", whiteSpace: "nowrap",
            transition: "background .18s, transform .18s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#efefef"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <MessageCircle size={13} strokeWidth={2.2} /> WhatsApp Us
          </button>
          <button style={{
            display: "flex", alignItems: "center", gap: 7,
            background: "rgba(255,255,255,0.1)", color: "#fff",
            border: "1.5px solid rgba(255,255,255,0.18)",
            borderRadius: 10, padding: "12px 22px",
            fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 800,
            cursor: "pointer", whiteSpace: "nowrap",
            transition: "background .18s, transform .18s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.18)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <Phone size={13} strokeWidth={2.2} /> Call Now
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   COLLECTION  (main export)
═══════════════════════════════════════════ */
export default function Collection() {
  const [carType,  setCarType]  = useState("All");
  const [priceIdx, setPriceIdx] = useState(0);
  const [selected, setSelected] = useState<CarEntry | null>(null);
  const [fadeIn,   setFadeIn]   = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const { ref, vis } = useInView(0.05);

  const range    = PRICE_RANGES[priceIdx];
  const filtered = CARS.filter(c =>
    (carType === "All" || c.type === carType) &&
    c.price >= range.min && c.price <= range.max
  );

  /* Cross-fade between grid ↔ detail */
  const switchView = (next: CarEntry | null) => {
    setFadeIn(false);
    setTimeout(() => {
      setSelected(next);
      setFadeIn(true);
      /* Scroll section top into view */
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap');

        /* Collection grid layout */
        .cl-layout {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 24px;
          align-items: start;
        }
        .cl-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        /* Responsive breakpoints */
        @media (max-width: 1080px) { .cl-grid { grid-template-columns: repeat(2,1fr); } }
        @media (max-width: 820px) {
          .cl-layout { grid-template-columns: 1fr; }
          .cl-sidebar { display: grid !important; grid-template-columns: 1fr 1fr; gap: 20px; }
        }
        @media (max-width: 560px) {
          .cl-grid    { grid-template-columns: 1fr; }
          .cl-sidebar { grid-template-columns: 1fr !important; }
        }

        .fl-label {
          font-family: 'Syne',sans-serif;
          font-size: 10px; font-weight: 700;
          letter-spacing: .08em; text-transform: uppercase;
          color: rgba(0,0,0,0.35); margin: 0 0 6px 2px;
        }

        ::-webkit-scrollbar { display: none; }
      `}</style>

      <section
        id="cars"
        ref={sectionRef}
        style={{
          background: "#ffffff",
          padding: "clamp(60px,10vw,100px) 0 clamp(60px,8vw,80px)",
          fontFamily: "'Syne',sans-serif",
          scrollMarginTop: 80,
        }}
      >
        <div style={{ maxWidth: 1220, margin: "0 auto", padding: "0 clamp(16px,5vw,40px)" }}>

          {/* Heading */}
          <div ref={ref} style={{
            textAlign: "center",
            marginBottom: "clamp(28px,5vw,50px)",
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(20px)",
            transition: "opacity .8s cubic-bezier(.25,.46,.45,.94), transform .8s cubic-bezier(.25,.46,.45,.94)",
          }}>
            <h2 style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: "clamp(2rem,5vw,3.4rem)",
              fontWeight: 800, color: "#0d0d0d",
              letterSpacing: "-.04em", lineHeight: 1, margin: 0,
            }}>
              {selected ? "Car Details" : "Our Collection"}
            </h2>
          </div>

          {/* Fade wrapper */}
          <div style={{
            opacity: fadeIn ? 1 : 0,
            transform: fadeIn ? "translateY(0)" : "translateY(10px)",
            transition: "opacity .26s ease, transform .26s ease",
          }}>

            {selected ? (
              /* ── DETAIL VIEW ── */
              <CarDetailView
                car={selected}
                onBack={() => switchView(null)}
              />
            ) : (
              /* ── GRID VIEW ── */
              <div className="cl-layout">

                {/* Sidebar */}
                <aside className="cl-sidebar" style={{
                  background: "#fff", borderRadius: 16,
                  padding: "20px 14px",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  position: "sticky", top: 100,
                  opacity: vis ? 1 : 0,
                  transform: vis ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity .75s ease .1s, transform .75s ease .1s",
                }}>
                  <div>
                    <p className="fl-label">Car Type</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                      {CAR_TYPES.map(t => (
                        <FilterBtn key={t} label={t} active={carType === t} onClick={() => setCarType(t)} />
                      ))}
                    </div>
                  </div>
                  <div style={{ marginTop: 20 }}>
                    <p className="fl-label">Price Range</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                      {PRICE_RANGES.map((r, i) => (
                        <FilterBtn key={r.label} label={r.label} active={priceIdx === i} onClick={() => setPriceIdx(i)} />
                      ))}
                    </div>
                  </div>
                </aside>

                {/* Cards grid */}
                <div>
                  {filtered.length === 0 ? (
                    <div style={{
                      textAlign: "center", padding: "80px 20px",
                      color: "rgba(0,0,0,0.3)", fontFamily: "'Syne',sans-serif",
                      fontSize: 14, fontWeight: 600,
                    }}>No cars match the selected filters.</div>
                  ) : (
                    <div className="cl-grid">
                      {filtered.map((car, i) => (
                        <CarCard
                          key={car.id}
                          car={car}
                          index={i}
                          visible={vis}
                          onSelect={(car) => switchView(car)}   /* ← wired correctly */
                        />
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>
      </section>
    </>
  );
}