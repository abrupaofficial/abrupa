import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import abrupaLogo from "../../images/abrupa_logo.png";

function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Top ikat border reveal
      tl.fromTo(
        ".ikat-top",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, transformOrigin: "left" }
      );

      // Bottom ikat border reveal
      tl.fromTo(
        ".ikat-bottom",
        { scaleX: 0 },
        { scaleX: 1, duration: 1.1, transformOrigin: "right" },
        "-=0.8"
      );

      // Brand logo reveal
      tl.fromTo(
        ".brand-logo",
        { opacity: 0, y: 25, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2 },
        "-=0.4"
      );

      // Heritage divider reveal
      tl.fromTo(
        ".heritage-divider",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8 },
        "-=0.5"
      );

      // Opening content staggered reveal
      tl.fromTo(
        ".opening-content",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 },
        "-=0.3"
      );

      // Hero footer reveal
      tl.fromTo(
        ".hero-footer",
        { opacity: 0 },
        { opacity: 1, duration: 0.7 },
        "-=0.2"
      );

      // Floating motif animations
      gsap.to(".floating-motif-1", {
        y: -15,
        rotation: 5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      gsap.to(".floating-motif-2", {
        y: 12,
        rotation: -3,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      gsap.to(".floating-motif-3", {
        y: -8,
        rotation: 4,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      // Subtle background scale
      gsap.to(".hero-bg-pattern", {
        scale: 1.05,
        duration: 15,
        ease: "none",
      });
    }, container);

    return () => ctx.revert();
  }, { scope: container });

  return (
    <section
      ref={container}
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center bg-[#FFF8ED]"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,#fffdf8_0%,#fff7eb_75%,#f4e8d7_100%)]" />

      {/* Subtle textile texture */}
      <div
        className="hero-bg-pattern absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0px, transparent 5px, #8f2929 6px)",
        }}
      />

      {/* Floating Sambalpuri motifs */}
      <div className="floating-motif-1 absolute top-1/4 left-10 w-12 h-12 opacity-30 text-[#941F29] pointer-events-none">
        <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
          <path
            d="M16 2 L24 10 L16 18 L8 10 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="#FFF8ED"
          />
          <circle cx="16" cy="10" r="2" fill="currentColor" />
        </svg>
      </div>

      <div className="floating-motif-2 absolute bottom-1/3 right-10 w-16 h-16 opacity-20 text-[#A52630] pointer-events-none">
        <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
          <g>
            <path
              d="M16 2 L25 11 L16 20 L7 11 Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M16 14 L23 21 L16 28 L9 21 Z"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="16" cy="16" r="2" fill="currentColor" />
          </g>
        </svg>
      </div>

      <div className="floating-motif-3 absolute top-1/2 left-20 w-10 h-10 opacity-25 text-[#D4AF37] pointer-events-none">
        <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
      </div>

      {/* ================= SAMBALPURI PATTERN DEFS ================= */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <pattern id="premium-ikat" width="100" height="24" patternUnits="userSpaceOnUse">
            <rect width="100" height="24" fill="#21100F" />

            {/* Fine woven lines */}
            <path
              d="M0 2 H100 M0 22 H100"
              stroke="#A52630"
              strokeWidth="1.5"
            />

            <path
              d="M0 5 H100 M0 19 H100"
              stroke="#F8EBDD"
              strokeWidth="0.8"
            />

            {/* Sambalpuri diamonds */}
            <path
              d="M16 12 L25 3 L34 12 L25 21 Z"
              fill="#A52630"
              stroke="#F8EBDD"
              strokeWidth="1"
            />

            <path
              d="M25 7 L30 12 L25 17 L20 12 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1"
            />

            {/* Four-petal motif */}
            <g transform="translate(65 12)">
              <path
                d="M0 -8 C-4 -5 -4 -2 0 0 C4 -2 4 -5 0 -8Z"
                fill="#F8EBDD"
              />
              <path
                d="M8 0 C5 -4 2 -4 0 0 C2 4 5 4 8 0Z"
                fill="#F8EBDD"
              />
              <path
                d="M0 8 C4 5 4 2 0 0 C-4 2 -4 5 0 8Z"
                fill="#F8EBDD"
              />
              <path
                d="M-8 0 C-5 4 -2 4 0 0 C-2 -4 -5 -4 -8 0Z"
                fill="#F8EBDD"
              />
              <circle r="2" fill="#A52630" />
            </g>

            <path
              d="M90 5 L96 12 L90 19 L84 12 Z"
              fill="#A52630"
              stroke="#F8EBDD"
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
      </svg>

      {/* ================= TOP BORDER ================= */}
      <div className="ikat-top absolute top-0 left-0 w-full z-20">
        <div className="h-[21px] sm:h-[24px] border-b border-[#A52630]">
          <svg
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <rect width="1200" height="24" fill="url(#premium-ikat)" />
          </svg>
        </div>
      </div>

      {/* ================= BOTTOM BORDER ================= */}
      <div className="ikat-bottom absolute bottom-0 left-0 w-full z-20">
        <div className="h-[21px] sm:h-[24px] border-t border-[#A52630]">
          <svg
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <rect width="1200" height="24" fill="url(#premium-ikat)" />
          </svg>
        </div>
      </div>

      {/* ================= INNER FRAME ================= */}
      <div className="absolute inset-x-4 sm:inset-x-6 top-8 bottom-8 border-x border-[#A52630]/20 pointer-events-none" />

      {/* ================= MAIN CONTENT ================= */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-8 sm:px-12 py-16 sm:py-20 flex flex-col items-center text-center">

        {/* Top label */}
        <p className="opening-content text-[9px] sm:text-[10px] font-semibold tracking-[0.42em] text-[#941F29] mb-5 sm:mb-6">
          A CELEBRATION OF ODISHA
        </p>

        {/* ABRUPA LOGO */}
        <img
          src={abrupaLogo}
          alt="ABRUPA"
          className="brand-logo w-[78%] max-w-[660px] max-h-[31vh] object-contain"
        />

        {/* DIVIDER */}
        <div className="heritage-divider flex items-center gap-4 w-full max-w-[330px] my-7 sm:my-8">
          <span className="h-px flex-1 bg-[#A52630]" />

          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 shrink-0"
            fill="none"
          >
            <path
              d="M16 1 L25 10 L16 19 L7 10 Z"
              stroke="#A52630"
              strokeWidth="1.5"
            />
            <path
              d="M16 13 L25 22 L16 31 L7 22 Z"
              stroke="#A52630"
              strokeWidth="1.5"
            />
            <path
              d="M1 16 L10 7 L19 16 L10 25 Z"
              stroke="#A52630"
              strokeWidth="1.5"
            />
            <path
              d="M13 16 L22 7 L31 16 L22 25 Z"
              stroke="#A52630"
              strokeWidth="1.5"
            />
            <circle cx="16" cy="16" r="2" fill="#A52630" />
          </svg>

          <span className="h-px flex-1 bg-[#A52630]" />
        </div>

        {/* OPENING SOON */}
        <h1 className="opening-content font-serif text-[clamp(32px,5vw,58px)] font-semibold leading-tight tracking-[0.07em] text-[#941F29]">
          OPENING SOON
        </h1>

        <p className="opening-content mt-3 text-[9px] sm:text-[11px] font-medium tracking-[0.32em] text-[#813A37]">
          A NEW CHAPTER OF ODIA ELEGANCE
        </p>

        {/* DESCRIPTION */}
        <p className="opening-content max-w-lg mt-6 text-[12px] sm:text-[14px] leading-7 text-[#674B3B]">
          Bringing the timeless beauty of Odisha's traditional
          Sambalpuri sarees and handloom heritage closer to you.
        </p>

        {/* BOTTOM BRANDING */}
        <div className="hero-footer mt-8 sm:mt-10">
          <p className="text-[9px] sm:text-[10px] font-semibold tracking-[0.25em] text-[#941F29]">
            WEAVING TRADITION, CELEBRATING ELEGANCE
          </p>

          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="w-7 h-px bg-[#A52630]/50" />
            <span className="text-[#A52630] text-xs">◆</span>
            <span className="w-7 h-px bg-[#A52630]/50" />
          </div>

          <p className="text-[9px] tracking-[0.35em] text-[#8A6552] mt-3">
            ABRUPA.SHOP
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
