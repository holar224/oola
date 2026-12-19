import { useEffect, useRef, useState } from "react";
import {
  Menu, X, Phone, Mail, MapPin, Clock, Truck, MessageCircle, Facebook,
  ArrowRight, ArrowUpRight, Star, ShieldCheck, PackageCheck, Handshake,
  Boxes, ClipboardList, HardHat, CheckCircle2, ChevronLeft, ChevronRight, Ruler,
  BadgeCheck, Store, Navigation,
} from "lucide-react";

import logoImg from "./assets/logo.png";
import ironImg from "./assets/iron-rods.jpg";
import brcImg from "./assets/brc-wire-mesh.png";
import ribbedMeshImg from "./assets/ribbed-welded-wire-mesh.png";
import woodImg from "./assets/wood-planks.jpg";
import cementImg from "./assets/cement-bags.jpg";
import plywoodImg from "./assets/plywood.jpg";
import marineImg from "./assets/marine-board.jpg";
import wireImg from "./assets/binding-wire.jpg";
import nailsImg from "./assets/construction-nails.jpg";
import warehouseImg from "./assets/warehouse.jpg";
import forkliftImg from "./assets/forklift.jpg";
import deliveryTruckImg from "./assets/delivery-truck.jpg";
import phoneShopImg from "./assets/customer-enquiry.jpg";
import timberYardImg from "./assets/timber-yard.jpg";
// User's own photos
import userCagesImg from "./assets/reinforcement-cages.png";
import userIronRodsImg from "./assets/iron-rods-stock.png";
import userCementImg from "./assets/cement-stock.png";
import foundationImg from "./assets/foundation-work.jpg";
// User's own photo — gloved hand on ribbed reinforcement bars (first hero slide)
import handBarsImg from "./assets/hand-on-reinforcement.png";

const WA_BASE = "https://wa.me/2348084363860?text=";
const waLink = (text: string) => WA_BASE + encodeURIComponent(text);
const LOGO_ALT = "S.Y. Jayeola Reinforcement Ventures logo";

const products = [
  { id: "iron-rods", name: "Iron Rods / Reinforcement Bars", img: ironImg, tag: "Reinforcement", hint: "Tell us the diameters & lengths on your drawing", desc: "High-strength reinforcement bars for foundations, columns, beams and slabs — for everything from a single lintel to a full building frame." },
  { id: "brc-mesh", name: "BRC Wire Mesh", img: brcImg, tag: "Reinforcement", hint: "Ask for the sheet sizes available", desc: "Welded steel mesh sheets for floor slabs, concrete reinforcement and ground works, ready for fast laying and tying on site." },
  { id: "ribbed-welded-wire-mesh", name: "Ribbed Welded Wire Mesh", img: ribbedMeshImg, tag: "Reinforcement", hint: "Ask for sheet sizes & bar diameters available", desc: "Ribbed welded mesh sheets for concrete slabs, floors and ground works — the ribbed bars bond strongly with concrete, ready to lay and tie on site." },
  { id: "wood-planks", name: "Wood Planks", img: woodImg, tag: "Timber", hint: "Ask for lengths & sizes in stock", desc: "Seasoned planks for formwork, roofing, scaffolding and general carpentry — buy a few pieces or order for the whole job." },
  { id: "cement", name: "Cement Bags", img: cementImg, tag: "Cement", hint: "Retail bags & bulk quantities", desc: "Quality bagged cement for block work, plastering, concrete and finishing, whether you need a few bags or a full load." },
  { id: "plywood", name: "Plywood Sheets", img: plywoodImg, tag: "Boards", hint: "Ask for thicknesses available", desc: "Versatile plywood sheets for formwork, partitioning, furniture and interior work, with a smooth, workable finish." },
  { id: "marine-boards", name: "Marine Boards", img: marineImg, tag: "Boards", hint: "Ask for thicknesses available", desc: "Moisture-resistant marine boards for wet areas, exterior use and demanding formwork where ordinary boards give up early." },
  { id: "binding-wire", name: "Binding Wire Coils", img: wireImg, tag: "Reinforcement", hint: "Sold by the coil — ask what's in stock", desc: "Flexible steel binding wire coils for tying reinforcement bars securely before every concrete pour." },
  { id: "nails", name: "Construction Nails", img: nailsImg, tag: "Fixings", hint: "Ask for the sizes you need", desc: "Strong construction nails for carpentry, roofing and general building work — the small item that stops a site when it runs out." },
];

const nav = [
  ["Home", "#home"], ["About", "#about"], ["Products", "#products"],
  ["Services", "#services"], ["Reviews", "#reviews"], ["Quote", "#quote"], ["Contact", "#contact"],
] as const;

const heroSlides = [
  { img: handBarsImg, alt: "Close-up of a gloved hand resting on ribbed steel reinforcement bars", caption: "Quality reinforcement, built to last", sub: "Reinforcement work", pos: "50% 40%" },
  { img: userCagesImg, alt: "Steel reinforcement cages and rebar foundation work on a construction site with workers", caption: "Reinforcement work in progress", sub: "Steel cages tied for foundation work", pos: "center" },
  { img: userIronRodsImg, alt: "Large stock of iron rods and reinforcement bars inside the warehouse", caption: "Iron rods in stock", sub: "Reinforcement bars stacked in store", pos: "center 68%" },
  { img: userCementImg, alt: "Large stack of cement bags stored outdoors", caption: "Cement bags in stock", sub: "Bagged cement stacked and ready", pos: "center" },
  { img: foundationImg, alt: "Workers carrying out foundation construction work on a building site in Nigeria", caption: "Foundation construction work", sub: "Foundation work on a Nigerian building site", pos: "center" },
];

type Review = { id: string; name: string; rating: number; text: string };

// Static-site storage: reviews/quote requests saved in visitor browser (localStorage); quotes also sent via WhatsApp.
async function api(action: string, args: Record<string, any>): Promise<any> {
  const key = `sy-jayeola:${args.collection}`;
  const read = () => { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; } };
  if (action === "records.list") return { records: read() };
  if (action === "records.create") {
    const rec = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, value: args.value };
    localStorage.setItem(key, JSON.stringify([...read(), rec]));
    return rec;
  }
  throw new Error("Unsupported action");
}

const inputCls = "w-full rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-[15px] text-[var(--ink)] placeholder:text-[#93a1b8] transition";
const labelCls = "block text-[13px] font-bold tracking-wide text-[var(--navy)] mb-1.5";

function SectionHead({ kicker, title, sub, dark }: { kicker: string; title: string; sub?: string; dark?: boolean }) {
  return (
    <div className="reveal max-w-2xl">
      <p className="flex items-center gap-2.5 text-[12px] font-extrabold uppercase tracking-[0.22em] text-[var(--orange)]">
        <span className="inline-block h-[2px] w-8 bg-[var(--orange)]" />{kicker}
      </p>
      <h2 className={`font-display mt-3 text-[clamp(1.7rem,4vw,2.6rem)] font-extrabold leading-[1.08] tracking-tight ${dark ? "text-white" : "text-[var(--navy)]"}`}>{title}</h2>
      {sub && <p className={`mt-3 text-[15px] leading-relaxed sm:text-base ${dark ? "text-white/70" : "text-[var(--muted)]"}`}>{sub}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);
  const slideProgressRef = useRef(0);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoaded, setReviewsLoaded] = useState(false);
  const [rName, setRName] = useState("");
  const [rRating, setRRating] = useState(0);
  const [rText, setRText] = useState("");
  const [rMsg, setRMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [rBusy, setRBusy] = useState(false);

  const [q, setQ] = useState({ name: "", phone: "", product: "", quantity: "", location: "", info: "" });
  const [qError, setQError] = useState("");
  const [qSummary, setQSummary] = useState<null | typeof q>(null);
  const [qNote, setQNote] = useState("");
  const [qBusy, setQBusy] = useState(false);

  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    link.href = logoImg;
    document.title = "S.Y. Jayeola Reinforcement Ventures — Building Stronger Together";
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [reviewsLoaded, qSummary]);

  // Hero slideshow: one image at a time, advancing every 4 seconds exactly.
  // Pauses on hover / touch / focus, and does not auto-advance for reduced motion.
  useEffect(() => {
    if (slidePaused || reducedMotion) return;
    const id = window.setInterval(() => {
      slideProgressRef.current += 100;
      if (slideProgressRef.current >= 4000) {
        slideProgressRef.current = 0;
        setSlide((s) => (s + 1) % heroSlides.length);
      }
      setSlideProgress(slideProgressRef.current);
    }, 100);
    return () => window.clearInterval(id);
  }, [slidePaused, reducedMotion]);

  function goToSlide(index: number) {
    slideProgressRef.current = 0;
    setSlideProgress(0);
    setSlide(((index % heroSlides.length) + heroSlides.length) % heroSlides.length);
  }

  useEffect(() => {
    (async () => {
      try {
        const data = await api("records.list", { collection: "reviews" });
        const rows = (data?.records ?? []).map((r: any) => ({
          id: r.id, name: String(r.value?.name ?? ""), rating: Number(r.value?.rating ?? 0), text: String(r.value?.text ?? ""),
        })).filter((r: Review) => r.name && r.text);
        setReviews(rows.reverse());
      } catch { /* reviews simply start empty if the store is unreachable */ }
      setReviewsLoaded(true);
    })();
  }, []);

  async function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!rName.trim() || !rText.trim() || rRating === 0) {
      setRMsg({ ok: false, text: "Please add your name, choose a rating, and write your review." });
      return;
    }
    setRBusy(true); setRMsg(null);
    try {
      const rec = await api("records.create", {
        collection: "reviews",
        value: { name: rName.trim(), rating: rRating, text: rText.trim() },
      });
      setReviews((prev) => [{ id: rec.id, name: rName.trim(), rating: rRating, text: rText.trim() }, ...prev]);
      setRName(""); setRRating(0); setRText("");
      setRMsg({ ok: true, text: "Thank you — your review has been published below." });
    } catch {
      setRMsg({ ok: false, text: "Your review could not be saved just now. Please try again, or send it to us on WhatsApp." });
    }
    setRBusy(false);
  }

  async function submitQuote(e: React.FormEvent) {
    e.preventDefault();
    if (!q.name.trim() || !q.phone.trim() || !q.product || !q.quantity.trim() || !q.location.trim()) {
      setQError("Please fill in your name, phone number, product, quantity and delivery location.");
      return;
    }
    setQError(""); setQBusy(true);
    let note = "Your request is ready — tap below to send it to us on WhatsApp for a fast response.";
    try {
      await api("records.create", { collection: "quote_requests", value: { ...q } });
    } catch {
      note = "Continue on WhatsApp below to send your request — that is the fastest way to reach us.";
    }
    setQSummary({ ...q }); setQNote(note); setQBusy(false);
  }

  const quoteWaText = qSummary
    ? `Hello S.Y. Jayeola Reinforcement Ventures, I would like to request a quote.\n\nName: ${qSummary.name}\nPhone: ${qSummary.phone}\nProduct required: ${qSummary.product}\nQuantity: ${qSummary.quantity}\nDelivery location: ${qSummary.location}${qSummary.info.trim() ? `\nAdditional information: ${qSummary.info.trim()}` : ""}`
    : "";

  const services = [
    { icon: HardHat, title: "Building Material Supply", img: timberYardImg, alt: "Timber planks stacked at a wood yard", caption: "Timber & planks yard", desc: "Reinforcement, cement, timber, boards and fixings — the core materials a site runs on, from one dependable supplier at Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102." },
    { icon: Boxes, title: "Bulk & Retail Orders", img: forkliftImg, alt: "Forklift loading building materials in a warehouse", caption: "Forklift loading materials", desc: "A homeowner buying a few bags of cement and a contractor loading reinforcement for a full frame are both welcome. Tell us the quantity and we will work to it." },
    { icon: ClipboardList, title: "Product Enquiries", img: phoneShopImg, alt: "Customer making an enquiry by phone in a building materials shop", caption: "Enquiries by phone", desc: "Not sure of the size, quantity or specification? Send your drawing details or material list on WhatsApp and we will help you get it right before you buy." },
    { icon: Truck, title: "Delivery Services", img: deliveryTruckImg, alt: "Delivery truck carrying lumber on the road", caption: "Lumber delivery truck", desc: "Delivery is available for sites around Chevron and along the Lekki–Epe corridor — tell us the location and we will arrange the rest." },
  ];

  const why = [
    { icon: PackageCheck, title: "Essentials in Stock", img: ironImg, alt: "Bundles of steel reinforcement bars", caption: "Iron rods / reinforcement bars", desc: "A focused range of the materials sites ask for every day, kept available for the jobs that cannot wait." },
    { icon: Handshake, title: "Straightforward Service", img: woodImg, alt: "Stack of wood planks", caption: "Wood planks", desc: "Honest guidance on sizes and quantities, and every enquiry — large or small — answered with care." },
    { icon: ShieldCheck, title: "Dependable Supply", img: userCagesImg, alt: "Steel reinforcement cages and rebar foundation work on a construction site with workers", caption: "Reinforcement work in progress", desc: "Quality materials you can build on, supplied consistently so your programme keeps moving." },
    { icon: Clock, title: "Open 24 Hours", img: wireImg, alt: "Coil of steel binding wire", caption: "Binding wire coils", desc: "Early pour or late finish, we are reachable around the clock on phone and WhatsApp." },
  ];

  return (
    <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-white" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      {/* ── Utility bar (moving ticker) ─────────────── */}
      <div className="overflow-hidden bg-[var(--navy)] text-white" aria-label="Open 24 hours, delivery available, Km 16 New Road Bus-stop by Chevron, Lekki-Epe Expressway, phone +234 808 436 3860">
        <div className="topbar-track flex w-max py-2 text-[12px] font-bold">
          <div className="flex shrink-0 items-center gap-10 pr-10">
              <span className="inline-flex items-center gap-1.5"><Clock size={13} className="text-[var(--orange)]" /> Open 24 hours</span>
              <span className="inline-flex items-center gap-1.5"><Truck size={13} className="text-[var(--orange)]" /> Delivery available</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-[var(--orange)]" /> Km 16, New Road Bus-stop by Chevron · Lekki-Epe Expressway</span>
              <a href="tel:+2348084363860" className="inline-flex items-center gap-1.5 hover:text-[var(--orange)]"><Phone size={13} className="text-[var(--orange)]" /> +234 808 436 3860</a>
              <span className="inline-flex items-center gap-1.5"><Clock size={13} className="text-[var(--orange)]" /> Open 24 hours</span>
              <span className="inline-flex items-center gap-1.5"><Truck size={13} className="text-[var(--orange)]" /> Delivery available</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-[var(--orange)]" /> Km 16, New Road Bus-stop by Chevron · Lekki-Epe Expressway</span>
              <a href="tel:+2348084363860" className="inline-flex items-center gap-1.5 hover:text-[var(--orange)]"><Phone size={13} className="text-[var(--orange)]" /> +234 808 436 3860</a>
            </div>
          <div aria-hidden="true" className="flex shrink-0 items-center gap-10 pr-10">
              <span className="inline-flex items-center gap-1.5"><Clock size={13} className="text-[var(--orange)]" /> Open 24 hours</span>
              <span className="inline-flex items-center gap-1.5"><Truck size={13} className="text-[var(--orange)]" /> Delivery available</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-[var(--orange)]" /> Km 16, New Road Bus-stop by Chevron · Lekki-Epe Expressway</span>
              <a href="tel:+2348084363860" className="inline-flex items-center gap-1.5 hover:text-[var(--orange)]"><Phone size={13} className="text-[var(--orange)]" /> +234 808 436 3860</a>
              <span className="inline-flex items-center gap-1.5"><Clock size={13} className="text-[var(--orange)]" /> Open 24 hours</span>
              <span className="inline-flex items-center gap-1.5"><Truck size={13} className="text-[var(--orange)]" /> Delivery available</span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-[var(--orange)]" /> Km 16, New Road Bus-stop by Chevron · Lekki-Epe Expressway</span>
              <a href="tel:+2348084363860" className="inline-flex items-center gap-1.5 hover:text-[var(--orange)]"><Phone size={13} className="text-[var(--orange)]" /> +234 808 436 3860</a>
            </div>
        </div>
      </div>

      {/* ── Header ─────────────────────────────── */}
      <header data-safe-area-sticky-top className="sticky z-40 border-b border-[var(--line)] bg-white/95 shadow-[0_6px_24px_-18px_rgba(7,29,85,0.45)] backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <a href="#home" className="shrink-0" aria-label="S.Y. Jayeola Reinforcement Ventures — home">
            <span className="block rounded-2xl bg-white px-2 py-1 ring-1 ring-[var(--line)]">
              <img src={logoImg} alt={LOGO_ALT} className="h-12 w-auto object-contain sm:h-14 lg:h-16" />
            </span>
          </a>
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="nav-link text-[14px] font-bold text-[var(--navy)] hover:text-[var(--royal)]">{label}</a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a href="tel:+2348084363860" className="hidden items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-[13px] font-extrabold text-[var(--navy)] transition hover:border-[var(--orange)] lg:flex">
              <Phone size={15} className="text-[var(--orange)]" /> +234 808 436 3860
            </a>
            <a href="#quote" className="hidden rounded-full bg-[var(--orange)] px-5 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[var(--navy)] sm:block">Request a Quote</a>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--navy)] xl:hidden">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-[var(--line)] bg-white px-4 py-3 xl:hidden" aria-label="Mobile navigation">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-[15px] font-bold text-[var(--navy)] hover:bg-[var(--grey)]">
                {label}<ChevronRight size={16} className="text-[var(--orange)]" />
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href="tel:+2348084363860" className="flex items-center justify-center gap-2 rounded-lg bg-[var(--grey)] px-3 py-3 text-[14px] font-extrabold text-[var(--navy)]">
                <Phone size={16} className="text-[var(--orange)]" /> Call us
              </a>
              <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like to make an enquiry.")} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[var(--navy)] px-3 py-3 text-[14px] font-extrabold text-white">
                <MessageCircle size={16} className="text-[var(--orange)]" /> WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* ── Hero ─────────────────────────────── */}
      <section id="home" className="relative overflow-hidden bg-[var(--navy)]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[var(--royal)] opacity-60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-[var(--orange)] opacity-[0.14] blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_1fr] lg:items-stretch lg:gap-14">
            <div className="flex flex-col justify-center">
              <p className="rise flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-extrabold uppercase tracking-[0.24em] text-[var(--orange)]">
                <span className="inline-block h-[2px] w-9 bg-[var(--orange)]" />
                Building Stronger Together
                <span className="tracking-[0.14em] text-white/60">· Eti-Osa, Lagos</span>
              </p>
              <h1 className="font-display rise rise-1 mt-5 max-w-2xl text-[clamp(2.1rem,5.2vw,3.9rem)] font-black leading-[1.02] tracking-tight text-white">
                Reinforcement &amp; building materials, <span className="text-[var(--orange)]">supplied right.</span>
              </h1>
              <p className="rise rise-2 mt-5 max-w-xl text-[15px] leading-relaxed text-white/85 sm:text-lg">
                S.Y. Jayeola Reinforcement Ventures supplies iron rods, BRC mesh, cement, timber, boards and fixings to contractors, builders and homeowners working along the Lekki–Epe corridor — retail or bulk, with delivery available from Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102.
              </p>
              <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
                <a href="#products" className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-7 py-3.5 text-[15px] font-extrabold text-white shadow-lg shadow-orange-900/30 transition hover:bg-white hover:text-[var(--navy)]">
                  Explore Products <ArrowRight size={17} />
                </a>
                <a href="#quote" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-[15px] font-extrabold text-white backdrop-blur transition hover:border-white hover:bg-white hover:text-[var(--navy)]">
                  Request a Quote
                </a>
                <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like to make an enquiry about your building materials.")}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-3.5 text-[15px] font-extrabold text-white underline decoration-[var(--orange)] decoration-2 underline-offset-4 transition hover:text-[var(--orange)]">
                  <MessageCircle size={17} /> WhatsApp
                </a>
              </div>
            </div>

            {/* Hero slideshow — ONE large image at a time, changing every 10 seconds */}
            <div
              className="rise rise-2 relative aspect-[4/3] min-h-[320px] w-full min-w-0 max-w-full overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/25 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[540px]"
              role="region"
              aria-roledescription="carousel"
              aria-label="Building materials and site photos"
              onMouseEnter={() => setSlidePaused(true)}
              onMouseLeave={() => setSlidePaused(false)}
              onTouchStart={() => setSlidePaused(true)}
              onTouchEnd={() => setSlidePaused(false)}
              onFocus={() => setSlidePaused(true)}
              onBlur={() => setSlidePaused(false)}
            >
              {heroSlides.map((item, i) => (
                <figure
                  key={item.caption}
                  aria-hidden={i !== slide}
                  className={`hero-slide absolute inset-0 m-0 ${i === slide ? "is-active" : "pointer-events-none"}`}
                >
                  <img
                    src={item.img}
                    alt={i === slide ? item.alt : ""}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover"
                    style={{ animationPlayState: slidePaused ? "paused" : "running", objectPosition: item.pos }}
                  />
                </figure>
              ))}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#071D55]/95 via-[#071D55]/45 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#071D55]/45 to-transparent" />

              <span className="absolute right-4 top-4 rounded-full bg-[#071D55]/70 px-3 py-1 text-[11px] font-extrabold tracking-[0.14em] text-white backdrop-blur" aria-hidden="true">
                {slide + 1} / {heroSlides.length}
              </span>

              <div key={slide} className="hero-caption absolute bottom-14 left-5 right-5 max-w-full sm:left-6 sm:right-32" aria-live="polite">
                <p className="flex items-start gap-2 text-[10px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-[var(--orange)] sm:text-[11px] sm:tracking-[0.2em]">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--orange)]" />
                  <span className="min-w-0 [overflow-wrap:anywhere]">{heroSlides[slide].sub}</span>
                </p>
                <p className="font-display mt-1.5 text-[clamp(1.35rem,3vw,2rem)] font-extrabold leading-tight tracking-tight text-white">
                  {heroSlides[slide].caption}
                </p>
              </div>

              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 sm:left-6 sm:right-6">
                <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
                  {heroSlides.map((item, i) => (
                    <button
                      key={item.caption}
                      type="button"
                      role="tab"
                      aria-selected={i === slide}
                      aria-label={`Show slide ${i + 1}: ${item.caption}`}
                      onClick={() => goToSlide(i)}
                      className="group flex h-6 items-center"
                    >
                      <span className={`relative block h-[5px] overflow-hidden rounded-full bg-white/35 transition-all duration-500 ${i === slide ? "w-12" : "w-5 group-hover:bg-white/60"}`}>
                        {i === slide && (
                          <span
                            className="absolute inset-y-0 left-0 rounded-full bg-[var(--orange)]"
                            style={{ width: reducedMotion ? "100%" : `${Math.min(100, slideProgress / 100)}%` }}
                          />
                        )}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(slide - 1)}
                    aria-label="Previous slide"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/35 backdrop-blur transition hover:bg-[var(--orange)] hover:ring-[var(--orange)]"
                  >
                    <ChevronLeft size={19} />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(slide + 1)}
                    aria-label="Next slide"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/35 backdrop-blur transition hover:bg-[var(--orange)] hover:ring-[var(--orange)]"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rise rise-3 mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/15 ring-1 ring-white/20 backdrop-blur min-[560px]:grid-cols-3">
            {[
              { icon: Clock, a: "Open 24 Hours", b: "Every day, round the clock" },
              { icon: Truck, a: "Delivery Available", b: "Straight to your site" },
              { icon: Store, a: "Bulk & Retail", b: "Few bags or a full load" },
            ].map(({ icon: Icon, a, b }) => (
              <div key={a} className="flex items-center gap-3 bg-[#071D55]/60 px-5 py-4">
                <Icon size={22} className="shrink-0 text-[var(--orange)]" />
                <span className="leading-tight">
                  <span className="block text-[14px] font-extrabold text-white">{a}</span>
                  <span className="block text-[12px] font-semibold text-white/65">{b}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Materials strip ─────────────────────────────── */}
      <div className="border-b border-[var(--line)] bg-white">
        <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-4 text-center text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[var(--navy)] sm:px-6 lg:px-8">
          {products.map((p, i) => (
            <span key={p.id} className="inline-flex items-center gap-3">
              {i > 0 && <span className="h-1.5 w-1.5 rounded-full bg-[var(--orange)]" aria-hidden="true" />}
              <a href="#products" className="hover:text-[var(--orange)]">{p.name.split(" / ")[0]}</a>
            </span>
          ))}
        </p>
      </div>

      {/* ── About ─────────────────────────────── */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="reveal">
            <SectionHead kicker="About Us" title="A supplier builders can rely on" />
            <figure className="relative mt-8 overflow-hidden rounded-3xl shadow-[0_24px_48px_-32px_rgba(7,29,85,0.45)] ring-1 ring-[var(--line)]">
              <img src={userIronRodsImg} alt="Large stock of iron rods and reinforcement bars inside the warehouse" className="aspect-[4/5] w-full object-cover object-center" />
              <span className="absolute left-4 top-4 rounded-full bg-[#071D55]/85 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur">Iron rods in stock</span>
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 shadow-lg backdrop-blur sm:gap-4 sm:p-4">
                <img src={logoImg} alt={LOGO_ALT} className="w-24 shrink-0 object-contain min-[420px]:w-32 sm:w-36" />
                <span className="min-w-0 border-l border-[var(--line)] pl-3 sm:pl-4">
                  <span className="font-display block text-[11px] font-extrabold uppercase leading-snug tracking-[0.18em] text-[var(--orange)] sm:text-[12px]">Building Stronger Together</span>
                  <span className="mt-1 block text-[12px] font-semibold leading-snug text-[var(--muted)] sm:text-[13px]">Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102</span>
                </span>
              </figcaption>
            </figure>
            <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              {["Quality materials", "Dependable service", "Bulk & retail supply", "Open 24 hours"].map((t) => (
                <p key={t} className="flex items-center gap-2 rounded-xl bg-[var(--grey)] px-4 py-3 text-[14px] font-bold text-[var(--navy)]">
                  <CheckCircle2 size={17} className="shrink-0 text-[var(--orange)]" />{t}
                </p>
              ))}
            </div>
          </div>
          <div className="reveal space-y-5 text-[15px] leading-relaxed text-[var(--muted)] sm:text-base lg:pt-2">
            <p>
              <strong className="text-[var(--navy)]">S.Y. Jayeola Reinforcement Ventures</strong> is a building materials supplier based at Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102. We serve the people building this corridor — contractors raising structures, developers managing sites, and homeowners putting up their own homes, one stage at a time.
            </p>
            <p>
              Our commitment is simple: <strong className="text-[var(--navy)]">quality materials and dependable customer service</strong>. From reinforcement bars and BRC mesh to cement, planks, plywood, marine boards, binding wire and nails, we stock the essentials and help you confirm the right specification and quantity before you spend.
            </p>
            <p>
              Whether it is a few bags of cement for plastering, planks for formwork, or reinforcement for a full building frame, you can buy retail or in bulk — and if getting materials to site is the problem, delivery is available. We are open 24 hours, and enquiries are answered promptly on phone and WhatsApp, because on a building site, waiting on materials is never an option.
            </p>
            <div className="rounded-2xl border-l-4 border-[var(--orange)] bg-[var(--grey)] px-5 py-4">
              <p className="text-[14.5px] font-semibold leading-relaxed text-[var(--navy)]">
                Material prices move with the market, so we do not publish figures that go stale. Message us for the current price and stock position — you will get a straight answer before you commit.
              </p>
            </div>
            <a href="#contact" className="inline-flex items-center gap-1.5 font-extrabold text-[var(--royal)] hover:text-[var(--orange)]">
              Talk to us about your project <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ── Products ─────────────────────────────── */}
      <section id="products" className="bg-[var(--grey)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead kicker="Our Products" title="Materials for every stage of the build" sub="Nine essentials, stocked and ready. Tap any product to enquire on WhatsApp with the item already filled in — and confirm the current price, sizes and stock before you order." />
            <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like to make an enquiry about your building materials.")}
              target="_blank" rel="noopener noreferrer"
              className="reveal inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3 text-[14px] font-extrabold text-white transition hover:bg-[var(--orange)]">
              <MessageCircle size={16} /> General Enquiry
            </a>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {products.map((p, i) => (
              <article key={p.id} className="product-card reveal flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white" style={{ transitionDelay: `${(i % 3) * 60}ms` }}>
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--grey)]">
                  <img src={p.img} alt={p.id === "brc-mesh" ? "Rolls of BRC wire mesh in stock" : p.id === "ribbed-welded-wire-mesh" ? "Ribbed welded wire mesh sheets" : p.name} loading="lazy" className="h-full w-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-[#071D55]/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur">{p.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-[17px] font-extrabold leading-snug tracking-tight text-[var(--navy)]">{p.name}</h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[var(--muted)]">{p.desc}</p>
                  <p className="mt-3 flex items-start gap-1.5 text-[12.5px] font-bold leading-snug text-[var(--royal)]">
                    <Ruler size={14} className="mt-0.5 shrink-0 text-[var(--orange)]" />{p.hint}
                  </p>
                  <p className="mt-2 text-[12px] font-semibold text-[var(--muted)]">Price on enquiry — confirm current price &amp; stock on WhatsApp.</p>
                  <a href={waLink(`Hello S.Y. Jayeola Reinforcement Ventures, I would like to enquire about ${p.name}. Please share the current price, sizes available and stock position.`)}
                    target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${p.name} on WhatsApp`}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--navy)] px-4 py-2.5 text-[13px] font-extrabold text-[var(--navy)] transition hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-white">
                    <MessageCircle size={15} /> Enquire on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="reveal mt-8 flex flex-wrap items-center gap-2 text-[14px] font-semibold text-[var(--muted)]">
            <BadgeCheck size={17} className="shrink-0 text-[var(--orange)]" />
            Ordering several items at once? Send your full material list on WhatsApp and we will price it together.
            <a href="#quote" className="font-extrabold text-[var(--royal)] hover:text-[var(--orange)]">Or use the quote form</a>
          </p>
        </div>
      </section>

      {/* ── Services ─────────────────────────────── */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHead kicker="Our Services" title="More than a materials yard" sub="Supply, guidance and delivery — handled by one team that understands how building work actually runs." />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.title} className="product-card reveal flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white" style={{ transitionDelay: `${i * 60}ms` }}>
              <figure className="relative m-0 aspect-[16/10] overflow-hidden bg-[var(--grey)]">
                <img src={s.img} alt={s.alt} loading="lazy" className="h-full w-full object-cover" />
                <span className="font-display absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--orange)] text-[13px] font-black text-white shadow-lg">0{i + 1}</span>
                <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-[#071D55]/85 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">{s.caption}</figcaption>
              </figure>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display flex items-start gap-2.5 text-[17px] font-extrabold leading-snug tracking-tight text-[var(--navy)]">
                  <s.icon size={20} className="mt-0.5 shrink-0 text-[var(--orange)]" />{s.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--muted)]">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="reveal mt-10 grid gap-4 rounded-3xl bg-[var(--grey)] p-6 sm:grid-cols-3 sm:p-8">
          {[
            ["1", "Enquire", "Call or message us with the item, size and quantity you need."],
            ["2", "Confirm", "We confirm the current price, stock and delivery arrangement with you."],
            ["3", "Collect or receive", "Pick up from Km 16, New Road Bus-stop by Chevron — or have it delivered to your site."],
          ].map(([n, t, d]) => (
            <div key={n} className="flex gap-4">
              <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--orange)] text-[15px] font-black text-white">{n}</span>
              <span>
                <span className="font-display block font-extrabold text-[var(--navy)]">{t}</span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--muted)]">{d}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Why choose us ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-[var(--navy)]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--royal)] opacity-50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[var(--orange)] opacity-20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHead dark kicker="Why Choose Us" title="Built on reliability" sub="The reasons contractors and homeowners around Chevron and the Lekki–Epe corridor keep coming back." />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w) => (
              <article key={w.title} className="product-card reveal flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur transition hover:border-[var(--orange)]/60 hover:bg-white/[0.09]">
                <figure className="relative m-0 aspect-[16/10] overflow-hidden">
                  <img src={w.img} alt={w.alt} loading="lazy" className="h-full w-full object-cover" />
                  <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-[#071D55]/85 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">{w.caption}</figcaption>
                </figure>
                <div className="flex flex-1 flex-col p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--orange)] text-white"><w.icon size={21} /></span>
                  <h3 className="font-display mt-4 text-[17px] font-extrabold tracking-tight text-white">{w.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/70">{w.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="reveal font-display mt-12 text-center text-[13px] font-extrabold uppercase tracking-[0.3em] text-white/50">
            S.Y. Jayeola Reinforcement <span className="mx-2 text-[var(--orange)]">·</span> Building Stronger Together
          </p>
        </div>
      </section>

      {/* ── Reviews ─────────────────────────────── */}
      <section id="reviews" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHead kicker="Customer Reviews" title="What our customers say" sub="Real feedback from real customers — nothing here is written by us. Bought from us before? Leave the next review." />
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div className="reveal order-2 lg:order-1">
            <figure className="relative mb-5 overflow-hidden rounded-2xl ring-1 ring-[var(--line)]">
              <img src={brcImg} alt="Rolls of BRC wire mesh in stock" loading="lazy" className="aspect-[16/8] w-full object-cover" />
              <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-[#071D55]/85 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">BRC mesh reinforcement</figcaption>
            </figure>
            {reviews.length === 0 ? (
              <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-[#c9d4e6] bg-[var(--grey)] p-8">
                <span className="flex gap-1 text-[#c9d4e6]">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={20} />)}</span>
                <p className="font-display text-lg font-extrabold text-[var(--navy)]">No reviews yet — be the first.</p>
                <p className="text-[14.5px] leading-relaxed text-[var(--muted)]">If we have supplied your project, tell others how it went. Your review will appear here for every visitor to read.</p>
              </div>
            ) : (
              <ul className="space-y-4">
                {reviews.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-[var(--line)] bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display font-extrabold text-[var(--navy)] [overflow-wrap:anywhere]">{r.name}</p>
                      <span className="flex gap-0.5" aria-label={`Rated ${r.rating} out of 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star key={n} size={16} className={n <= r.rating ? "fill-[var(--orange)] text-[var(--orange)]" : "text-[#d5dde9]"} />
                        ))}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">{r.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <form onSubmit={submitReview} className="reveal order-1 rounded-2xl border border-[var(--line)] bg-[var(--grey)] p-6 sm:p-7 lg:order-2" aria-label="Submit a review">
            <h3 className="font-display text-lg font-extrabold tracking-tight text-[var(--navy)]">Leave a review</h3>
            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="r-name" className={labelCls}>Your name</label>
                <input id="r-name" value={rName} onChange={(e) => setRName(e.target.value)} placeholder="e.g. Adewale B." className={inputCls} autoComplete="name" />
              </div>
              <div>
                <span className={labelCls} id="r-rating-label">Your rating</span>
                <div className="flex gap-1.5" role="radiogroup" aria-labelledby="r-rating-label">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" role="radio" aria-checked={rRating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`}
                      onClick={() => setRRating(n)}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] bg-white transition hover:border-[var(--orange)]">
                      <Star size={20} className={n <= rRating ? "fill-[var(--orange)] text-[var(--orange)]" : "text-[#c9d4e6]"} />
                    </button>
                  ))}
                  {rRating > 0 && <span className="self-center pl-1 text-[13px] font-bold text-[var(--muted)]">{rRating} / 5</span>}
                </div>
              </div>
              <div>
                <label htmlFor="r-text" className={labelCls}>Your review</label>
                <textarea id="r-text" value={rText} onChange={(e) => setRText(e.target.value)} rows={4}
                  placeholder="How was the material quality, service and delivery?" className={`${inputCls} resize-none`} />
              </div>
              {rMsg && (
                <p role="status" className={`rounded-xl px-4 py-3 text-[13.5px] font-bold ${rMsg.ok ? "bg-[#e8f6ec] text-[#166534]" : "bg-[#fdecec] text-[#991b1b]"}`}>{rMsg.text}</p>
              )}
              <button type="submit" disabled={rBusy}
                className="w-full rounded-full bg-[var(--navy)] py-3.5 text-[15px] font-extrabold text-white transition hover:bg-[var(--orange)] disabled:opacity-60">
                {rBusy ? "Publishing…" : "Publish Review"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ── Quote ─────────────────────────────── */}
      <section id="quote" className="bg-[var(--grey)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div className="reveal">
              <SectionHead kicker="Request a Quote" title="Tell us what your site needs" sub="Fill in the details and continue on WhatsApp — your request arrives with everything already written out, so we can confirm the current price, stock and delivery arrangement fast." />
              <div className="mt-8 space-y-3">
                {[
                  ["1", "Tell us the product, size and quantity"],
                  ["2", "Add your delivery location"],
                  ["3", "Send it to us on WhatsApp in one tap"],
                ].map(([n, t]) => (
                  <p key={n} className="flex items-center gap-3.5 text-[15px] font-bold text-[var(--navy)]">
                    <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--navy)] text-[14px] font-black text-white">{n}</span>{t}
                  </p>
                ))}
              </div>
              <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] font-semibold text-[var(--muted)]">
                <Clock size={16} className="shrink-0 text-[var(--orange)]" /> Prefer to talk? We are open 24 hours —
                <a href="tel:+2348084363860" className="font-extrabold text-[var(--royal)] hover:text-[var(--orange)]">+234 808 436 3860</a>
              </p>
              <figure className="relative mt-8 overflow-hidden rounded-3xl shadow-lg shadow-[#071D55]/15 ring-1 ring-[var(--line)]">
                <img src={userCementImg} alt="Large stack of cement bags stored outdoors" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-[#071D55]/85 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">Cement bags in stock</figcaption>
              </figure>
            </div>

            <div className="reveal rounded-3xl border border-[var(--line)] bg-white p-6 shadow-xl shadow-[#071D55]/5 sm:p-8">
              {!qSummary ? (
                <form onSubmit={submitQuote} aria-label="Request a quote">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="q-name" className={labelCls}>Customer name *</label>
                      <input id="q-name" value={q.name} onChange={(e) => setQ({ ...q, name: e.target.value })} placeholder="Your full name" className={inputCls} autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="q-phone" className={labelCls}>Phone number *</label>
                      <input id="q-phone" type="tel" value={q.phone} onChange={(e) => setQ({ ...q, phone: e.target.value })} placeholder="e.g. 0803 000 0000" className={inputCls} autoComplete="tel" />
                    </div>
                    <div>
                      <label htmlFor="q-product" className={labelCls}>Product required *</label>
                      <select id="q-product" value={q.product} onChange={(e) => setQ({ ...q, product: e.target.value })} className={`${inputCls} ${q.product ? "" : "text-[#93a1b8]"}`}>
                        <option value="">Select a product…</option>
                        {products.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                        <option value="Other / Multiple items">Other / Multiple items</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="q-qty" className={labelCls}>Quantity *</label>
                      <input id="q-qty" value={q.quantity} onChange={(e) => setQ({ ...q, quantity: e.target.value })} placeholder="e.g. 200 lengths, 50 bags" className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="q-location" className={labelCls}>Delivery location *</label>
                      <input id="q-location" value={q.location} onChange={(e) => setQ({ ...q, location: e.target.value })} placeholder="Site address or area, e.g. Sangotedo, Ajah" className={inputCls} />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="q-info" className={labelCls}>Additional information</label>
                      <textarea id="q-info" value={q.info} onChange={(e) => setQ({ ...q, info: e.target.value })} rows={3}
                        placeholder="Sizes, specifications, timing — anything else we should know (optional)" className={`${inputCls} resize-none`} />
                    </div>
                  </div>
                  {qError && <p role="alert" className="mt-4 rounded-xl bg-[#fdecec] px-4 py-3 text-[13.5px] font-bold text-[#991b1b]">{qError}</p>}
                  <button type="submit" disabled={qBusy}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--orange)] py-4 text-[15px] font-extrabold text-white transition hover:bg-[var(--navy)] disabled:opacity-60">
                    {qBusy ? "Preparing your request…" : <>Request Quote <ArrowRight size={17} /></>}
                  </button>
                  <p className="mt-3 text-center text-[12.5px] font-semibold text-[var(--muted)]">Fields marked * are required. We confirm the current price and stock with you on WhatsApp.</p>
                </form>
              ) : (
                <div>
                  <p className="flex items-center gap-2.5">
                    <CheckCircle2 size={24} className="shrink-0 text-[var(--orange)]" />
                    <span className="font-display text-xl font-extrabold tracking-tight text-[var(--navy)]">Your quote request</span>
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--muted)]">{qNote}</p>
                  <dl className="mt-5 divide-y divide-[var(--line)] rounded-2xl bg-[var(--grey)] px-5">
                    {[
                      ["Name", qSummary.name], ["Phone", qSummary.phone], ["Product", qSummary.product],
                      ["Quantity", qSummary.quantity], ["Delivery location", qSummary.location],
                      ...(qSummary.info.trim() ? [["Additional information", qSummary.info.trim()] as [string, string]] : []),
                    ].map(([k, v]) => (
                      <div key={k} className="grid gap-0.5 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
                        <dt className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">{k}</dt>
                        <dd className="text-[14.5px] font-bold text-[var(--navy)] [overflow-wrap:anywhere]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={waLink(quoteWaText)} target="_blank" rel="noopener noreferrer"
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--navy)] py-4 text-[15px] font-extrabold text-white transition hover:bg-[var(--orange)]">
                    <MessageCircle size={18} /> Continue on WhatsApp
                  </a>
                  <button type="button" onClick={() => { setQSummary(null); setQ({ name: "", phone: "", product: "", quantity: "", location: "", info: "" }); }}
                    className="mt-3 w-full rounded-full border border-[var(--line)] py-3 text-[14px] font-extrabold text-[var(--navy)] transition hover:border-[var(--orange)] hover:text-[var(--orange)]">
                    Make another request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ─────────────────────────────── */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHead kicker="Contact Us" title="Visit, call or message us" sub="We are at Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102 — and reachable around the clock." />
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="reveal rounded-2xl border border-[var(--line)] bg-white p-6 transition hover:-translate-y-1 hover:border-[#f3c79b] hover:shadow-lg hover:shadow-[#071D55]/10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--grey)] text-[var(--royal)]"><Phone size={21} /></span>
            <h3 className="font-display mt-4 font-extrabold text-[var(--navy)]">Phone / WhatsApp</h3>
            <p className="mt-1 text-[14.5px] font-bold text-[var(--muted)]">+234 808 436 3860</p>
            <div className="mt-4 flex gap-2">
              <a href="tel:+2348084363860" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[var(--navy)] px-3 py-2 text-[12.5px] font-extrabold text-[var(--navy)] transition hover:border-[var(--orange)] hover:bg-[var(--orange)] hover:text-white">
                <Phone size={13} /> Call
              </a>
              <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like to make an enquiry.")} target="_blank" rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--navy)] px-3 py-2 text-[12.5px] font-extrabold text-white transition hover:bg-[var(--orange)]">
                <MessageCircle size={13} /> WhatsApp
              </a>
            </div>
          </div>
          <a href="mailto:Shevybanty@gmail.com" className="reveal group rounded-2xl border border-[var(--line)] bg-white p-6 transition hover:-translate-y-1 hover:border-[#f3c79b] hover:shadow-lg hover:shadow-[#071D55]/10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--grey)] text-[var(--royal)] transition group-hover:bg-[var(--orange)] group-hover:text-white"><Mail size={21} /></span>
            <h3 className="font-display mt-4 font-extrabold text-[var(--navy)]">Email</h3>
            <p className="mt-1 break-all text-[14.5px] font-bold text-[var(--muted)]">Shevybanty@gmail.com</p>
            <p className="mt-4 text-[13px] font-extrabold text-[var(--orange)]">Tap to email</p>
          </a>
          <div className="reveal rounded-2xl border border-[var(--line)] bg-white p-6 transition hover:-translate-y-1 hover:border-[#f3c79b] hover:shadow-lg hover:shadow-[#071D55]/10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--grey)] text-[var(--royal)]"><MapPin size={21} /></span>
            <h3 className="font-display mt-4 font-extrabold text-[var(--navy)]">Address</h3>
            <p className="mt-1 text-[14.5px] font-semibold leading-relaxed text-[var(--muted)]">Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102</p>
            <p className="mt-3 text-[13px] font-semibold text-[var(--muted)]">Call ahead and we will have your order ready.</p>
          </div>
          <div className="reveal rounded-2xl bg-[var(--navy)] p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#071D55]/25">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--orange)] text-white"><Clock size={21} /></span>
            <h3 className="font-display mt-4 font-extrabold text-white">Opening Hours</h3>
            <p className="mt-1 text-[14.5px] font-bold text-white/80">Open 24 hours, every day</p>
            <p className="mt-3 flex items-center gap-1.5 text-[13px] font-extrabold text-[var(--orange)]"><Truck size={15} /> Delivery available</p>
          </div>
        </div>

        {/* ── Find Us ─────────────────────────────── */}
        <div className="reveal mt-6 overflow-hidden rounded-3xl border border-[var(--line)] shadow-xl shadow-[#071D55]/5">
          <div className="grid lg:min-h-[420px] lg:grid-cols-[1fr_1.15fr]">
            <div className="relative overflow-hidden bg-[var(--navy)] p-6 text-white sm:p-9">
              <img src={warehouseImg} alt="Building materials warehouse stocked with lumber and steel" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#071D55]/95 via-[#071D55]/85 to-[#071D55]/55" />
              <span className="absolute right-4 top-4 rounded-full bg-[#071D55]/80 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur">Materials warehouse</span>
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--orange)] text-white">
                  <MapPin size={27} />
                </span>
                <h3 className="font-display mt-5 text-[clamp(1.45rem,3vw,2rem)] font-extrabold leading-tight tracking-tight">
                  Find us at New Road Bus-stop by Chevron
                </h3>
                <p className="mt-3 max-w-md text-[15px] font-semibold leading-relaxed text-white/80">
                  Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[12.5px] font-extrabold ring-1 ring-white/20">
                    <Clock size={14} className="text-[var(--orange)]" /> Open 24 Hours
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[12.5px] font-extrabold ring-1 ring-white/20">
                    <Truck size={14} className="text-[var(--orange)]" /> Delivery Available
                  </span>
                </div>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <a href="https://www.google.com/maps/search/?api=1&query=Km+16%2C+New+Road+Bus-stop+by+Chevron%2C+Lekki-Epe+Expressway%2C+Eti-Osa%2C+Lagos+105102"
                    target="_blank" rel="noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--orange)] px-6 py-3.5 text-[14px] font-extrabold text-white transition hover:bg-white hover:text-[var(--navy)]">
                    <Navigation size={16} /> Get Directions
                  </a>
                  <a href="tel:+2348084363860"
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-[14px] font-extrabold text-white transition hover:border-white hover:bg-white hover:text-[var(--navy)]">
                    <Phone size={16} /> Call
                  </a>
                  <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like directions to your location at Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102.")}
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-[14px] font-extrabold text-white transition hover:border-white hover:bg-white hover:text-[var(--navy)]">
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center bg-[var(--grey)] p-6 sm:p-9">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[var(--orange)]">Our location</p>
              <ul className="mt-4">
                <li className="rounded-2xl border border-[var(--line)] bg-white p-5">
                  <a href="https://www.google.com/maps/search/?api=1&query=Km+16%2C+New+Road+Bus-stop+by+Chevron%2C+Lekki-Epe+Expressway%2C+Eti-Osa%2C+Lagos+105102"
                    target="_blank" rel="noopener"
                    className="group flex items-start justify-between gap-4">
                    <span className="flex min-w-0 items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--grey)] text-[var(--royal)] transition group-hover:bg-[var(--orange)] group-hover:text-white">
                        <MapPin size={20} />
                      </span>
                      <span className="min-w-0">
                        <span className="font-display block font-extrabold leading-snug text-[var(--navy)] [overflow-wrap:anywhere]">
                          S.Y. Jayeola Reinforcement Ventures · New Road Bus-stop by Chevron, Lekki-Epe Expressway
                        </span>
                        <span className="mt-1 block text-[13.5px] font-semibold leading-relaxed text-[var(--muted)]">
                          Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102
                        </span>
                        <span className="mt-2 block text-[13px] font-extrabold text-[var(--orange)]">Open in Google Maps</span>
                      </span>
                    </span>
                    <ArrowUpRight size={20} className="mt-1 shrink-0 text-[var(--orange)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              </ul>
              <dl className="mt-4 grid gap-3 min-[480px]:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-5 py-4">
                  <Clock size={20} className="shrink-0 text-[var(--orange)]" />
                  <span className="leading-tight">
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--muted)]">Opening hours</dt>
                    <dd className="mt-0.5 text-[14px] font-extrabold text-[var(--navy)]">Open 24 hours</dd>
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-white px-5 py-4">
                  <Truck size={20} className="shrink-0 text-[var(--orange)]" />
                  <span className="leading-tight">
                    <dt className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--muted)]">Delivery</dt>
                    <dd className="mt-0.5 text-[14px] font-extrabold text-[var(--navy)]">Delivery available</dd>
                  </span>
                </div>
              </dl>
              <p className="mt-4 text-[13px] font-semibold text-[var(--muted)]">
                A map is not available here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────── */}
      <footer className="bg-[var(--navy)] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1.2fr] lg:px-8">
          <div>
            <a href="#home" className="block w-fit max-w-full rounded-2xl bg-white p-3" aria-label="S.Y. Jayeola Reinforcement Ventures — back to top">
              <img src={logoImg} alt={LOGO_ALT} className="w-52 max-w-full object-contain" />
            </a>
            <p className="font-display mt-5 text-[12px] font-extrabold uppercase tracking-[0.26em] text-[var(--orange)]">Building Stronger Together</p>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-white/65">
              Quality building materials and dependable service for contractors, builders and homeowners across Eti-Osa and the Lekki–Epe corridor. Open 24 hours, delivery available.
            </p>
            <a href="#" aria-label="S.Y. Jayeola Reinforcement Ventures on Facebook (link coming soon)"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-[var(--orange)] hover:bg-[var(--orange)]">
              <Facebook size={18} />
            </a>
          </div>
          <nav aria-label="Footer navigation">
            <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-white/50">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map(([label, href]) => (
                <li key={href}><a href={href} className="text-[14.5px] font-semibold text-white/80 transition hover:text-[var(--orange)]">{label}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Footer products">
            <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-white/50">Products</h3>
            <ul className="mt-4 space-y-2.5">
              {products.map((p) => (
                <li key={p.id}><a href="#products" className="text-[14.5px] font-semibold text-white/80 transition hover:text-[var(--orange)]">{p.name}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.18em] text-white/50">Contact</h3>
            <ul className="mt-4 space-y-3 text-[14.5px] font-semibold text-white/80">
              <li className="flex gap-2.5"><MapPin size={17} className="mt-0.5 shrink-0 text-[var(--orange)]" />Km 16, New Road Bus-stop by Chevron, Lekki-Epe Expressway, Eti-Osa, Lagos 105102</li>
              <li><a href="tel:+2348084363860" className="flex gap-2.5 hover:text-[var(--orange)]"><Phone size={17} className="mt-0.5 shrink-0 text-[var(--orange)]" />+234 808 436 3860</a></li>
              <li>
                <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like to make an enquiry.")} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-[var(--orange)]">
                  <MessageCircle size={17} className="mt-0.5 shrink-0 text-[var(--orange)]" />Chat on WhatsApp
                </a>
              </li>
              <li><a href="mailto:Shevybanty@gmail.com" className="flex gap-2.5 break-all hover:text-[var(--orange)]"><Mail size={17} className="mt-0.5 shrink-0 text-[var(--orange)]" />Shevybanty@gmail.com</a></li>
              <li className="flex gap-2.5"><Clock size={17} className="mt-0.5 shrink-0 text-[var(--orange)]" />Open 24 hours · Delivery available</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-5 text-[13px] font-semibold text-white/50 sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} S.Y. Jayeola Reinforcement Ventures. All rights reserved.</p>
            <p className="uppercase tracking-[0.18em]">Building Stronger Together</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a href={waLink("Hello S.Y. Jayeola Reinforcement Ventures, I would like to make an enquiry.")}
        target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[var(--orange)] py-3.5 pl-4 pr-5 text-[14px] font-extrabold text-white shadow-xl shadow-orange-900/30 transition hover:-translate-y-0.5 hover:bg-[var(--navy)]">
        <MessageCircle size={20} /> <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
