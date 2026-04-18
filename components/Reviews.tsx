"use client";
import React, { useState } from "react";

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          style={{
            background: "none", border: "none", cursor: "pointer",
            padding: 0, fontSize: 28, lineHeight: 1,
            color: star <= (hovered || value) ? "#f5a623" : "#d1d5db",
            transition: "color .15s ease, transform .1s ease",
            transform: star <= (hovered || value) ? "scale(1.15)" : "scale(1)",
          }}
          aria-label={`${star} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ fontSize: 16, color: s <= rating ? "#f5a623" : "#d1d5db" }}>★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName]       = useState("");
  const [rating, setRating]   = useState(5);
  const [text, setText]       = useState("");
  const [submitted, setSubmitted] = useState(false);

  const MAX = 200;

  // ✅ Geist is globally available via --font-geist-sans from layout.tsx
  const font = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const newReview: Review = {
      id: Date.now(),
      name: name.trim(),
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric",
      }),
    };
    setReviews((prev) => [newReview, ...prev]);
    setName(""); setRating(5); setText("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "14px 16px",
    border: "1px solid #d1d5db",
    borderRadius: 10,
    fontSize: 15,
    fontFamily: font,
    color: "#111",
    background: "#fff",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color .2s ease, box-shadow .2s ease",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: 14,
    fontWeight: 600,
    color: "#1a1a2e",
    marginBottom: 8,
    fontFamily: font,
  };

  return (
    <section
      id="reviews"
      style={{ background: "#ffffff", padding: "80px 0 100px", fontFamily: font }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>

        {/* Title */}
        <h2 style={{
          textAlign: "center",
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          fontWeight: 800,
          color: "#0d0d1a",
          letterSpacing: "-0.04em",
          marginBottom: 48,
          fontFamily: font,
        }}>
          Customer Reviews
        </h2>

        {/* Two columns */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "start",
        }} className="reviews-grid">

          {/* ── Left: Form ── */}
          <div style={{ background: "#e8eaed", borderRadius: 16, padding: "32px 28px" }}>
            <h3 style={{
              fontSize: 20, fontWeight: 700, color: "#0d0d1a",
              letterSpacing: "-0.03em", marginBottom: 28, fontFamily: font,
            }}>
              Share Your Experience
            </h3>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Name */}
              <div>
                <label style={labelStyle}>Your Name</label>
                <input
                  type="text" placeholder="Enter your name"
                  value={name} onChange={(e) => setName(e.target.value)}
                  required style={inputStyle}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#111";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,0,0.06)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#d1d5db";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Rating */}
              <div>
                <label style={labelStyle}>Rating</label>
                <StarRating value={rating} onChange={setRating} />
              </div>

              {/* Textarea */}
              <div>
                <label style={labelStyle}>Your Review (max {MAX} characters)</label>
                <textarea
                  placeholder="Share your experience..."
                  value={text}
                  onChange={(e) => setText(e.target.value.slice(0, MAX))}
                  required rows={5}
                  style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = "#111";
                    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,0,0,0.06)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = "#d1d5db";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <p style={{
                  fontSize: 12, fontFamily: font, marginTop: 6, fontWeight: 500,
                  color: text.length >= MAX ? "#e53e3e" : "#9ca3af",
                }}>
                  {text.length}/{MAX} characters
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                style={{
                  width: "100%", padding: "16px",
                  background: submitted ? "#16a34a" : "#0d0d1a",
                  color: "#fff", border: "none", borderRadius: 10,
                  fontSize: 15, fontWeight: 700, fontFamily: font,
                  cursor: "pointer", letterSpacing: "-0.02em",
                  transition: "background .25s ease, transform .15s ease",
                }}
                onMouseEnter={(e) => { if (!submitted) e.currentTarget.style.background = "#1a1a2e"; }}
                onMouseLeave={(e) => { if (!submitted) e.currentTarget.style.background = "#0d0d1a"; }}
                onMouseDown={(e) => { e.currentTarget.style.transform = "scale(0.98)"; }}
                onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
              >
                {submitted ? "✓ Review Submitted!" : "Submit Review"}
              </button>
            </form>
          </div>

          {/* ── Right: Reviews List ── */}
          <div>
            {reviews.length === 0 ? (
              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "center", minHeight: 200,
              }}>
                <p style={{
                  fontSize: 16, color: "#6b7280", fontWeight: 500,
                  textAlign: "center", lineHeight: 1.6, fontFamily: font,
                }}>
                  No reviews yet. Be the first to share your experience!
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {reviews.map((r) => (
                  <div key={r.id} style={{
                    background: "#fff", borderRadius: 14,
                    padding: "20px 22px",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                    animation: "reviewIn .4s cubic-bezier(.22,1,.36,1)",
                    fontFamily: font,
                  }}>
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      alignItems: "flex-start", marginBottom: 8,
                    }}>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: 15, color: "#0d0d1a", margin: 0, fontFamily: font }}>{r.name}</p>
                        <p style={{ fontSize: 12, color: "#9ca3af", margin: "3px 0 0", fontWeight: 500, fontFamily: font }}>{r.date}</p>
                      </div>
                      <StarDisplay rating={r.rating} />
                    </div>
                    <p style={{
                      fontSize: 14, color: "#374151", lineHeight: 1.65,
                      margin: "10px 0 0", fontFamily: font,
                    }}>
                      {r.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes reviewIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          .reviews-grid { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder { color: #9ca3af; }
      `}</style>
    </section>
  );
}