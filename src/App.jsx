import { useState, useEffect, useRef } from "react";

// ─── DATA ──────────────────────────────────────────────────────────────────────

const heroImages = [
  "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=1400&q=80",
  "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=1400&q=80",
  "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1400&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80",
  "https://images.unsplash.com/photo-1576155096178-0a3c8e9cefac?w=1400&q=80",
];

const products = [
  {
    id: 1,
    slug: "personalized-newspaper",
    title: "Personalized Newspaper",
    subtitle: "Tell their story like front-page news",
    price: "₹499",
    emoji: "",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80",
      "https://images.unsplash.com/photo-1491975474562-1f4e30bc9468?w=800&q=80",
    ],
    description: "Turn any memory into a vintage newspaper front page. Perfect for birthdays, anniversaries, or milestones. We design a full newspaper layout with their photos, your personal message, and a custom headline that tells their unique story.",
    sizes: ["A4", "A3", "Tabloid Size"],
    borders: ["Classic Black", "Vintage Brown", "White Clean"],
    materials: ["Matte Paper", "Glossy Paper", "Canvas Print"],
    photoCount: "2–8 photos",
    category: "print",
  },
  {
    id: 2,
    slug: "floral-calendar-cards",
    title: "Illustrated Floral Calendar Cards",
    subtitle: "Bloom through every month together",
    price: "₹599",
    emoji: "",
    image: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=800&q=80",
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=80",
      "https://images.unsplash.com/photo-1490750967868-88df5691cc36?w=800&q=80",
    ],
    description: "A set of 12 illustrated floral calendar cards, one for each month. Each card features hand-drawn botanical artwork with your special dates marked. A gift that keeps giving all year long.",
    sizes: ["Postcard 4×6", "Large 5×7", "Square 5×5"],
    borders: ["Floral Wreath", "Minimal Line", "Gold Foil Edge"],
    materials: ["Thick Cardstock", "Linen Finish", "Recycled Paper"],
    photoCount: "1 photo per card",
    category: "cards",
  },
  {
    id: 3,
    slug: "vertical-frame",
    title: "Vertical Frame",
    subtitle: "A moment frozen in time, beautifully",
    price: "₹699",
    emoji: "",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
      "https://images.unsplash.com/photo-1549289524-06cf8837ace5?w=800&q=80",
    ],
    description: "A premium vertical photo frame with custom text, dates, and decorative elements. Choose from wooden, metal, or acrylic finishes. Each frame is individually crafted and makes a stunning wall display.",
    sizes: ["5×7 inch", "8×10 inch", "10×14 inch", "12×18 inch"],
    borders: ["Wooden Natural", "Matte Black", "Rose Gold Metal", "Acrylic Clear"],
    materials: ["Tempered Glass", "Acrylic Sheet", "UV Print"],
    photoCount: "1–3 photos",
    category: "frame",
  },
  {
    id: 4,
    slug: "photo-booth-strip",
    title: "Photo Booth Strip & Bow",
    subtitle: "Your favorite reel, wrapped in love",
    price: "₹449",
    emoji: "",
    image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80",
      "https://images.unsplash.com/photo-1527264935190-1401c51b5bbc?w=800&q=80",
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    ],
    description: "A film-strip style collage of your best memories, printed on premium paper and tied with a satin bow. Comes in a clear sleeve. Perfect as a heartfelt gift or a cute room décor piece.",
    sizes: ["2×6 Strip", "2×8 Strip", "3×8 Wide Strip"],
    borders: ["Film Grain Dark", "White Clean", "Pastel Pink"],
    materials: ["Glossy Photo Paper", "Matte Finish", "Linen Texture"],
    photoCount: "3–6 photos",
    category: "print",
  },
  {
    id: 5,
    slug: "personalized-photo-frame",
    title: "Personalized Photo Frame",
    subtitle: "Custom text, dates & your cherished photo",
    price: "₹799",
    emoji: "",
    image: "https://images.unsplash.com/photo-1509909756405-be0199881695?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1509909756405-be0199881695?w=800&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&q=80",
      "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=800&q=80",
    ],
    description: "Our signature photo frame with full personalization — add names, special dates, a short message, and choose from dozens of design layouts. Available in multiple sizes and frame styles.",
    sizes: ["4×6 inch", "5×7 inch", "8×10 inch", "A4 Size"],
    borders: ["Wooden Rustic", "Black Minimal", "White Elegant", "Floral Printed"],
    materials: ["Glass Front", "Acrylic Sheet", "Canvas Mount"],
    photoCount: "1–4 photos",
    category: "frame",
  },
  {
    id: 6,
    slug: "customized-gift-hamper",
    title: "Customized Gift Hamper",
    subtitle: "Every layer a surprise, every piece a memory",
    price: "₹1,299",
    emoji: "",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
      "https://images.unsplash.com/photo-1575489783928-35e06f41a8cf?w=800&q=80",
    ],
    description: "A curated hamper combining multiple personalized items — a photo frame, printed cards, custom badges, chocolates, and handwritten notes. Wrapped in premium ribbon and a luxury box. Perfect for birthdays and anniversaries.",
    sizes: ["Small (3 items)", "Medium (5 items)", "Large (8 items)"],
    borders: ["Kraft Box", "Pink Luxury Box", "White Gift Box"],
    materials: ["Ribbon Wrapped", "Tissue Paper Lined", "Satin Interior"],
    photoCount: "4–12 photos",
    category: "hamper",
  },
  {
    id: 7,
    slug: "personalized-scrapbook",
    title: "Personalized Scrapbook Style",
    subtitle: "Pages that tell your beautiful story",
    price: "₹999",
    emoji: "",
    image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800&q=80",
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=800&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&q=80",
    ],
    description: "A professionally designed scrapbook-style photo book with decorative elements, stickers, journaling spaces, and your photos printed in artistic layouts. Each page is uniquely designed — no two books are the same.",
    sizes: ["A5 (12 pages)", "A4 (20 pages)", "Square 8×8 (16 pages)"],
    borders: ["Floral Softcover", "Linen Hardcover", "Custom Printed Cover"],
    materials: ["Gloss Pages", "Matte Pages", "Recycled Textured"],
    photoCount: "10–40 photos",
    category: "book",
  },
  {
    id: 8,
    slug: "customized-bouquet",
    title: "Customized Bouquet with Photos",
    subtitle: "Flowers that never fade, memories that last",
    price: "₹849",
    emoji: "",
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=80",
      "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=800&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
    ],
    description: "A stunning bouquet of satin ribbon flowers with your photos printed on attached cards or embedded in the stems. Combined with premium faux flowers, this is a keepsake bouquet that lasts forever.",
    sizes: ["Mini (5 stems)", "Classic (10 stems)", "Grand (18 stems)"],
    borders: ["Satin Ribbon", "Lace Wrap", "Kraft Paper"],
    materials: ["Satin Flowers", "Premium Foam Roses", "Mixed Blooms"],
    photoCount: "3–15 photos",
    category: "bouquet",
  },
];

// ─── COLOR PALETTE ──────────────────────────────────────────────────────────────
const COLORS = {
  primary: "#8E6BAE",
  primaryDark: "#71479A",
  primaryDeep: "#4F3485",
  accent: "#AF82BA",
  mid: "#996CAE",
  dark: "#702663",
  muted: "#7F67AC",
  soft: "#6D68AF",
};

// ─── ANIMATIONS ────────────────────────────────────────────────────────────────
const fadeInUp = `
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(32px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes pulse-ring {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(174,130,186,0.5); }
  70% { transform: scale(1); box-shadow: 0 0 0 14px rgba(174,130,186,0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(174,130,186,0); }
}
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes scaleIn {
  from { opacity: 0; transform: scale(0.92); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes bgPan {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
`;

// ─── STYLES ────────────────────────────────────────────────────────────────────
const globalStyle = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Georgia', 'Times New Roman', serif; background: #0e0814; color: #f0eaf5; scroll-behavior: smooth; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #1a0d22; }
  ::-webkit-scrollbar-thumb { background: #8E6BAE; border-radius: 3px; }
  img { display: block; }
  a { text-decoration: none; color: inherit; }
  button { cursor: pointer; font-family: inherit; }
  
  .font-display { font-family: 'Palatino Linotype', 'Book Antiqua', Palatino, serif; }
  .font-body { font-family: 'Georgia', serif; }
  
  .nav-transparent { background: transparent !important; backdrop-filter: none !important; border-bottom: 1px solid transparent !important; }
  .nav-scrolled { background: rgba(14,8,20,0.92) !important; backdrop-filter: blur(20px) !important; border-bottom: 1px solid rgba(174,130,186,0.2) !important; }
  
  .hero-btn {
    padding: 14px 32px;
    border-radius: 50px;
    font-size: 15px;
    font-weight: 500;
    letter-spacing: 0.08em;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }
  .hero-btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .hero-btn:hover::before { opacity: 1; }
  .hero-btn-primary {
    background: linear-gradient(135deg, #AF82BA, #8E6BAE);
    color: white;
    border: none;
    box-shadow: 0 4px 20px rgba(142,107,174,0.5);
  }
  .hero-btn-primary:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(142,107,174,0.7); }
  .hero-btn-secondary {
    background: transparent;
    color: white;
    border: 1.5px solid rgba(255,255,255,0.6);
  }
  .hero-btn-secondary:hover { background: rgba(255,255,255,0.12); transform: translateY(-3px); border-color: white; }
  
  .product-card {
    background: rgba(255,255,255,0.04);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(174,130,186,0.18);
    border-radius: 20px;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    cursor: pointer;
  }
  .product-card:hover {
    transform: translateY(-10px) scale(1.01);
    background: rgba(255,255,255,0.08);
    border-color: rgba(174,130,186,0.5);
    box-shadow: 0 24px 60px rgba(113,71,154,0.35), 0 0 0 1px rgba(174,130,186,0.25);
  }
  .product-card .card-img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    transition: transform 0.6s ease;
  }
  .product-card:hover .card-img { transform: scale(1.06); }
  
  .stagger-1 { animation: fadeInUp 0.7s ease both 0.1s; }
  .stagger-2 { animation: fadeInUp 0.7s ease both 0.2s; }
  .stagger-3 { animation: fadeInUp 0.7s ease both 0.3s; }
  .stagger-4 { animation: fadeInUp 0.7s ease both 0.4s; }
  .stagger-5 { animation: fadeInUp 0.7s ease both 0.5s; }
  .stagger-6 { animation: fadeInUp 0.7s ease both 0.6s; }
  .stagger-7 { animation: fadeInUp 0.7s ease both 0.7s; }
  .stagger-8 { animation: fadeInUp 0.7s ease both 0.8s; }
  
  .section-reveal { animation: fadeInUp 0.8s ease both; }
  
  .whatsapp-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #25D366;
    color: white;
    padding: 16px 32px;
    border-radius: 50px;
    font-size: 16px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    text-decoration: none;
    animation: pulse-ring 2.5s infinite;
  }
  .whatsapp-btn:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(37,211,102,0.5); }
  
  .option-chip {
    padding: 8px 18px;
    border-radius: 50px;
    border: 1.5px solid rgba(174,130,186,0.35);
    background: rgba(174,130,186,0.06);
    color: #d4b8e0;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
  }
  .option-chip:hover, .option-chip.active {
    background: linear-gradient(135deg, #AF82BA, #8E6BAE);
    border-color: #AF82BA;
    color: white;
    box-shadow: 0 4px 16px rgba(142,107,174,0.4);
  }
  
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(47, 2, 36, 0.8);
    backdrop-filter: blur(8px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: scaleIn 0.25s ease;
  }
  
  .modal-card {
    background: linear-gradient(145deg, #693fa8, #532a87);
    border: 1px solid rgba(114, 39, 134, 0.3);
    border-radius: 24px;
    padding: 36px;
    max-width: 520px;
    width: 100%;
    position: relative;
    max-height: 90vh;
    overflow-y: auto;
    animation: scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  
  .hamburger-line {
    width: 24px;
    height: 2px;
    background: white;
    border-radius: 2px;
    transition: all 0.3s;
  }
  
  @media (max-width: 768px) {
    .product-card .card-img { height: 160px; }
    .modal-card { padding: 24px; }
  }
`;

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
function Navbar({ currentPage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "Collections", "Customized Gifts", "About", "Contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "16px 40px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(75, 48, 103, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(174, 130, 186, 0.86)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <div
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
        onClick={() => { setPage("home"); setMenuOpen(false); }}
      >
        <div style={{
          width: 36, height: 36,
          background: "linear-gradient(135deg, #AF82BA, #71479A)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16,
        }}>✦</div>
        <span style={{
          fontFamily: "'Palatino Linotype', serif",
          fontSize: 20,
          fontWeight: 600,
          background: "linear-gradient(135deg, #AF82BA, #d4a8e0)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "0.04em",
        }}>Cozique Giftz</span>
      </div>

      {/* Desktop Nav */}
      <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
        {links.map((l) => (
          <span
            key={l}
            onClick={() => setPage(l === "Home" ? "home" : l === "Collections" ? "collections" : "home")}
            style={{
              fontSize: 14,
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.8)",
              cursor: "pointer",
              transition: "color 0.2s",
              paddingBottom: 2,
              borderBottom: "1px solid transparent",
              display: window.innerWidth < 900 ? "none" : "block",
            }}
            onMouseEnter={e => { e.target.style.color = "#AF82BA"; e.target.style.borderBottomColor = "#AF82BA"; }}
            onMouseLeave={e => { e.target.style.color = "rgba(255,255,255,0.8)"; e.target.style.borderBottomColor = "transparent"; }}
          >{l}</span>
        ))}
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: "none", border: "none", display: "flex", flexDirection: "column", gap: 5, padding: 4 }}
      >
        <div className="hamburger-line" style={{ transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
        <div className="hamburger-line" style={{ opacity: menuOpen ? 0 : 1 }} />
        <div className="hamburger-line" style={{ transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: 70,
          left: 0,
          right: 0,
          background: "rgba(14,8,20,0.97)",
          backdropFilter: "blur(20px)",
          padding: "24px 40px 32px",
          borderBottom: "1px solid rgba(174,130,186,0.2)",
          animation: "fadeInUp 0.25s ease",
        }}>
          {links.map((l, i) => (
            <div
              key={l}
              onClick={() => { setPage(l === "Home" ? "home" : "home"); setMenuOpen(false); }}
              style={{
                padding: "14px 0",
                fontSize: 18,
                color: "rgba(255,255,255,0.85)",
                borderBottom: "1px solid rgba(174,130,186,0.1)",
                cursor: "pointer",
                animation: `slideInLeft 0.3s ease ${i * 0.06}s both`,
                fontFamily: "'Palatino Linotype', serif",
              }}
            >{l}</div>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO SECTION ──────────────────────────────────────────────────────────────
function Hero({ setPage }) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % heroImages.length);
        setTransitioning(false);
      }, 600);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {/* BG Images */}
      {heroImages.map((src, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transition: "opacity 1s ease",
            opacity: i === current ? 1 : 0,
          }}
        />
      ))}

      {/* Overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg, rgba(79,52,133,0.75) 0%, rgba(14,8,20,0.85) 100%)",
      }} />

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 2,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 24px",
        animation: "float 6s ease-in-out infinite",
      }}>
        <div style={{
          display: "inline-block",
          padding: "6px 20px",
          border: "1px solid rgba(174,130,186,0.5)",
          borderRadius: 50,
          fontSize: 12,
          letterSpacing: "0.2em",
          color: "#d4a8e0",
          marginBottom: 24,
          background: "rgba(174,130,186,0.1)",
          backdropFilter: "blur(8px)",
          animation: "fadeInUp 0.8s ease 0.2s both",
        }}>
          ✦ HANDCRAFTED WITH LOVE ✦
        </div>

        <h1 style={{
          fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
          fontSize: "clamp(42px, 8vw, 96px)",
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: 20,
          animation: "fadeInUp 0.8s ease 0.35s both",
          background: "linear-gradient(135deg, #ffffff 30%, #d4a8e0 70%, #AF82BA)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.02em",
        }}>
          Cozique Giftz
        </h1>

        <p style={{
          fontSize: "clamp(16px, 2.5vw, 22px)",
          color: "rgba(255,255,255,0.75)",
          marginBottom: 16,
          fontStyle: "italic",
          animation: "fadeInUp 0.8s ease 0.5s both",
          letterSpacing: "0.04em",
        }}>
          Crafting Memories Into Gifts
        </p>

        <p style={{
          fontSize: 14,
          color: "rgba(255,255,255,0.5)",
          maxWidth: 420,
          lineHeight: 1.7,
          marginBottom: 40,
          animation: "fadeInUp 0.8s ease 0.65s both",
        }}>
          Every gift tells your story — personalized, handcrafted, and delivered with love.
        </p>

        <div style={{
          display: "flex",
          gap: 16,
          flexWrap: "wrap",
          justifyContent: "center",
          animation: "fadeInUp 0.8s ease 0.8s both",
        }}>
          <button className="hero-btn hero-btn-primary" onClick={() => setPage("collections")}>
            Explore Gifts ✦
          </button>
          <button className="hero-btn hero-btn-secondary" onClick={() => setPage("collections")}>
            Customized Orders →
          </button>
        </div>

        {/* Slide Dots */}
        <div style={{ display: "flex", gap: 8, marginTop: 48, animation: "fadeInUp 0.8s ease 1s both" }}>
          {heroImages.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 28 : 8,
                height: 8,
                borderRadius: 4,
                background: i === current ? "#AF82BA" : "rgba(255,255,255,0.3)",
                transition: "all 0.4s ease",
                cursor: "pointer",
              }}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        color: "rgba(255,255,255,0.4)",
        fontSize: 11,
        letterSpacing: "0.2em",
        animation: "float 3s ease-in-out infinite",
        zIndex: 2,
      }}>
        <span>SCROLL</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(174,130,186,0.6), transparent)" }} />
      </div>
    </section>
  );
}

// ─── PRODUCT CARD ──────────────────────────────────────────────────────────────
function ProductCard({ product, index, onClick }) {
  return (
    <div
      className={`product-card stagger-${Math.min(index + 1, 8)}`}
      onClick={() => onClick(product)}
    >
      <div style={{ overflow: "hidden", position: "relative" }}>
        <img src={product.image} alt={product.title} className="card-img" loading="lazy" />
        <div style={{
          position: "absolute",
          top: 12,
          right: 12,
          background: "rgba(14,8,20,0.7)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(174,130,186,0.3)",
          borderRadius: 50,
          padding: "4px 12px",
          fontSize: 12,
          color: "#d4a8e0",
          letterSpacing: "0.05em",
        }}>
          Starts from {product.price}
        </div>
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(14,8,20,0.6) 0%, transparent 60%)",
        }} />
      </div>
      <div style={{ padding: "18px 20px 22px" }}>
        <div style={{ fontSize: 24, marginBottom: 8 }}>{product.emoji}</div>
        <h3 style={{
          fontSize: 16,
          fontFamily: "'Palatino Linotype', serif",
          fontWeight: 600,
          color: "#f0eaf5",
          marginBottom: 6,
          lineHeight: 1.3,
        }}>{product.title}</h3>
        <p style={{
          fontSize: 13,
          color: "rgba(255,255,255,0.5)",
          lineHeight: 1.5,
          marginBottom: 14,
        }}>{product.subtitle}</p>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span style={{
            fontSize: 13,
            color: "#AF82BA",
            fontWeight: 500,
          }}>View Details →</span>
          <div style={{
            width: 32, height: 32,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #AF82BA, #71479A)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            color: "white",
          }}>+</div>
        </div>
      </div>
    </div>
  );
}

// ─── PRODUCT MODAL ─────────────────────────────────────────────────────────────
function ProductModal({ product, onClose }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedBorder, setSelectedBorder] = useState(product.borders[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(product.materials[0]);
  const [photoCount, setPhotoCount] = useState("1");
  const [notes, setNotes] = useState("");
  const [imgIdx, setImgIdx] = useState(0);

  const buildWhatsAppMessage = () => {
    const msg = `Hi, I want to order:\n\nProduct: ${product.title}\nSize: ${selectedSize}\nBorder: ${selectedBorder}\nMaterial: ${selectedMaterial}\nPhotos: ${photoCount}\nCustom Notes: ${notes || "None"}\n\nPlease guide me for photo upload.`;
    const encoded = encodeURIComponent(msg);
    const waNumber = "918248396659"; // Replace with real number
    window.open(`https://wa.me/${waNumber}?text=${encoded}`, "_blank");
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card">
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "rgba(174,130,186,0.15)",
            border: "1px solid rgba(174,130,186,0.3)",
            color: "#d4a8e0",
            fontSize: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >✕</button>

        {/* Image Gallery */}
        <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 20, position: "relative" }}>
          <img
            src={product.gallery[imgIdx]}
            alt={product.title}
            style={{ width: "100%", height: 220, objectFit: "cover", transition: "opacity 0.3s" }}
            loading="lazy"
          />
          <div style={{
            position: "absolute",
            bottom: 10,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 6,
          }}>
            {product.gallery.map((_, i) => (
              <div
                key={i}
                onClick={() => setImgIdx(i)}
                style={{
                  width: i === imgIdx ? 20 : 7,
                  height: 7,
                  borderRadius: 4,
                  background: i === imgIdx ? "#AF82BA" : "rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </div>
        </div>

        {/* Title */}
        <div style={{ marginBottom: 4 }}>
          <span style={{
            fontSize: 11,
            letterSpacing: "0.15em",
            color: "#AF82BA",
            textTransform: "uppercase",
          }}>Starts from {product.price}</span>
        </div>
        <h2 style={{
          fontFamily: "'Palatino Linotype', serif",
          fontSize: 22,
          fontWeight: 700,
          color: "#f0eaf5",
          marginBottom: 10,
        }}>{product.emoji} {product.title}</h2>
        <p style={{
          fontSize: 14,
          color: "rgba(255,255,255,0.6)",
          lineHeight: 1.6,
          marginBottom: 24,
        }}>{product.description}</p>

        {/* Size */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, color: "#AF82BA", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 500 }}>SIZE</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {product.sizes.map(s => (
              <button
                key={s}
                className={`option-chip ${selectedSize === s ? "active" : ""}`}
                onClick={() => setSelectedSize(s)}
              >{s}</button>
            ))}
          </div>
        </div>

        {/* Border */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, color: "#AF82BA", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 500 }}>FRAME / BORDER STYLE</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {product.borders.map(b => (
              <button
                key={b}
                className={`option-chip ${selectedBorder === b ? "active" : ""}`}
                onClick={() => setSelectedBorder(b)}
              >{b}</button>
            ))}
          </div>
        </div>

        {/* Material */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, color: "#AF82BA", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 500 }}>MATERIAL</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {product.materials.map(m => (
              <button
                key={m}
                className={`option-chip ${selectedMaterial === m ? "active" : ""}`}
                onClick={() => setSelectedMaterial(m)}
              >{m}</button>
            ))}
          </div>
        </div>

        {/* Photo Count */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 12, color: "#AF82BA", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 500 }}>NUMBER OF PHOTOS <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>({product.photoCount})</span></div>
          <input
            type="number"
            min="1"
            max="40"
            value={photoCount}
            onChange={e => setPhotoCount(e.target.value)}
            style={{
              padding: "10px 16px",
              borderRadius: 12,
              border: "1.5px solid rgba(174,130,186,0.3)",
              background: "rgba(174,130,186,0.06)",
              color: "#f0eaf5",
              fontSize: 15,
              width: 100,
              outline: "none",
            }}
          />
        </div>

        {/* Notes */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 12, color: "#AF82BA", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 500 }}>CUSTOMIZATION NOTES</div>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Names, dates, special message, song name, color preferences..."
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: 14,
              border: "1.5px solid rgba(174,130,186,0.3)",
              background: "rgba(174,130,186,0.06)",
              color: "#f0eaf5",
              fontSize: 14,
              lineHeight: 1.6,
              resize: "vertical",
              minHeight: 90,
              outline: "none",
              fontFamily: "Georgia, serif",
            }}
          />
        </div>

        {/* WhatsApp Button */}
        <button className="whatsapp-btn" onClick={buildWhatsAppMessage} style={{ width: "100%", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Order on WhatsApp
        </button>

        <p style={{
          textAlign: "center",
          fontSize: 12,
          color: "rgba(255,255,255,0.35)",
          marginTop: 14,
          lineHeight: 1.5,
        }}>
          Tap the button to open WhatsApp with your order details pre-filled ✦
        </p>
      </div>
    </div>
  );
}

// ─── COLLECTIONS PAGE ──────────────────────────────────────────────────────────
function CollectionsPage() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div style={{ minHeight: "100vh", paddingTop: 100, paddingBottom: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 60, animation: "fadeInUp 0.7s ease" }}>
          <div style={{
            display: "inline-block",
            padding: "5px 18px",
            border: "1px solid rgba(174,130,186,0.4)",
            borderRadius: 50,
            fontSize: 11,
            letterSpacing: "0.2em",
            color: "#AF82BA",
            marginBottom: 20,
            background: "rgba(174,130,186,0.08)",
          }}>✦ OUR COLLECTIONS ✦</div>
          <h1 style={{
            fontFamily: "'Palatino Linotype', serif",
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 700,
            background: "linear-gradient(135deg, #ffffff, #d4a8e0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 16,
          }}>Handcrafted Gifts</h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, maxWidth: 500, margin: "0 auto", lineHeight: 1.6 }}>
            Tap any gift to explore options and order instantly via WhatsApp
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 24,
        }}>
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onClick={setSelectedProduct} />
          ))}
        </div>
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
}

// ─── HOME PAGE ─────────────────────────────────────────────────────────────────
function HomePage({ setPage }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Hero setPage={setPage} />

      {/* Products Section */}
      <section style={{
        padding: "100px 24px",
        background: "linear-gradient(180deg, #0e0814 0%, #130a1e 50%, #0e0814 100%)",
        position: "relative",
      }}>
        {/* Decorative orbs */}
        <div style={{
          position: "absolute",
          top: "10%",
          left: "-5%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(142,107,174,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          bottom: "10%",
          right: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(113,71,154,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }} className="section-reveal">
            <div style={{
              display: "inline-block",
              padding: "5px 18px",
              border: "1px solid rgba(174,130,186,0.4)",
              borderRadius: 50,
              fontSize: 11,
              letterSpacing: "0.2em",
              color: "#AF82BA",
              marginBottom: 20,
              background: "rgba(174,130,186,0.08)",
            }}>✦ MADE WITH LOVE ✦</div>
            <h2 style={{
              fontFamily: "'Palatino Linotype', serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 700,
              background: "linear-gradient(135deg, #ffffff, #d4a8e0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: 16,
            }}>Our Gift Collections</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, maxWidth: 460, margin: "0 auto", lineHeight: 1.7 }}>
              Each piece is handcrafted and personalized. Tap a card to explore and order directly.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 24,
          }}>
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onClick={setSelectedProduct} />
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <button
              className="hero-btn hero-btn-primary"
              onClick={() => setPage("collections")}
              style={{ fontSize: 15, padding: "15px 40px" }}
            >
              View All Collections ✦
            </button>
          </div>
        </div>

        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </section>

      {/* About Strip */}
      <section style={{
        padding: "80px 24px",
        background: "linear-gradient(135deg, #1a0d2e, #0e0814)",
        borderTop: "1px solid rgba(174,130,186,0.15)",
        borderBottom: "1px solid rgba(174,130,186,0.15)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ fontSize: 40, marginBottom: 20 }}></div>
          <h2 style={{
            fontFamily: "'Palatino Linotype', serif",
            fontSize: "clamp(22px, 3.5vw, 38px)",
            color: "#f0eaf5",
            marginBottom: 16,
            fontWeight: 600,
          }}>Why Choose Cozique Giftz?</h2>
          <p style={{
            color: "rgba(255,255,255,0.55)",
            fontSize: 15,
            lineHeight: 1.8,
            marginBottom: 40,
          }}>
            We believe every relationship deserves a gift as unique as it is. From personalized newspapers to floral bouquets — each piece is designed with emotion and crafted with precision.
          </p>
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "clamp(24px, 5vw, 60px)",
            flexWrap: "wrap",
          }}>
            {[
              { icon: "", label: "100% Handcrafted" },
              { icon: "", label: "Fast Delivery" },
              { icon: "", label: "Personal Touch" },
              { icon: "", label: "Custom Photos" },
            ].map(item => (
              <div key={item.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, marginBottom: 8, color: "#AF82BA" }}>{item.icon}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", letterSpacing: "0.05em" }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: "60px 40px 32px",
        background: "#08040f",
        borderTop: "1px solid rgba(174,130,186,0.1)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 40,
            marginBottom: 48,
          }}>
            {/* Brand */}
            <div>
              <div style={{
                fontFamily: "'Palatino Linotype', serif",
                fontSize: 22,
                fontWeight: 700,
                background: "linear-gradient(135deg, #AF82BA, #d4a8e0)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: 12,
              }}>✦ Cozique Giftz</div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.7 }}>
                Turning your memories into timeless keepsakes. Order today via WhatsApp.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#AF82BA", marginBottom: 16 }}>QUICK LINKS</div>
              {["Home", "Collections", "Customized Gifts", "About Us", "Contact"].map(l => (
                <div key={l} style={{
                  fontSize: 14,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 10,
                  cursor: "pointer",
                  transition: "color 0.2s",
                }}
                  onMouseEnter={e => e.target.style.color = "#AF82BA"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.5)"}
                >{l}</div>
              ))}
            </div>

            {/* Social */}
            <div>
              <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#AF82BA", marginBottom: 16 }}>CONNECT</div>
              <a
                href="https://instagram.com/cozique_giftzz.__"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 14,
                  fontSize: 14,
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "#AF82BA"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
              >
                📸 @cozique_giftzz.__
              </a>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "rgba(255,255,255,0.5)",
                  fontSize: 14,
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => e.currentTarget.style.color = "#25D366"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>

          <div style={{
            borderTop: "1px solid rgba(174,130,186,0.1)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
              © 2025 Cozique Giftz. All rights reserved.
            </span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
              Made with 💜 for every special moment
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

// ─── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <>
      <style>{fadeInUp + globalStyle}</style>
      <Navbar currentPage={page} setPage={setPage} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "collections" && <CollectionsPage />}
    </>
  );
}
