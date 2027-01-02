"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { gsap, registerGsap } from "@/lib/gsap";
import { BAR_SERVICES, BarServiceId, SYANE_INFO } from "@/data/syane";
import {
  DummyChatbot,
  ModeBottomSheet,
  ModernFooter,
  ModernNavbar,
  useThemeAndLang,
} from "./StudioWidgets";
import { RichSections } from "./RichSections";

const CHAPTERS = [
  { id: "ch1", label: "Signature Bar", targetProgress: 0.02 },
  { id: "ch2", label: "Standards", targetProgress: 0.28 },
  { id: "ch3", label: "Atmosphere", targetProgress: 0.50 },
  { id: "ch4", label: "Look Closer", targetProgress: 0.72 },
  { id: "ch5", label: "Reserve", targetProgress: 0.94 },
] as const;

export function SyaneExperience() {
  const [serviceId, setServiceId] = useState<BarServiceId>("hair");
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(BAR_SERVICES[0].hotspots[0].id);
  const [selectedOptionId, setSelectedOptionId] = useState<string>(BAR_SERVICES[0].options[0].id);
  const [preferredDay, setPreferredDay] = useState("Weekday (Senin – Jumat)");
  const [preferredTime, setPreferredTime] = useState("Siang (13:00 – 16:00)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const { dark, toggleDark, lang, toggleLang } = useThemeAndLang();

  // Interactive 3D tilt for Chapter 4 ("Look Closer")
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, baseRx: 0, baseRy: 0 });

  // Desktop 520vh Pinned Stage refs (scroll animation architecture from mode.calmtechpro.com)
  const runwayRef = useRef<HTMLDivElement>(null);
  const warmWashRef = useRef<HTMLDivElement>(null);
  const centerpieceRef = useRef<HTMLDivElement>(null);
  const ch1Ref = useRef<HTMLDivElement>(null);
  const ch2LeftRef = useRef<HTMLDivElement>(null);
  const ch2RightRef = useRef<HTMLDListElement>(null);
  const ch3Ref = useRef<HTMLDivElement>(null);
  const ch4Ref = useRef<HTMLDivElement>(null);
  const ch5Ref = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);

  const service = useMemo(
    () => BAR_SERVICES.find((s) => s.id === serviceId) ?? BAR_SERVICES[0],
    [serviceId]
  );

  const handleSelectService = (nextId: BarServiceId) => {
    setServiceId(nextId);
    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--syane-accent", service.accent);
    root.style.setProperty("--syane-accent-soft", service.accentSoft);
    root.style.setProperty("--syane-wash-end", service.washEnd);

    setSelectedOptionId(service.options[0].id);
    setSelectedHotspotId(service.hotspots[0].id);
    setTilt({ rx: 0, ry: 0 });

    if (centerpieceRef.current) {
      gsap.fromTo(
        centerpieceRef.current,
        { scale: 0.94, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", overwrite: "auto" }
      );
    }
  }, [service]);

  // 5-Chapter Scrubbed Pinned Stage Choreography (Desktop >= 1025px, responsive clean fallback below)
  useEffect(() => {
    registerGsap();
    const runway = runwayRef.current;
    const centerpiece = centerpieceRef.current;
    if (!runway || !centerpiece) return;

    const mm = gsap.matchMedia();

    // Desktop (>=1025px) horizontal pinned 5-chapter stage
    mm.add("(min-width: 1025px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 50, yPercent: 0, scale: 1.0, rotateZ: 0 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0,
        y: 34,
        pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });
      gsap.set(railRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.17) setActiveChapter(0);
            else if (p < 0.40) setActiveChapter(1);
            else if (p < 0.62) setActiveChapter(2);
            else if (p < 0.83) setActiveChapter(3);
            else setActiveChapter(4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.12, ease: "power2.in" }, 0.06)
        .to(railRef.current, { opacity: 1, duration: 0.08 }, 0.10)
        .to(centerpiece, { xPercent: 0, scale: 0.88, rotateZ: -1.2, duration: 0.16, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { xPercent: 46, scale: 1.07, rotateZ: 1.4, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.3, duration: 0.10 }, 0.58)
        .to(centerpiece, { xPercent: 32, scale: 1.0, rotateZ: 0, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -26, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { xPercent: -50, scale: 0.92, rotateZ: -1, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current, railRef.current], { clearProps: "all" });
      };
    });

    // Mobile & Tablet (<1025px): smooth pinned 5-chapter vertical/scale scroll choreography!
    mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(centerpiece, { xPercent: 0, yPercent: 46, scale: 0.72, rotateZ: 0, opacity: 0.95 });
      gsap.set(ch1Ref.current, { opacity: 1, y: 0, pointerEvents: "auto" });
      gsap.set([ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current], {
        opacity: 0,
        y: 26,
        pointerEvents: "none",
      });
      gsap.set(warmWashRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.17) setActiveChapter(0);
            else if (p < 0.40) setActiveChapter(1);
            else if (p < 0.62) setActiveChapter(2);
            else if (p < 0.83) setActiveChapter(3);
            else setActiveChapter(4);
          },
        },
      });

      tl.to(ch1Ref.current, { opacity: 0, y: -22, pointerEvents: "none", duration: 0.11, ease: "power2.in" }, 0.06)
        .to(centerpiece, { yPercent: -2, scale: 0.74, rotateZ: -2, duration: 0.15, ease: "power2.inOut" }, 0.08)
        .to(ch2LeftRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.18)
        .to(ch2RightRef.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.20)
        .to([ch2LeftRef.current, ch2RightRef.current], { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.36)
        .to(centerpiece, { yPercent: 4, scale: 0.96, rotateZ: 2, opacity: 0.42, duration: 0.14, ease: "power2.inOut" }, 0.37)
        .to(warmWashRef.current, { opacity: 1, duration: 0.12 }, 0.39)
        .to(ch3Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.42)
        .to(ch3Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.58)
        .to(warmWashRef.current, { opacity: 0.25, duration: 0.10 }, 0.58)
        .to(centerpiece, { yPercent: -4, scale: 0.80, rotateZ: 0, opacity: 1, duration: 0.14, ease: "power2.inOut" }, 0.59)
        .to(ch4Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.64)
        .to(ch4Ref.current, { opacity: 0, y: -20, pointerEvents: "none", duration: 0.09, ease: "power2.in" }, 0.80)
        .to(centerpiece, { yPercent: -34, scale: 0.64, opacity: 0.35, duration: 0.14, ease: "power2.inOut" }, 0.81)
        .to(ch5Ref.current, { opacity: 1, y: 0, pointerEvents: "auto", duration: 0.10, ease: "power3.out" }, 0.85)
        .to(centerpiece, { duration: 0.06 }, 0.94);

      return () => {
        tl.kill();
        gsap.set([centerpiece, ch1Ref.current, ch2LeftRef.current, ch2RightRef.current, ch3Ref.current, ch4Ref.current, ch5Ref.current, warmWashRef.current], { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  const activeHotspot =
    service.hotspots.find((h) => h.id === selectedHotspotId) ?? service.hotspots[0];
  const selectedOption =
    service.options.find((o) => o.id === selectedOptionId) ?? service.options[0];

  const whatsappBookingUrl = useMemo(() => {
    const msg = `Halo Syane Beauty Bar, saya ingin booking layanan ${service.name} — ${selectedOption.label} (${selectedOption.duration}). Pilihan jadwal: ${preferredDay}, ${preferredTime}.`;
    return `${SYANE_INFO.whatsappHref}?text=${encodeURIComponent(msg)}`;
  }, [service.name, selectedOption, preferredDay, preferredTime]);

  const jumpToChapter = (targetProgress: number) => {
    setMobileMenuOpen(false);
    const runway = runwayRef.current;
    if (!runway) return;
    const top = runway.offsetTop;
    const dist = runway.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + dist * targetProgress, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const nudgeTurn = (deltaY: number) => {
    setTilt((prev) => ({
      rx: prev.rx,
      ry: Math.max(-20, Math.min(20, prev.ry + deltaY)),
    }));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseRx: tilt.rx,
      baseRy: tilt.ry,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setTilt({
      rx: Math.max(-12, Math.min(12, dragRef.current.baseRx - dy * 0.12)),
      ry: Math.max(-20, Math.min(20, dragRef.current.baseRy + dx * 0.16)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="relative min-h-screen">
      {/* FLOATING EDITORIAL HEADER */}
      {/* MODERN FLOATING GLASS NAVBAR */}
      <ModernNavbar
        brandName={SYANE_INFO.shortName}
        locationBadge="Ruko La Fenza · Ladies-Only Bar"
        accent={service.accent}
        modes={BAR_SERVICES.map((s) => ({ id: s.id, label: s.shortName, accent: s.accent }))}
        activeModeId={service.id}
        onSelectMode={(id) => handleSelectService(id as BarServiceId)}
        onOpenMobileSheet={() => setSheetOpen(true)}
        dark={dark}
        onToggleDark={toggleDark}
        lang={lang}
        onToggleLang={toggleLang}
        ctaLabel={lang === "id" ? `Book · ${service.shortName}` : `Book · ${service.shortName}`}
        onCtaClick={() => jumpToChapter(0.94)}
      />

      {/* ================================================================= */}
      {/* UNIFIED MOBILE + DESKTOP 5-CHAPTER PINNED SCROLL STAGE            */}
      {/* ================================================================= */}
      <div id="top" ref={runwayRef} className="relative h-[460vh] lg:h-[520vh]">
        <div className="syane-stage-bg sticky top-0 h-[100svh] w-full overflow-hidden">
          <div
            ref={warmWashRef}
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(60% 75% at 64% 48%, ${service.accentSoft} 0%, transparent 72%)`,
            }}
          />

          {/* RIGHT VERTICAL CHAPTER RAIL */}
          <aside
            ref={railRef}
            aria-label="Chapters"
            className="absolute right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 lg:flex"
          >
            {CHAPTERS.map((ch, idx) => {
              const on = idx === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpToChapter(ch.targetProgress)}
                  className="group flex h-7 items-center justify-end gap-3 cursor-pointer"
                >
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                      on
                        ? "opacity-100 translate-x-0 font-semibold text-plum"
                        : "opacity-0 translate-x-1.5 text-plum-soft group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    {ch.label}
                  </span>
                  <i
                    className={`block h-2 w-2 rounded-full transition-all ${
                      on ? "scale-150 syane-accent-bg" : "bg-plum/25 group-hover:bg-plum/55"
                    }`}
                  />
                </button>
              );
            })}
          </aside>

          {/* GLIDING EDITORIAL VISUAL CENTERPIECE */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <div
              ref={centerpieceRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="pointer-events-auto relative w-[min(68vw,280px)] select-none cursor-grab active:cursor-grabbing lg:w-[min(30vw,410px)]"
              style={{ perspective: "1200px" }}
            >
              <div
                className="relative overflow-hidden rounded-[30px] border border-plum/12 bg-cream shadow-[0_32px_80px_-20px_rgba(35,20,27,0.24)] transition-transform duration-150 ease-out"
                style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    draggable={false}
                    className="h-full w-full object-cover"
                  />
                </div>

                {service.hotspots.map((spot) => {
                  const isSelected = spot.id === activeHotspot.id;
                  const showHs = activeChapter === 3;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      data-active={isSelected}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedHotspotId(spot.id);
                      }}
                      style={{
                        left: `${spot.x}%`,
                        top: `${spot.y}%`,
                        opacity: showHs ? 1 : 0,
                        visibility: showHs ? "visible" : "hidden",
                      }}
                      className="syane-hs cursor-pointer"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: isSelected ? "#FFFCFA" : service.accent }}
                      />
                      <span>{spot.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CHAPTER 1: HERO */}
          <div
            ref={ch1Ref}
            className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-[clamp(112px,15vh,168px)] lg:w-[min(45vw,640px)]"
          >
            <div className="mb-3 inline-flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-plum-soft sm:text-[11px] lg:mb-4">
              <span className="inline-flex items-center gap-1.5 font-semibold syane-accent-text">
                <ShieldCheck className="h-3.5 w-3.5" />
                Ladies-Only Sanctuary
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-current syane-accent-text" />
                {SYANE_INFO.rating} ({SYANE_INFO.reviews} Reviews)
              </span>
            </div>

            <h1 className="font-serif text-[clamp(38px,10vw,90px)] font-semibold leading-[0.92] tracking-[-0.02em] text-plum lg:text-[clamp(52px,5.8vw,90px)]">
              {service.name}
              <span className="mt-1 block font-normal italic syane-accent-text">
                {service.tagline}
              </span>
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-plum-soft sm:text-base lg:mt-5">
              {service.summary}
            </p>

            {/* Clean Beauty Bar Service Selector */}
            <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2 lg:mt-6">
              {BAR_SERVICES.map((s) => {
                const active = s.id === service.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectService(s.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:py-2 cursor-pointer ${
                      active
                        ? "border-transparent text-cream"
                        : "border-plum/15 bg-cream/80 text-plum hover:border-plum/45"
                    }`}
                    style={active ? { backgroundColor: s.accent } : undefined}
                  >
                    {s.shortName}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-4 lg:mt-7">
              <button
                type="button"
                onClick={() => jumpToChapter(0.28)}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold text-cream syane-accent-bg transition-opacity hover:opacity-90 sm:px-6 sm:py-3.5 sm:text-sm cursor-pointer"
              >
                <span>Eksplorasi {service.name}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-plum-soft sm:inline">
                Scroll ↓
              </span>
            </div>
          </div>

          {/* CHAPTER 2: 3-COLUMN SYMMETRY SPECS */}
          <div
            ref={ch2LeftRef}
            className="absolute inset-x-5 top-20 z-30 lg:inset-x-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:w-[min(29vw,430px)] lg:-translate-y-1/2"
          >
            <p className="syane-eyebrow">02 · Standar Syane</p>
            <h2 className="mt-2 font-serif text-[clamp(30px,8vw,66px)] font-semibold leading-[0.95] text-plum lg:mt-3 lg:text-[clamp(40px,4.2vw,66px)]">
              Privasi terjaga, hasil rapi tahan lama.
            </h2>
            <p className="mt-3 hidden text-base leading-relaxed text-plum-soft lg:block">{service.note}</p>
          </div>

          <dl
            ref={ch2RightRef}
            className="absolute inset-x-5 bottom-5 z-30 m-0 grid grid-cols-2 gap-x-5 rounded-2xl bg-cream/85 p-4 backdrop-blur-md lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:block lg:w-[min(21vw,310px)] lg:-translate-y-1/2 lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            {service.specs.map((sp, i) => (
              <div
                key={sp.k}
                className={`border-t border-plum/15 py-2.5 lg:py-4 ${
                  i === service.specs.length - 1 ? "lg:border-b" : ""
                }`}
              >
                <dt className="syane-spec-dt">{sp.k}</dt>
                <dd className="syane-spec-dd">{sp.v}</dd>
              </div>
            ))}
          </dl>

          {/* CHAPTER 3: ATMOSPHERE */}
          <div
            ref={ch3Ref}
            className="absolute inset-x-5 top-20 bottom-6 z-30 flex flex-col justify-between lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(38vw,560px)] lg:-translate-y-1/2"
          >
            <div>
              <p className="syane-eyebrow">03 · Ladies-Only Experience</p>
              <h2 className="mt-2 font-serif text-[clamp(36px,9vw,78px)] font-semibold leading-[0.94] text-plum lg:mt-3 lg:text-[clamp(44px,4.8vw,78px)]">
                <span className="italic syane-accent-text">{service.sensoryHeadline[0]}</span>{" "}
                <span>{service.sensoryHeadline[1]}</span>
              </h2>
            </div>
            <div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-plum sm:text-base lg:text-plum-soft">
                {service.sensoryLine}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 lg:mt-6 lg:gap-2.5">
                {service.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="inline-flex items-center gap-2 rounded-full border border-plum/15 bg-cream/85 px-3.5 py-2 text-xs font-semibold text-plum"
                  >
                    <span className="h-2.5 w-2.5 rounded-full syane-accent-bg" />
                    <span>{h.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CHAPTER 4: LOOK CLOSER */}
          <div
            ref={ch4Ref}
            className="absolute inset-x-5 top-20 bottom-5 z-30 flex flex-col justify-between pointer-events-none lg:inset-x-auto lg:bottom-auto lg:left-[clamp(24px,5.6vw,94px)] lg:top-1/2 lg:block lg:w-[min(31vw,440px)] lg:-translate-y-1/2 lg:pointer-events-auto"
          >
            <div>
              <p className="syane-eyebrow">04 · Detail Pengerjaan</p>
              <h2 className="mt-2 font-serif text-[clamp(34px,8.5vw,70px)] font-semibold leading-[0.94] text-plum lg:mt-3 lg:text-[clamp(42px,4.4vw,70px)]">
                Lihat lebih dekat.
              </h2>
              <p className="mt-3 hidden text-sm leading-relaxed text-plum-soft lg:block">
                Geser foto untuk melihat sudut detail atau klik titik putih pada visual untuk melihat
                standar pengerjaan Syane Beauty Bar.
              </p>
            </div>

            <div className="pointer-events-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-cream/90 p-1.5 shadow-sm lg:mt-5">
                <button
                  type="button"
                  aria-label="Putar kiri"
                  onClick={() => nudgeTurn(-10)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-plum text-cream lg:h-9 lg:w-9 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="px-2.5 text-xs font-semibold text-plum">Geser atau ketuk</span>
                <button
                  type="button"
                  aria-label="Putar kanan"
                  onClick={() => nudgeTurn(10)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-plum text-cream lg:h-9 lg:w-9 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 rounded-2xl border border-plum/12 bg-cream/95 p-4 lg:mt-5 lg:p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] syane-accent-text">
                  Detail Terpilih
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-plum lg:mt-1 lg:text-2xl">
                  {activeHotspot.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-plum-soft lg:text-sm">
                  {activeHotspot.detail}
                </p>
              </div>
            </div>
          </div>

          {/* CHAPTER 5: BOOKING */}
          <div
            ref={ch5Ref}
            className="absolute inset-x-4 bottom-4 z-30 lg:inset-x-auto lg:bottom-auto lg:right-[clamp(76px,7vw,120px)] lg:top-1/2 lg:w-[min(42vw,520px)] lg:-translate-y-1/2"
          >
            <div className="rounded-3xl border border-plum/12 bg-cream/95 p-5 shadow-[0_24px_60px_-20px_rgba(35,20,27,0.18)] lg:p-7">
              <p className="syane-eyebrow">05 · Reservasi Slot</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-plum">
                Booking {service.name}
              </h2>
              <p className="mt-1 text-xs text-plum-soft">{service.note}</p>

              <div className="mt-5 space-y-2">
                {service.options.map((opt) => {
                  const active = opt.id === selectedOption.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        active
                          ? "border-plum bg-alabaster"
                          : "border-plum/12 bg-cream hover:border-plum/35"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-plum">{opt.label}</div>
                        <div className="text-xs text-plum-soft">{opt.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-plum-soft">{opt.duration}</span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            active ? "border-transparent text-cream syane-accent-bg" : "border-plum/25"
                          }`}
                        >
                          {active && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <select
                  aria-label="Hari pilihan"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="w-full rounded-xl border border-plum/15 bg-alabaster px-3 py-2.5 text-xs font-semibold text-plum"
                >
                  <option>Weekday (Senin – Jumat)</option>
                  <option>Weekend (Sabtu – Minggu)</option>
                  <option>Hari Ini / Terdekat</option>
                </select>
                <select
                  aria-label="Waktu pilihan"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-plum/15 bg-alabaster px-3 py-2.5 text-xs font-semibold text-plum"
                >
                  <option>Pagi (09:00 – 12:00)</option>
                  <option>Siang (13:00 – 16:00)</option>
                  <option>Sore (16:00 – 19:00)</option>
                </select>
              </div>

              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-cream syane-accent-bg transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Booking via WhatsApp ({SYANE_INFO.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ALL 4 BEAUTY BAR SERVICES */}
      <section id="services" className="border-t border-plum/12 bg-cream py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="syane-eyebrow">Syane Beauty Bar Menu</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-plum sm:text-5xl">
                Hair, Lash &amp; Nail dalam satu ruang privat.
              </h2>
            </div>
            <p className="max-w-md text-sm text-plum-soft">
              Pilih kategori layanan di bawah untuk melihat detail teknik, estimasi durasi, dan
              langsung booking slot WhatsApp.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BAR_SERVICES.map((s) => {
              const current = s.id === service.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setServiceId(s.id);
                    window.dispatchEvent(new CustomEvent("lenis-scroll-to", { detail: 0 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all cursor-pointer ${
                    current ? "border-plum bg-alabaster" : "border-plum/12 bg-cream hover:border-plum/45"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-blush">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <span
                        className="mb-3 block h-1.5 w-10 rounded-full"
                        style={{ backgroundColor: s.accent }}
                      />
                      <h3 className="font-serif text-2xl font-semibold text-plum">{s.name}</h3>
                      <p className="mt-1 text-sm text-plum-soft">{s.tagline}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-plum/10 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-plum">
                      <span>{s.specs[1].v}</span>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        Pilih <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <RichSections
        accent={service.accent}
        businessName={SYANE_INFO.name}
        ratingLabel="4.9 ★ dari 956 ulasan pelanggan di Ruko La Fenza, Cikarang Selatan"
        trustHighlights={[
          { value: "4.9 ★", label: "956 Ulasan Terverifikasi Google" },
          { value: "100%", label: "Ladies-Only Private Beauty Bar" },
          { value: "3-in-1", label: "Hair · Lash · Nail di Satu Lokasi" },
        ]}
        menuCategories={["Hair Bar", "Lash Bar", "Nail Bar"]}
        menuItems={[
          { category: "Hair Bar", name: "Signature Haircut + Wash & Blow", duration: "60 Min", desc: "Potongan modern sesuai struktur wajah dengan styling halus & ringan.", tag: "Favorit" },
          { category: "Hair Bar", name: "Silk Hair Spa & Scalp Relax", duration: "75 Min", desc: "Perawatan nutrisi batang rambut & pijat kulit kepala di ruang tertutup khusus wanita." },
          { category: "Hair Bar", name: "Hair Coloring / Keratin Smoothing", duration: "150 Min", desc: "Warna dimensional lembut atau pelurusan natural yang menjaga kelembapan rambut." },
          { category: "Lash Bar", name: "Natural / Wispy Eyelash Extension", duration: "90–110 Min", desc: "Mapping personal sesuai bentuk kelopak, lembut dan tahan lama.", tag: "Best Seller" },
          { category: "Nail Bar", name: "Gel Manicure & Custom Nail Art", duration: "60–100 Min", desc: "Cuticle prep rapi, sheer blush, French tip, hingga cat-eye modern." },
          { category: "Nail Bar", name: "Complete Mani + Pedi Gel", duration: "110 Min", desc: "Perawatan kuku tangan & kaki sekaligus dengan alat steril." },
        ]}
        steps={[
          { num: "01", title: "Pilih Bar & Reservasi WA", desc: "Tentukan Hair, Lash, atau Nail Bar lalu konfirmasi jadwal di +62 813-1888-8109." },
          { num: "02", title: "Konsultasi di Ruang Ladies-Only", desc: "Stylist & terapis wanita membantu memilih gaya paling pas dengan kenyamanan privasi penuh." },
          { num: "03", title: "Tampil Rapi dalam 1 Kunjungan", desc: "Semua layanan kecantikan tersedia di satu alamat Ruko La Fenza, Villa Mutiara Cikarang." },
        ]}
        faqs={[
          { q: "Apakah Syane Beauty Bar khusus wanita & nyaman untuk berhijab?", a: "Ya, Syane Beauty Bar adalah Ladies-Only Beauty Bar dengan privasi terjaga sehingga sangat nyaman untuk klien berhijab." },
          { q: "Bisa menggabungkan Hair, Lash, dan Nail dalam satu hari?", a: "Bisa! Informasikan paket kombinasi saat booking via WhatsApp +62 813-1888-8109 agar kami atur urutan terapisnya." },
          { q: "Di mana lokasi lengkap Syane Beauty Bar?", a: "Ruko La Fenza, Jl. Villa Mutiara Cikarang Blok R 4 No. 21, Ciantra, Cikarang Selatan." },
        ]}
        onQuickBook={() => jumpToChapter(0.94)}
      />

      {/* LOCATION & EMBEDDED GOOGLE MAPS (Ruko La Fenza, Cikarang Selatan) */}
      <section id="location" className="syane-accent-bg py-24 text-cream">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cream/75">
              Ruko La Fenza · Cikarang Selatan
            </p>
            <h2 className="font-serif text-4xl font-semibold leading-[0.98] sm:text-5xl">
              4.9 ★ dari 956 ulasan pelanggan wanita Cikarang Selatan.
            </h2>
            <p className="text-base leading-relaxed text-cream/90">
              Syane Beauty Bar berlokasi strategis di Ruko La Fenza, Jl. Villa Mutiara Cikarang
              Blok R 4 No. 21, Ciantra. Dirancang khusus wanita agar Anda bisa menikmati sesi hair,
              lash, dan nail dengan tenang dan privat.
            </p>

            <div className="space-y-2 border-y border-cream/25 py-5 font-mono text-xs text-cream/85">
              <p>{SYANE_INFO.address}</p>
              <p>{SYANE_INFO.hours}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-plum transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp {SYANE_INFO.whatsappDisplay}</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Syane+Beauty+Bar+Ruko+La+Fenza+Cikarang+Selatan"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-5 py-3.5 text-sm font-semibold text-cream hover:border-cream"
              >
                <MapPin className="h-4 w-4" />
                <span>Buka Google Maps</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-cream/25 bg-espresso">
              <iframe
                title="Peta Lokasi Syane Beauty Bar — Ruko La Fenza, Cikarang Selatan"
                src="https://maps.google.com/maps?q=Syane+Beauty+Bar+Ruko+La+Fenza+Villa+Mutiara+Cikarang&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MODERN EDITORIAL FOOTER */}
      <ModernFooter
        brandWordmark={SYANE_INFO.shortName}
        fullName={SYANE_INFO.name}
        tagline={`${SYANE_INFO.positioning} — Hair Bar, Lash Bar & Nail Bar eksklusif khusus wanita di ${SYANE_INFO.locationShort}.`}
        address={SYANE_INFO.address}
        hours={SYANE_INFO.hours}
        ratingBadge={`${SYANE_INFO.rating} ★ · ${SYANE_INFO.reviews} Google Reviews`}
        accent={service.accent}
        modes={BAR_SERVICES.map((s) => ({ id: s.id, name: s.name, badge: s.specs[1].v }))}
        onSelectMode={(id) => handleSelectService(id as BarServiceId)}
        primaryCtaLabel={lang === "id" ? "Booking WhatsApp" : "Book via WhatsApp"}
        primaryCtaHref={whatsappBookingUrl}
        mapsHref="https://www.google.com/maps/search/?api=1&query=Syane+Beauty+Bar+Ruko+La+Fenza+Cikarang+Selatan"
        contactLabel={`${SYANE_INFO.whatsappDisplay} · ${SYANE_INFO.instagramHandle}`}
        lang={lang}
      />

      <ModeBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={lang === "id" ? "PILIH LAYANAN SYANE" : "CHOOSE YOUR BAR"}
        activeId={service.id}
        onSelect={(id) => handleSelectService(id as BarServiceId)}
        items={BAR_SERVICES.map((s) => ({
          id: s.id,
          name: s.name,
          subtitle: s.tagline,
          badge: s.specs[1].v,
          image: s.image,
          accent: s.accent,
        }))}
      />

      <DummyChatbot
        lang={lang}
        config={{
          studioName: SYANE_INFO.name,
          location: SYANE_INFO.locationShort,
          hours: SYANE_INFO.hours,
          whatsappDisplay: SYANE_INFO.whatsappDisplay,
          whatsappHref: SYANE_INFO.whatsappHref,
          accent: service.accent,
          quickPrompts: [
            { id: "Apakah khusus wanita?", en: "Is it ladies-only?" },
            { id: "Lokasi Ruko La Fenza", en: "Location & hours" },
            { id: "Booking Hair/Lash/Nail", en: "Book an appointment" },
          ],
          replyBuilder: (q, l) => {
            const s = q.toLowerCase();
            if (s.includes("wanita") || s.includes("hijab") || s.includes("ladies") || s.includes("priv")) {
              return l === "id"
                ? "Betul! Syane Beauty Bar adalah Ladies-Only Beauty Bar yang privat dan nyaman bagi klien berhijab maupun non-hijab."
                : "Yes! Syane Beauty Bar is a private ladies-only beauty bar, fully comfortable and hijab-friendly.";
            }
            if (s.includes("lokasi") || s.includes("alamat") || s.includes("location") || s.includes("jam")) {
              return l === "id"
                ? `Kami berada di ${SYANE_INFO.address}. Buka ${SYANE_INFO.hours}.`
                : `Find us at ${SYANE_INFO.address}. Open ${SYANE_INFO.hours}.`;
            }
            return l === "id"
              ? `Anda bisa booking Hair Bar, Lash Bar, atau Nail Bar langsung melalui WhatsApp ${SYANE_INFO.whatsappDisplay} (IG @syanebeautybar).`
              : `You can reserve Hair, Lash, or Nail Bar sessions directly via WhatsApp at ${SYANE_INFO.whatsappDisplay} (IG @syanebeautybar).`;
          },
        }}
      />
    </div>
  );
}
