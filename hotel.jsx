import React, { useState, useEffect, useRef } from "react";
import {
  Wifi, Coffee, Car, Waves, Umbrella, UtensilsCrossed, Wine, Wind, Shirt,
  Users, Baby, Trophy, PartyPopper, Anchor, Trees, Clock, MapPin, Phone,
  Mail, Calendar, ChevronLeft, ChevronRight, X, Menu, Search, Star,
  CheckCircle2, ThumbsUp, Facebook, Instagram, Twitter, Send, Plus, Minus,
  Quote, ExternalLink,
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/* DATA                                                                    */
/* ---------------------------------------------------------------------- */

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "gallery", label: "Gallery" },
  { id: "overview", label: "Overview" },
  { id: "amenities", label: "Amenities" },
  { id: "rooms", label: "Rooms" },
  { id: "prices", label: "Prices" },
  { id: "reviews", label: "Reviews" },
  { id: "map", label: "Location" },
  { id: "nearby", label: "Nearby" },
  { id: "contact", label: "Contact" },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80", cat: "Exterior", alt: "Hotel exterior" },
  { src: "https://images.unsplash.com/photo-1519449556851-5720b33024e7?auto=format&fit=crop&w=1200&q=80", cat: "Beach", alt: "Private beach" },
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80", cat: "Pool", alt: "Swimming pool" },
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80", cat: "Rooms", alt: "Guest room" },
  { src: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80", cat: "Restaurant", alt: "Restaurant" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80", cat: "Buffet", alt: "Buffet spread" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80", cat: "Bar", alt: "Hotel bar" },
  { src: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1200&q=80", cat: "Gardens", alt: "Gardens" },
  { src: "https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?auto=format&fit=crop&w=1200&q=80", cat: "Tennis", alt: "Tennis court" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80", cat: "Entertainment", alt: "Evening entertainment" },
  { src: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=80", cat: "Kids Club", alt: "Kids club" },
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80", cat: "Pool", alt: "Pool aerial" },
];

const AMENITIES = [
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Coffee, label: "Free Breakfast" },
  { icon: Car, label: "Free Parking" },
  { icon: Waves, label: "Outdoor Pool" },
  { icon: Umbrella, label: "Private Beach" },
  { icon: UtensilsCrossed, label: "Restaurant" },
  { icon: Wine, label: "Bar" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Shirt, label: "Laundry Service" },
  { icon: Users, label: "Family Rooms" },
  { icon: Baby, label: "Kids Club" },
  { icon: Trophy, label: "Tennis Court" },
  { icon: PartyPopper, label: "Entertainment" },
  { icon: Anchor, label: "Water Sports" },
  { icon: Trees, label: "Garden" },
  { icon: Clock, label: "24-Hour Reception" },
];

const ROOMS = [
  {
    name: "Standard Double Room",
    view: "Garden View",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
    price: 145,
    capacity: 2,
    amenities: ["Air Conditioning", "TV", "Private Bathroom", "Free Wi-Fi"],
  },
  {
    name: "Standard Double Room",
    view: "Sea View",
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=80",
    price: 175,
    capacity: 2,
    amenities: ["Air Conditioning", "TV", "Balcony", "Free Wi-Fi"],
  },
  {
    name: "Family Room",
    view: "Garden View",
    img: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=900&q=80",
    price: 210,
    capacity: 4,
    amenities: ["Air Conditioning", "TV", "Balcony", "Free Wi-Fi", "Family Friendly"],
  },
  {
    name: "Triple Room",
    view: "Sea View",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    price: 195,
    capacity: 3,
    amenities: ["Air Conditioning", "TV", "Private Bathroom", "Free Wi-Fi"],
  },
  {
    name: "Quadruple Room",
    view: "Garden View",
    img: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80",
    price: 235,
    capacity: 4,
    amenities: ["Air Conditioning", "TV", "Balcony", "Free Wi-Fi", "Family Friendly"],
  },
];

const OFFERS = [
  { site: "Booking.com", price: 11154, tags: ["Free breakfast", "Free Wi-Fi"], initial: "B", color: "#003580" },
  { site: "Expedia.com", price: 11343, tags: ["Free cancellation until Sep 19", "Free breakfast", "Free parking"], initial: "E", color: "#00355F" },
  { site: "Hotels.com", price: 11343, tags: ["Free cancellation until Sep 19"], initial: "H", color: "#D0021B" },
];

const RATING_BARS = [
  { label: "Cleanliness", value: 4.0 },
  { label: "Location", value: 4.5 },
  { label: "Service", value: 3.6 },
  { label: "Comfort", value: 3.5 },
  { label: "Food", value: 3.3 },
  { label: "Value", value: 3.8 },
];

const REVIEWS = [
  { name: "Sarah M.", initials: "SM", date: "4 weeks ago", rating: 5, comment: "Location right by the beach was unbeatable, and the evening entertainment kept the whole family busy. Rooms were clean and the staff were genuinely warm." },
  { name: "Karim B.", initials: "KB", date: "A month ago", rating: 4, comment: "Great value all-inclusive stay. Food selection at the buffet was generous, though it could use a bit more variety by the end of the week." },
  { name: "Julia R.", initials: "JR", date: "2 months ago", rating: 3, comment: "The pool and gardens were lovely and well kept. Our room was a little dated but perfectly comfortable for a beach holiday." },
  { name: "Ahmed T.", initials: "AT", date: "3 months ago", rating: 4, comment: "Kids club was a lifesaver — our children didn't want to leave. Tennis courts were in good shape too. Would return." },
];

const NEARBY_HOTELS = [
  { name: "El Mouradi Palace", img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=600&q=80", distance: "0.7 km", rating: 3.6, price: 165 },
  { name: "El Mouradi Club Kantaoui", img: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=600&q=80", distance: "0.3 km", rating: 3.2, price: 121 },
  { name: "Hotel El Mouradi Port El Kantaoui", img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80", distance: "0.7 km", rating: 3.4, price: 118 },
  { name: "Abou Sofiane Hotel", img: "https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&w=600&q=80", distance: "0.8 km", rating: 3.2, price: 128 },
  { name: "Riviera Sousse Hotel", img: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=600&q=80", distance: "0.9 km", rating: 3.4, price: 142 },
];

const ATTRACTIONS = ["Port El Kantaoui Marina", "Public Beach", "Restaurants District", "Shopping Souks", "Kantaoui Golf Course", "Monastir Airport (30 km)"];

/* ---------------------------------------------------------------------- */
/* HELPERS                                                                 */
/* ---------------------------------------------------------------------- */

const NAVY = "#0A2647";
const NAVY_LIGHT = "#144272";
const GOLD = "#C9A227";
const GOLD_LIGHT = "#E9D8A6";
const CREAM = "#FBF9F4";

function Stars({ rating, size = 16 }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < full || (i === full && hasHalf) ? GOLD : "none"}
          stroke={GOLD}
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}

function WaveDivider({ flip = false, fill = "#FFFFFF" }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 1200 60" className="w-full h-[40px] sm:h-[60px]" preserveAspectRatio="none">
        <path
          d="M0,30 C150,60 350,0 600,20 C850,40 1050,10 1200,30 L1200,60 L0,60 Z"
          fill={fill}
        />
        <path
          d="M0,32 C150,58 350,6 600,24 C850,42 1050,14 1200,32"
          fill="none"
          stroke={GOLD}
          strokeWidth="2"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

function SectionEyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3 justify-center">
      <span className="h-[1px] w-8" style={{ backgroundColor: GOLD }} />
      <span className="text-xs tracking-[0.25em] uppercase font-semibold" style={{ color: GOLD }}>{children}</span>
      <span className="h-[1px] w-8" style={{ backgroundColor: GOLD }} />
    </div>
  );
}

function ImgFallback({ src, alt, className }) {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div className={`${className} flex items-center justify-center`} style={{ background: `linear-gradient(135deg, ${NAVY}, ${NAVY_LIGHT})` }}>
        <Waves color={GOLD_LIGHT} size={32} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setErr(true)} />;
}

/* ---------------------------------------------------------------------- */
/* MAIN APP                                                                */
/* ---------------------------------------------------------------------- */

export default function HotelSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [filter, setFilter] = useState("All");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const categories = ["All", ...Array.from(new Set(GALLERY.map((g) => g.cat)))];
  const filteredGallery = filter === "All" ? GALLERY : GALLERY.filter((g) => g.cat === filter);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const nextImg = () => setLightbox((i) => (i + 1) % filteredGallery.length);
  const prevImg = () => setLightbox((i) => (i - 1 + filteredGallery.length) % filteredGallery.length);

  const submitContact = () => {
    if (!contact.name || !contact.email || !contact.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setContact({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800" style={{ fontFamily: "'Jost', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600&display=swap');
        h1,h2,h3,.font-display { font-family: 'Cormorant Garamond', serif; }
        .glass {
          background: rgba(255,255,255,0.65);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.4);
        }
        .glass-dark {
          background: rgba(10,38,71,0.55);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(255,255,255,0.15);
        }
        .card-hover { transition: transform .35s ease, box-shadow .35s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px -12px rgba(10,38,71,0.25); }
        .fade-in { animation: fadeIn .7s ease both; }
        @keyframes fadeIn { from { opacity:0; transform: translateY(16px);} to {opacity:1; transform:none;} }
        .kenburns { animation: kb 18s ease-in-out infinite alternate; }
        @keyframes kb { from { transform: scale(1);} to { transform: scale(1.08);} }
        a, button { -webkit-tap-highlight-color: transparent; }
        *:focus-visible { outline: 2px solid ${GOLD}; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .kenburns, .fade-in { animation: none !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "glass shadow-sm py-2" : "py-4 bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <button onClick={() => scrollTo("home")} className="flex items-center gap-2 text-left">
            <span className="font-display text-xl sm:text-2xl font-semibold" style={{ color: scrolled ? NAVY : "#fff" }}>
              El Mouradi <span style={{ color: GOLD }}>Club Selima</span>
            </span>
          </button>
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollTo(l.id)}
                className="text-sm font-medium tracking-wide transition-colors"
                style={{ color: scrolled ? "#374151" : "rgba(255,255,255,0.9)" }}
              >
                {l.label}
              </button>
            ))}
          </nav>
          <div className="hidden lg:block">
            <button
              onClick={() => scrollTo("availability")}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-transform hover:scale-105"
              style={{ backgroundColor: GOLD, color: NAVY }}
            >
              Book Now
            </button>
          </div>
          <button className="lg:hidden" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
            <Menu color={scrolled ? NAVY : "#fff"} />
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden glass mx-4 mt-3 rounded-2xl p-4 flex flex-col gap-1 shadow-lg">
            {NAV_LINKS.map((l) => (
              <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left py-2 px-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100">
                {l.label}
              </button>
            ))}
            <button onClick={() => scrollTo("availability")} className="mt-2 py-2.5 rounded-full text-sm font-semibold" style={{ backgroundColor: GOLD, color: NAVY }}>
              Book Now
            </button>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative h-[100svh] min-h-[600px] flex items-end overflow-hidden">
        <div className="absolute inset-0 kenburns">
          <ImgFallback
            src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1920&q=80"
            alt="El Mouradi Club Selima beachfront"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(10,38,71,0.35) 0%, rgba(10,38,71,0.55) 60%, rgba(10,38,71,0.85) 100%)" }} />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-28 sm:pb-32 fade-in">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="glass px-3 py-1.5 rounded-full text-xs font-semibold text-white flex items-center gap-1">
              <Star size={14} fill={GOLD} stroke={GOLD} /> 3-Star Hotel
            </span>
            <span className="glass px-3 py-1.5 rounded-full text-xs font-semibold text-white flex items-center gap-1">
              <Stars rating={3.7} size={13} /> 3.7 (1,360 Reviews)
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold text-white leading-[1.05]">
            El Mouradi <span style={{ color: GOLD_LIGHT }}>Club Selima</span>
          </h1>
          <p className="mt-4 flex items-center gap-2 text-white/90 text-sm sm:text-base max-w-xl">
            <MapPin size={18} style={{ color: GOLD_LIGHT }} className="shrink-0" />
            Zone Touristique Port El Kantaoui, Hammam Sousse, Tunisia
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => scrollTo("availability")} className="px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base transition-transform hover:scale-105" style={{ backgroundColor: GOLD, color: NAVY }}>
              Check Availability
            </button>
            <button onClick={() => scrollTo("rooms")} className="px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base border border-white/70 text-white glass transition-transform hover:scale-105">
              Book Now
            </button>
          </div>
        </div>

        {/* Floating availability card */}
        <div id="availability" className="absolute left-0 right-0 -bottom-16 sm:-bottom-10 z-20 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto glass rounded-3xl shadow-2xl p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-5 gap-4 items-end">
            <div className="col-span-1">
              <label className="text-[11px] uppercase tracking-wide font-semibold text-slate-600 flex items-center gap-1 mb-1">
                <Calendar size={13} /> Check-in
              </label>
              <input type="date" className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2" style={{ "--tw-ring-color": GOLD }} />
            </div>
            <div className="col-span-1">
              <label className="text-[11px] uppercase tracking-wide font-semibold text-slate-600 flex items-center gap-1 mb-1">
                <Calendar size={13} /> Check-out
              </label>
              <input type="date" className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2" />
            </div>
            <div className="col-span-1">
              <label className="text-[11px] uppercase tracking-wide font-semibold text-slate-600 flex items-center gap-1 mb-1">
                <Users size={13} /> Guests
              </label>
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-2 py-1.5">
                <button onClick={() => setGuests((g) => Math.max(1, g - 1))} className="p-1.5 rounded-lg hover:bg-slate-100"><Minus size={14} /></button>
                <span className="text-sm font-medium">{guests}</span>
                <button onClick={() => setGuests((g) => Math.min(10, g + 1))} className="p-1.5 rounded-lg hover:bg-slate-100"><Plus size={14} /></button>
              </div>
            </div>
            <div className="col-span-1">
              <label className="text-[11px] uppercase tracking-wide font-semibold text-slate-600 mb-1 block">Rooms</label>
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white/80 px-2 py-1.5">
                <button onClick={() => setRooms((r) => Math.max(1, r - 1))} className="p-1.5 rounded-lg hover:bg-slate-100"><Minus size={14} /></button>
                <span className="text-sm font-medium">{rooms}</span>
                <button onClick={() => setRooms((r) => Math.min(5, r + 1))} className="p-1.5 rounded-lg hover:bg-slate-100"><Plus size={14} /></button>
              </div>
            </div>
            <button className="col-span-2 sm:col-span-1 h-[46px] rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-transform hover:scale-[1.03]" style={{ backgroundColor: NAVY, color: "#fff" }}>
              <Search size={16} /> Search
            </button>
          </div>
        </div>
      </section>

      <div className="h-20 sm:h-14" />

      {/* GALLERY */}
      <section id="gallery" className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-16 scroll-mt-20">
        <div className="text-center mb-10">
          <SectionEyebrow>Explore</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Photo Gallery</h2>
        </div>
        <div className="flex gap-2 flex-wrap justify-center mb-8">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors border"
              style={filter === c ? { backgroundColor: NAVY, color: "#fff", borderColor: NAVY } : { borderColor: "#e2e8f0", color: "#475569" }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredGallery.map((g, i) => (
            <button key={i} onClick={() => openLightbox(i)} className="relative rounded-2xl overflow-hidden group aspect-[4/3] card-hover">
              <ImgFallback src={g.src} alt={g.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-2 left-2 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">{g.cat}</span>
            </button>
          ))}
        </div>
      </section>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button className="absolute top-5 right-5 text-white" onClick={closeLightbox} aria-label="Close"><X size={28} /></button>
          <button className="absolute left-3 sm:left-8 text-white p-2" onClick={(e) => { e.stopPropagation(); prevImg(); }} aria-label="Previous"><ChevronLeft size={32} /></button>
          <img
            src={filteredGallery[lightbox].src}
            alt={filteredGallery[lightbox].alt}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button className="absolute right-3 sm:right-8 text-white p-2" onClick={(e) => { e.stopPropagation(); nextImg(); }} aria-label="Next"><ChevronRight size={32} /></button>
        </div>
      )}

      <WaveDivider fill={CREAM} />

      {/* OVERVIEW */}
      <section id="overview" className="scroll-mt-20" style={{ backgroundColor: CREAM }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionEyebrow>About the Resort</SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-5" style={{ color: NAVY }}>Hotel Overview</h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Located directly on the Mediterranean Sea in Port El Kantaoui, El Mouradi Club Selima offers an
              all-inclusive beachfront experience with comfortable accommodations, swimming pools, restaurants,
              sports activities, and entertainment for families and couples.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-3">
                <MapPin size={20} style={{ color: GOLD }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Address</p>
                  <p className="text-sm text-slate-500">Zone Touristique Port El Kantaoui, Hammam Sousse 4089, Tunisia</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={20} style={{ color: GOLD }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Phone</p>
                  <p className="text-sm text-slate-500">+216 73 246 120</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} style={{ color: GOLD }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Check-in</p>
                  <p className="text-sm text-slate-500">2:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} style={{ color: GOLD }} className="mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-800">Check-out</p>
                  <p className="text-sm text-slate-500">12:00 PM</p>
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold" style={{ backgroundColor: NAVY, color: "#fff" }}>
              <Star size={14} fill={GOLD} stroke={GOLD} /> 3-Star Hotel · All-Inclusive
            </span>
          </div>
          <div className="relative">
            <ImgFallback
              src="https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&w=900&q=80"
              alt="Resort overview"
              className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-5 shadow-xl hidden sm:block">
              <p className="font-display text-3xl font-bold" style={{ color: NAVY }}>3.7<span className="text-base text-slate-500">/5</span></p>
              <p className="text-xs text-slate-500">1,360 guest reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <SectionEyebrow>What We Offer</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Amenities</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {AMENITIES.map(({ icon: Icon, label }, i) => (
            <div key={i} className="rounded-2xl border border-slate-100 p-5 flex flex-col items-center text-center gap-3 card-hover bg-white">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: "#F4EBCB" }}>
                <Icon size={22} style={{ color: NAVY }} />
              </div>
              <span className="text-sm font-medium text-slate-700">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <WaveDivider fill={CREAM} />

      {/* ROOMS */}
      <section id="rooms" className="scroll-mt-20" style={{ backgroundColor: CREAM }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="text-center mb-10">
            <SectionEyebrow>Accommodation</SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Room Types</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOMS.map((r, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover flex flex-col">
                <div className="relative h-52">
                  <ImgFallback src={r.img} alt={r.name} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold glass text-white">{r.view}</span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-xl font-semibold mb-1" style={{ color: NAVY }}>{r.name}</h3>
                  <p className="text-xs text-slate-500 mb-3 flex items-center gap-1"><Users size={13} /> Sleeps {r.capacity}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {r.amenities.map((a, j) => (
                      <span key={j} className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">{a}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
                    <div>
                      <p className="text-xl font-bold" style={{ color: NAVY }}>${r.price}</p>
                      <p className="text-[11px] text-slate-400">per night</p>
                    </div>
                    <button className="px-4 py-2 rounded-full text-xs font-semibold transition-transform hover:scale-105" style={{ backgroundColor: GOLD, color: NAVY }}>
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE COMPARISON */}
      <section id="prices" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <SectionEyebrow>Compare & Save</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Price Comparison</h2>
          <p className="text-slate-500 text-sm mt-2">Prices shown per night, taxes may apply · updated regularly</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {OFFERS.map((o, i) => (
            <div key={i} className="rounded-3xl border border-slate-100 p-6 card-hover bg-white flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: o.color }}>{o.initial}</span>
                <span className="font-semibold text-slate-700">{o.site}</span>
              </div>
              <p className="text-3xl font-bold mb-1" style={{ color: NAVY }}>DZD {o.price.toLocaleString()}</p>
              <p className="text-xs text-slate-400 mb-4">per night</p>
              <div className="flex flex-col gap-2 mb-6">
                {o.tags.map((t, j) => (
                  <span key={j} className="text-xs text-slate-600 flex items-center gap-1.5">
                    <CheckCircle2 size={14} style={{ color: GOLD }} /> {t}
                  </span>
                ))}
              </div>
              <button className="mt-auto w-full py-2.5 rounded-full font-semibold text-sm flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02]" style={{ backgroundColor: NAVY, color: "#fff" }}>
                View Offer <ExternalLink size={14} />
              </button>
            </div>
          ))}
        </div>
      </section>

      <WaveDivider fill={CREAM} />

      {/* REVIEWS */}
      <section id="reviews" className="scroll-mt-20" style={{ backgroundColor: CREAM }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="text-center mb-10">
            <SectionEyebrow>Guest Feedback</SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Reviews</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col items-center text-center justify-center">
              <p className="font-display text-6xl font-bold" style={{ color: NAVY }}>3.7</p>
              <Stars rating={3.7} size={20} />
              <p className="text-sm text-slate-500 mt-2">Based on 1,360 reviews</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 lg:col-span-2">
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {RATING_BARS.map((b, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-600">{b.label}</span>
                      <span className="font-semibold" style={{ color: NAVY }}>{b.value.toFixed(1)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${(b.value / 5) * 100}%`, backgroundColor: GOLD }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {REVIEWS.map((r, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 card-hover">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm" style={{ backgroundColor: NAVY }}>{r.initials}</span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{r.name}</p>
                      <p className="text-xs text-slate-400">{r.date}</p>
                    </div>
                  </div>
                  <Stars rating={r.rating} size={14} />
                </div>
                <Quote size={18} className="text-slate-200 mb-1" />
                <p className="text-sm text-slate-600 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAP */}
      <section id="map" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <SectionEyebrow>Find Us</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Location</h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-sm border border-slate-100 h-[380px]">
            <iframe
              title="El Mouradi Club Selima location map"
              className="w-full h-full"
              loading="lazy"
              src="https://www.google.com/maps?q=Port+El+Kantaoui,+Hammam+Sousse,+Tunisia&output=embed"
            />
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 p-6">
            <h3 className="font-display text-xl font-semibold mb-4" style={{ color: NAVY }}>Nearby Attractions</h3>
            <ul className="flex flex-col gap-3">
              {ATTRACTIONS.map((a, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                  <MapPin size={15} style={{ color: GOLD }} className="shrink-0" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <WaveDivider fill={CREAM} />

      {/* NEARBY HOTELS */}
      <section id="nearby" className="scroll-mt-20" style={{ backgroundColor: CREAM }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
          <div className="text-center mb-10">
            <SectionEyebrow>Also Consider</SectionEyebrow>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Nearby Hotels</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {NEARBY_HOTELS.map((h, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 card-hover flex flex-col">
                <div className="h-32">
                  <ImgFallback src={h.img} alt={h.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-sm font-semibold text-slate-800 mb-1 leading-snug">{h.name}</h3>
                  <p className="text-xs text-slate-400 mb-2">{h.distance} away</p>
                  <div className="flex items-center gap-1 mb-3">
                    <Stars rating={h.rating} size={12} />
                    <span className="text-xs text-slate-500">{h.rating}</span>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-sm font-bold" style={{ color: NAVY }}>${h.price}</span>
                    <button className="text-xs font-semibold px-3 py-1.5 rounded-full border" style={{ borderColor: GOLD, color: NAVY }}>Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 scroll-mt-20">
        <div className="text-center mb-10">
          <SectionEyebrow>Get In Touch</SectionEyebrow>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: NAVY }}>Contact Us</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="rounded-3xl p-8 text-white flex flex-col gap-6" style={{ background: `linear-gradient(135deg, ${NAVY}, ${NAVY_LIGHT})` }}>
            <div className="flex items-start gap-3">
              <MapPin size={20} style={{ color: GOLD_LIGHT }} className="mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold">Address</p>
                <p className="text-sm text-white/70">Zone Touristique Port El Kantaoui, Hammam Sousse 4089, Tunisia</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={20} style={{ color: GOLD_LIGHT }} className="mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold">Phone</p>
                <p className="text-sm text-white/70">+216 73 246 120</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={20} style={{ color: GOLD_LIGHT }} className="mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold">Email</p>
                <p className="text-sm text-white/70">reservations@elmouradiselima.com</p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-48 mt-2">
              <iframe
                title="Contact location map"
                className="w-full h-full grayscale-0"
                loading="lazy"
                src="https://www.google.com/maps?q=Port+El+Kantaoui,+Hammam+Sousse,+Tunisia&output=embed"
              />
            </div>
          </div>
          <div className="rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Full Name</label>
              <input
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Email Address</label>
              <input
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-600 mb-1 block">Message</label>
              <textarea
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
                placeholder="How can we help?"
                rows={4}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:outline-none focus:ring-2"
              />
            </div>
            <button
              onClick={submitContact}
              className="mt-1 py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: GOLD, color: NAVY }}
            >
              <Send size={16} /> Send Message
            </button>
            {sent && (
              <p className="text-sm text-center font-medium flex items-center justify-center gap-1.5" style={{ color: NAVY }}>
                <CheckCircle2 size={16} style={{ color: GOLD }} /> Message sent — we'll be in touch soon.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ backgroundColor: NAVY }} className="text-white/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white mb-3">El Mouradi <span style={{ color: GOLD }}>Club Selima</span></h3>
            <p className="text-sm text-white/60 leading-relaxed">A beachfront escape on the Mediterranean coast of Port El Kantaoui, Tunisia.</p>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"><Facebook size={16} /></a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"><Instagram size={16} /></a>
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"><Twitter size={16} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/60">
              {NAV_LINKS.slice(0, 6).map((l) => (
                <li key={l.id}><button onClick={() => scrollTo(l.id)} className="hover:text-white transition-colors">{l.label}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Company</h4>
            <ul className="flex flex-col gap-2.5 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><button onClick={() => scrollTo("contact")} className="hover:text-white transition-colors">Contact Us</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 tracking-wide">Newsletter</h4>
            <p className="text-sm text-white/60 mb-3">Get seasonal offers straight to your inbox.</p>
            <div className="flex rounded-full overflow-hidden border border-white/20">
              <input placeholder="Your email" className="flex-1 bg-transparent px-4 py-2.5 text-sm placeholder:text-white/40 focus:outline-none" />
              <button className="px-4" style={{ backgroundColor: GOLD, color: NAVY }}><Send size={16} /></button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
          © {new Date().getFullYear()} El Mouradi Club Selima. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
