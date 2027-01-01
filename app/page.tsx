"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    number: "01",
    name: "INCOLOAD",
    type: "4K Media & Audio Studio",
    desc: "Download YouTube videos up to 4K, Instagram Reels, and crisp MP3 or WAV audio in a retro midnight terminal.",
    href: "https://incoload.vercel.app",
    className: "incoload",
  },
  {
    number: "02",
    name: "ROAD TO SECRET WARS",
    type: "Marvel Release Tracker",
    desc: "A cinematic journey to Avengers: Secret Wars.",
    href: "https://road-to-secret-wars.vercel.app",
    className: "secret",
  },
];

function BenCamperArtwork({ withLighter = false }: { withLighter?: boolean }) {
  return (
    <g filter="url(#ben3dDepth)">
      <g className="storyWalkerLegs">
        {/* Baggy 3D Olive Cargo Pants with inner-leg occlusion & sculpted cuffs */}
        <path
          d="M788 476 L834 476 L838 566 Q825 570 813 567 L810 518 L806 567 Q794 570 783 566 Z"
          fill="url(#ben3dPants)"
        />
        {/* Inner thigh shadow seam & fabric folds */}
        <path d="M810 492 L810 520 L805 567 L813 567 Z" fill="#2d301d" opacity=".42" />
        <path d="M786 557 Q795 562 805 559 M814 559 Q825 563 836 557 M793 522 Q801 527 807 522 M814 524 Q823 529 832 522" fill="none" stroke="#313520" strokeWidth="2.2" strokeLinecap="round" opacity=".5" />
        {/* Under-shirt waist shadow cast onto pants */}
        <path d="M788 476 Q811 485 834 476 L834 484 Q811 491 788 484 Z" fill="#202414" opacity=".45" />
        {/* Sculpted 3D Side Cargo Pocket + Drop Shadow */}
        <path d="M786 504 L800 507 L800 534 L785 531 Z" fill="#222616" opacity=".32" />
        <path d="M785 503 L798 505 L798 531 L784 528 Z" fill="url(#ben3dPocket)" />
        <path d="M785 503 L798 505 L798 511 L785 509 Z" fill="#70754b" />
        <path d="M785 509 L798 511" stroke="#363a22" strokeWidth="1.6" />

        {/* 3D Chunky Black & White Sneakers */}
        {/* Left Shoe */}
        <path d="M783 566 L805 566 L806 575 Q791 578 776 575 Q773 569 783 566 Z" fill="url(#ben3dShoeDark)" />
        <path d="M783 567 Q791 564 798 567 L796 573 L782 573 Z" fill="url(#ben3dShoeWhite)" />
        <path d="M776 573 Q791 576 806 574" fill="none" stroke="#454a52" strokeWidth="1.1" opacity=".55" />
        {/* Right Shoe */}
        <path d="M813 566 L836 566 L846 573 Q848 577 834 577 L812 576 Z" fill="url(#ben3dShoeDark)" />
        <path d="M817 566 Q826 564 834 567 L838 572 L819 573 Z" fill="url(#ben3dShoeWhite)" />
        <path d="M823 566 L826 573 M829 566 L832 572" stroke="#181a1c" strokeWidth="1.8" />
        <path d="M812 574 Q829 576 846 574" fill="none" stroke="#454a52" strokeWidth="1.1" opacity=".55" />
      </g>

      <g className="storyWalkerTorso">
        {/* Right Arm (Viewer's Left) with Cylindrical 3D Shading & Soft Sculpted Hand */}
        <path
          d="M787 411 L777 431 L775 466 Q775 475 781 481 Q785 478 786 472 L786 467 L789 437 Z"
          fill="url(#ben3dLimb)"
        />
        <path d="M778 468 Q780 475 784 475" fill="none" stroke="#bd7a54" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
        <path d="M777 423 L789 431 L793 414 L786 406 Z" fill="url(#ben3dShirt)" />
        <path d="M775 423 L789 431 L787 436 L773 428 Z" fill="url(#ben3dStripe)" />

        {/* Left Arm + 3D Omnitrix (Viewer's Right) */}
        {withLighter ? (
          <g className="storyWalkerRightArm">
            <path
              d="M832 414 L848 441 L863 455"
              fill="none"
              stroke="url(#ben3dLimb)"
              strokeWidth="9.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g transform="translate(843 438) rotate(-25)">
              <rect x="-5.5" y="-7.5" width="11" height="15" rx="3.2" fill="url(#ben3dWatchBody)" />
              <rect x="-7" y="-2.5" width="14" height="5" rx="1.6" fill="url(#ben3dShoeWhite)" />
              <circle r="3.6" fill="url(#ben3dWatchDial)" />
            </g>
            <g className="storyLighter" transform="translate(866 456)">
              <rect x="-4" y="-6" width="8" height="12" rx="1.5" fill="url(#ben3dShoeWhite)" stroke="#55616e" strokeWidth=".9" />
              <rect x="-3" y="-9" width="6" height="4" rx="1" fill="#7c8a98" />
              <g className="storyLighterFlame">
                <path d="M0 -10 Q-5 -16 0 -24 Q5 -16 0 -10 Z" fill="#ff9f2e" />
                <path d="M0 -11 Q-2.5 -15 0 -19 Q2.5 -15 0 -11 Z" fill="#fff4a8" />
                <circle cx="0" cy="-16" r="10" fill="#ffd25e" opacity=".36" />
              </g>
            </g>
          </g>
        ) : (
          <g>
            <path
              d="M830 412 L844 434 L846 465 Q846 474 840 480 Q836 477 835 471 L835 466 L833 437 Z"
              fill="url(#ben3dLimb)"
            />
            {/* Chunky 3D Beveled Omnitrix Watch */}
            <g className="storyOmniWatch" transform="translate(842 453) rotate(-14)">
              <rect x="-6.5" y="-9" width="13" height="18" rx="4" fill="#101415" opacity=".32" transform="translate(-1 1)" />
              <rect x="-6" y="-9" width="12" height="18" rx="3.8" fill="url(#ben3dWatchBody)" />
              <rect x="-7.5" y="-3.2" width="15" height="6.4" rx="2" fill="url(#ben3dShoeWhite)" />
              <rect x="-5.2" y="-5.2" width="10.4" height="10.4" rx="3" fill="#1a1e20" />
              <circle r="3.9" fill="url(#ben3dWatchDial)" />
              <circle cx="-1" cy="-1" r="1.2" fill="#effff0" opacity=".9" />
            </g>
          </g>
        )}

        {/* 3D Sculpted White Ringer T-Shirt + Black Center Stripe + Underarm Shadows */}
        <path
          d="M788 405 Q811 398 834 405 L836 432 L834 477 Q811 482 788 477 L786 432 Z"
          fill="url(#ben3dShirt)"
        />
        {/* Soft cloth creases & side depth shadow */}
        <path d="M788 406 L793 432 L792 477 L788 477 L786 432 Z" fill="#8b97a4" opacity=".35" />
        <path d="M792 465 Q798 468 803 466 M820 462 Q826 460 832 458 M792 440 Q797 443 801 441" fill="none" stroke="#9aa5b0" strokeWidth="1.4" strokeLinecap="round" opacity=".6" />
        {/* Center Black Stripe with soft 3D sheen */}
        <path d="M805 404 L817 404 L818 478 Q811 480 804 478 Z" fill="url(#ben3dShirtStripe)" />
        {/* 3D Collar Ring + Cast Neck Shadow */}
        <path d="M799 402 Q811 413 823 402" fill="none" stroke="#181b1e" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M801 404 Q811 413 821 404" fill="none" stroke="#0d0f11" strokeWidth="1.4" opacity=".45" />
        {/* Left Sleeve + Black Cuff */}
        <path d="M829 406 L842 428 L831 434 L826 420 Z" fill="url(#ben3dShirt)" />
        <path d="M830 430 L841 425 L843 430 L832 435 Z" fill="url(#ben3dStripe)" />

        {/* 3D Neck + Chin Ambient Occlusion */}
        <path d="M805 393 L817 393 L818 405 Q811 407 804 405 Z" fill="url(#ben3dLimb)" />
        <path d="M805 394 Q811 402 817 394 L817 399 Q811 404 805 399 Z" fill="#9c5a37" opacity=".55" />

        {/* Rounded 3D Ear + Detailed 3D Shaded Face */}
        <ellipse cx="793" cy="381" rx="4.2" ry="5.5" fill="#d99469" />
        <ellipse cx="793" cy="381" rx="2.2" ry="3.1" fill="#b47049" opacity=".55" />
        <path
          d="M794 374 Q794 396 812 399 Q829 396 829 377 Q829 362 812 362 Q794 362 794 374 Z"
          fill="url(#ben3dFace)"
        />
        {/* Forehead Shadow from Bangs + Cheekbone Depth */}
        <path d="M795 375 Q811 369 828 375 L828 369 Q811 364 795 369 Z" fill="#a86440" opacity=".28" />
        {/* Soft Nose Bridge + Nostril Shadow */}
        <path d="M815 379 L818 385.5 L814.5 386.5" fill="none" stroke="#b6724c" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M816 385.5 Q818 387 820 385.5" fill="none" stroke="#8f5130" strokeWidth="1.1" strokeLinecap="round" />
        {/* Expressive 3D Brows, Orbital Socket, Bright Green Irises & Specular */}
        <ellipse cx="807" cy="379" rx="4.5" ry="4" fill="#c7835b" opacity=".25" />
        <ellipse cx="822" cy="379" rx="4.2" ry="3.9" fill="#c7835b" opacity=".25" />
        <path d="M801 374.5 Q807 371.5 812.5 375 M817 375 Q822.5 371.5 827.5 374" fill="none" stroke="#2c190d" strokeWidth="2.3" strokeLinecap="round" />
        <ellipse cx="807" cy="379" rx="3.7" ry="3.4" fill="#f7fafc" />
        <ellipse cx="822" cy="379" rx="3.4" ry="3.3" fill="#f7fafc" />
        <path d="M803.2 377.5 Q807 374.8 810.8 377.5 M818.5 377.5 Q822 374.8 825.5 377.5" fill="none" stroke="#1d130d" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="807.5" cy="379.2" r="2.2" fill="url(#ben3dEyeIris)" />
        <circle cx="822.3" cy="379.2" r="2.1" fill="url(#ben3dEyeIris)" />
        <circle cx="807.5" cy="379.2" r="1.05" fill="#0b0e0b" />
        <circle cx="822.3" cy="379.2" r="1.05" fill="#0b0e0b" />
        <circle cx="806.4" cy="378" r=".8" fill="#ffffff" />
        <circle cx="821.2" cy="378" r=".8" fill="#ffffff" />
        {/* Neutral Mouth + Soft Lower Lip Shadow */}
        <path d="M808 391.2 Q813 392.2 817.5 390.5" fill="none" stroke="#7d4426" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M810 393.5 Q813 394.5 816 393.5" fill="none" stroke="#c37d57" strokeWidth="1.1" strokeLinecap="round" opacity=".6" />

        {/* Volumetric 3D Spiky Brown Hair + Specular Sheen + Wind-Waving Bangs */}
        <g className="storyHairGroup">
          <path
            d="M793 379 Q790 364 800 358 L798 351 L808 355 L817 348 L820 355 Q833 358 834 374 L828 375 L825 368 L818 374 L813 367 L805 375 L800 370 L796 380 Z"
            fill="url(#ben3dHair)"
          />
          <path d="M792 383 L790 392 L798 389 Z" fill="#462815" />
          {/* Glossy 3D crown highlight */}
          <path d="M799 361 Q812 353 826 361 Q814 367 799 361 Z" fill="url(#ben3dHairSpec)" />
          <path className="storyHairStrand storyHairStrandA" d="M801 366 Q793 364 789 371 Q797 371 802 370 Z" fill="url(#ben3dHair)" />
          <path className="storyHairStrand storyHairStrandB" d="M812 357 Q807 350 799 355 Q807 359 814 359 Z" fill="#704328" />
          <path className="storyHairStrand storyHairStrandC" d="M824 367 Q833 365 836 373 Q829 373 824 372 Z" fill="url(#ben3dHair)" />
        </g>
      </g>
    </g>
  );
}

const CONTACT_EMAIL = "shivrajkumar3699@gmail.com";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [entered, setEntered] = useState(false);
  const [muted, setMuted] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState<"idle" | "to-night" | "to-day">("idle");
  const [transitionKey, setTransitionKey] = useState(0);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("shivraj-portfolio-theme");
    if (savedTheme === "night") setNightMode(true);
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("shivraj-portfolio-theme", nightMode ? "night" : "day");
  }, [nightMode]);

  const handleToggleTheme = () => {
    const nextNight = !nightMode;
    setNightMode(nextNight);
    setTransitionPhase(nextNight ? "to-night" : "to-day");
    setTransitionKey((k) => k + 1);
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      setTransitionPhase("idle");
    }, 6000);
  };

  useEffect(() => {
    const savedMuted = sessionStorage.getItem("shivraj-portfolio-muted") === "true";

    if (savedMuted) setMuted(true);
    if (audioRef.current) audioRef.current.muted = savedMuted;

    const f = () => setScrolled(scrollY > 30);
    addEventListener("scroll", f, { passive: true });

    const revealItems = document.querySelectorAll(
      ".section, .project, footer"
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("isVisible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      removeEventListener("scroll", f);
      observer.disconnect();
    };
  }, []);

  const startMelody = async () => {
    const a = audioRef.current;
    if (!a) return false;

    try {
      a.muted = false;
      a.volume = 0.32;
      a.loop = true;
      await a.play();

      setMuted(false);
      sessionStorage.setItem("shivraj-portfolio-muted", "false");
      console.log("Melody started successfully");
      return true;
    } catch (e) {
      console.error("Melody playback failed:", e);
      return false;
    }
  };

  const enterSite = async () => {
    const started = await startMelody();
    setEntered(true);
    if (!started) {
      console.warn("Melody did not start; use the speaker button to retry.");
    }
  };

  const toggleAudio = async () => {
    const a = audioRef.current;
    if (!a) return;

    try {
      if (a.paused) {
        await startMelody();
      } else {
        a.muted = !a.muted;
        setMuted(a.muted);
        sessionStorage.setItem("shivraj-portfolio-muted", String(a.muted));
      }
    } catch (e) {
      console.error("Melody playback failed:", e);
    }
  };

  const particles = Array.from({ length: 52 }, (_, i) => i);

  return (
    <main
      className={`${entered ? "siteEntered" : ""} ${nightMode ? "theme-night" : "theme-day"} ${
        transitionPhase !== "idle" ? `story-transition story-${transitionPhase}` : ""
      }`}
    >
      <audio
        ref={audioRef}
        src="/melody.mp3"
        loop
        preload="auto"
        onCanPlay={() =>
          console.log("Melody can play:", audioRef.current?.readyState)
        }
        onLoadedMetadata={() =>
          console.log("Melody metadata loaded:", audioRef.current?.duration)
        }
        onError={() =>
          console.error("Melody source error:", audioRef.current?.error)
        }
      />

      {!entered && (
        <div className="welcomeScreen dreamWelcome">
          <div className="dreamSky" aria-hidden="true" />
          <div className="dreamSun" aria-hidden="true" />
          <div className="dreamCloud dreamCloudOne" aria-hidden="true" />
          <div className="dreamCloud dreamCloudTwo" aria-hidden="true" />
          <div className="dreamMountain dreamMountainBack" aria-hidden="true" />
          <div className="dreamMountain dreamMountainFront" aria-hidden="true" />
          <div className="dreamMeadow" aria-hidden="true" />
          <div className="dreamFireflies" aria-hidden="true">
            {Array.from({ length: 34 }, (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div className="welcomeVignette" />
          <div className="welcomeGlow" />
          <div className="welcomeRing welcomeRingOne" />
          <div className="welcomeRing welcomeRingTwo" />
          <div className="welcomeParticles">
            {particles.map((i) => (
              <i
                key={i}
                style={{ "--i": i } as React.CSSProperties}
              />
            ))}
          </div>
          <div className="welcomeContent">
            <div className="welcomeKicker">A LITTLE WORLD OF IDEAS & WONDER</div>
            <div className="welcomeName">Shivraj</div>
            <div className="welcomeRule" />
            <p className="dreamWelcomeLine">made with curiosity, rooted in wonder.</p>
            <button className="enterButton" onClick={enterSite}>
              <span>Step into my world</span>
              <b>↗</b>
            </button>
            <div className="welcomeHint">Take a breath · Stay a little</div>
          </div>
        </div>
      )}

      <button
        className={muted ? "audioButton audioButtonMuted" : "audioButton"}
        onClick={toggleAudio}
        aria-label={muted ? "Play melody" : "Mute melody"}
        aria-pressed={!muted}
        title={muted ? "Play ambient melody" : "Mute ambient melody"}
      >
        <svg className="audioIcon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          {muted ? (
            <path d="m16 9 5 6m0-6-5 6" />
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </>
          )}
        </svg>
        <span className="audioButtonAura" aria-hidden="true" />
      </button>


      <button
        className={nightMode ? "themeToggle isNight" : "themeToggle"}
        type="button"
        onClick={handleToggleTheme}
        aria-label={nightMode ? "Switch to day mode" : "Switch to night mode"}
        aria-pressed={nightMode}
        title={nightMode ? "Switch to day mode" : "Switch to night mode"}
      >
        <span className="themeToggleTrack" aria-hidden="true">
          <span className="themeToggleSun">
            <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" /><path d="M12 1.8v2.1M12 20.1v2.1M4.78 4.78l1.48 1.48m11.48 11.48 1.48 1.48M1.8 12h2.1m16.2 0h2.1M4.78 19.22l1.48-1.48M17.74 6.26l1.48-1.48" /></svg>
          </span>
          <span className="themeToggleMoon">
            <svg viewBox="0 0 24 24" fill="none"><path d="M20.5 15.1A8.8 8.8 0 0 1 8.9 3.5 8.9 8.9 0 1 0 20.5 15.1Z" /></svg>
          </span>
          <span className="themeToggleKnob" />
        </span>
        <span className="themeToggleLabel">{nightMode ? "Night" : "Day"}</span>
      </button>

      <div className="noise" />
      <div className="ambientParticles">
        {particles.map((i) => (
          <i
            key={i}
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
      </div>

      <nav className={scrolled ? "nav navScrolled" : "nav"}>
        <a className="brand" href="#top">
          S<span>.</span>
        </a>
        <div className="navLinks">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a className="navCta" href="#contact">
            Let&apos;s talk <span>↗</span>
          </a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="dreamHeroLandscape" aria-hidden="true">
          <div className="dreamHeroSun" />
          <div className="dreamHeroCloud dreamHeroCloudOne" />
          <div className="dreamHeroCloud dreamHeroCloudTwo" />
          <div className="dreamHeroRange dreamHeroRangeBack" />
          <div className="dreamHeroRange dreamHeroRangeFront" />
          <div className="dreamHeroField" />
          <div className="dreamHeroGlow" />
        </div>

        <svg className="storyLandscape" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" role="img" aria-label={nightMode ? "A moonlit mountain campsite with flying owls" : "A sunny hand-drawn mountain landscape with birds and a camper"}>
          <defs>
            <linearGradient id="storyDaySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#168be5"/><stop offset="43%" stopColor="#61c4f4"/><stop offset="76%" stopColor="#b8e6ff"/><stop offset="100%" stopColor="#ffe0b1"/></linearGradient>
            <linearGradient id="storyNightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#02091e"/><stop offset="38%" stopColor="#081b43"/><stop offset="72%" stopColor="#17345f"/><stop offset="100%" stopColor="#304e70"/></linearGradient>
            <linearGradient id="storyFarMountain" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a9d2c5"/><stop offset="100%" stopColor="#6b9d9a"/></linearGradient>
            <linearGradient id="storyNearMountain" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0%" stopColor="#5b9c85"/><stop offset="100%" stopColor="#306b5a"/></linearGradient>
            <linearGradient id="storyPlateau" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b2d87c"/><stop offset="42%" stopColor="#6da75c"/><stop offset="100%" stopColor="#315c49"/></linearGradient><linearGradient id="storyLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#b3e8f5" stopOpacity=".82"/><stop offset="100%" stopColor="#2787b4" stopOpacity=".16"/></linearGradient><linearGradient id="storyTentCanvas" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff0bd"/><stop offset="55%" stopColor="#e7bd78"/><stop offset="100%" stopColor="#b67a47"/></linearGradient><linearGradient id="storyTentWarm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ffdb8a" stopOpacity=".9"/><stop offset="100%" stopColor="#f47a27" stopOpacity=".15"/></linearGradient>
            <radialGradient id="storyMoonGlow"><stop offset="0%" stopColor="#fffdf0" stopOpacity=".9"/><stop offset="45%" stopColor="#d8e8ff" stopOpacity=".25"/><stop offset="100%" stopColor="#a8c7ff" stopOpacity="0"/></radialGradient>
            <radialGradient id="storySunCorona"><stop offset="0%" stopColor="#fff8ba" stopOpacity=".85"/><stop offset="45%" stopColor="#ffe57f" stopOpacity=".3"/><stop offset="100%" stopColor="#ffd257" stopOpacity="0"/></radialGradient>
            <radialGradient id="storyFireGlow"><stop offset="0%" stopColor="#ffb34f" stopOpacity=".75"/><stop offset="100%" stopColor="#ff782f" stopOpacity="0"/></radialGradient>
            <linearGradient id="storyShootGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#ffffff" stopOpacity=".82"/><stop offset="35%" stopColor="#e2efff" stopOpacity=".46"/><stop offset="75%" stopColor="#b5d6ff" stopOpacity=".16"/><stop offset="100%" stopColor="#8ec0ff" stopOpacity="0"/></linearGradient>
            <filter id="shootStarGlow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4.5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <filter id="shootTrailGlow" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="2.2" result="tblur"/><feMerge><feMergeNode in="tblur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            {/* 3D Volumetric Character PBR-style Gradients & Depth Shadow */}
            <radialGradient id="ben3dFace" cx="68%" cy="32%" r="68%"><stop offset="0%" stopColor="#fce0c5"/><stop offset="55%" stopColor="#eeb588"/><stop offset="100%" stopColor="#b9754f"/></radialGradient>
            <linearGradient id="ben3dLimb" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f9d4b2"/><stop offset="55%" stopColor="#e8ab7f"/><stop offset="100%" stopColor="#b7724d"/></linearGradient>
            <radialGradient id="ben3dHair" cx="62%" cy="24%" r="72%"><stop offset="0%" stopColor="#8e5838"/><stop offset="55%" stopColor="#5c361e"/><stop offset="100%" stopColor="#2e190c"/></radialGradient>
            <linearGradient id="ben3dHairSpec" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c48a62" stopOpacity=".7"/><stop offset="100%" stopColor="#8e5838" stopOpacity="0"/></linearGradient>
            <linearGradient id="ben3dShirt" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff"/><stop offset="58%" stopColor="#e9eef2"/><stop offset="100%" stopColor="#9da9b5"/></linearGradient>
            <linearGradient id="ben3dShirtStripe" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3c4249"/><stop offset="55%" stopColor="#16191c"/><stop offset="100%" stopColor="#070809"/></linearGradient>
            <linearGradient id="ben3dPants" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c8254"/><stop offset="52%" stopColor="#595e3a"/><stop offset="100%" stopColor="#31351f"/></linearGradient>
            <linearGradient id="ben3dPocket" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6c7148"/><stop offset="100%" stopColor="#3d4128"/></linearGradient>
            <linearGradient id="ben3dWatchBody" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#545d63"/><stop offset="60%" stopColor="#252a2d"/><stop offset="100%" stopColor="#111314"/></linearGradient>
            <radialGradient id="ben3dWatchDial" cx="38%" cy="35%" r="65%"><stop offset="0%" stopColor="#ccffb0"/><stop offset="45%" stopColor="#58ee2e"/><stop offset="100%" stopColor="#19780c"/></radialGradient>
            <linearGradient id="ben3dShoeWhite" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#ffffff"/><stop offset="100%" stopColor="#b5bec7"/></linearGradient>
            <linearGradient id="ben3dShoeDark" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#424850"/><stop offset="55%" stopColor="#1c1f22"/><stop offset="100%" stopColor="#0b0c0e"/></linearGradient>
            <radialGradient id="ben3dEyeIris" cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#85f55e"/><stop offset="60%" stopColor="#42b82a"/><stop offset="100%" stopColor="#1b5911"/></radialGradient>
            <filter id="ben3dDepth" x="-18%" y="-18%" width="136%" height="136%"><feDropShadow dx="-2" dy="4" stdDeviation="2.6" floodColor="#091b14" floodOpacity=".36"/></filter>
          </defs>
          <g className="storyDayLayer">
            <rect width="1440" height="620" fill="url(#storyDaySky)"/>
            <g className="storySunRig">
              <circle cx="1130" cy="110" r="126" fill="url(#storySunCorona)" className="storySunHalo"/>
              <g className="storySunRaysSpin">
                {Array.from({length:12},(_,i)=>(
                  <path key={`p-${i}`} className="storySunRayPrimary" d="M1130 46 L1126 24 L1130 14 L1134 24 Z" fill="#fff2ad" opacity=".82" transform={`rotate(${i*30} 1130 110)`}/>
                ))}
                {Array.from({length:12},(_,i)=>(
                  <path key={`s-${i}`} className="storySunRaySecondary" d="M1130 48 L1128 33 L1130 27 L1132 33 Z" fill="#ffe688" opacity=".55" transform={`rotate(${i*30+15} 1130 110)`}/>
                ))}
              </g>
              <circle cx="1130" cy="110" r="52" fill="#ffe885" stroke="#ffcf57" strokeWidth="3.5" className="storySunDisc"/>
            </g>
            <g className="storyDayClouds" fill="#fff7e8" opacity=".76"><path d="M-40 171c-7-30 17-51 46-45 15-37 67-43 91-7 36-8 62 20 48 52H-40Z"/><path d="M120 154c-5-22 12-39 34-36 10-29 53-33 70-5 30-6 48 21 36 43H120Z"/><path d="M420 95c-4-17 10-31 28-28 9-24 42-27 56-4 24-5 39 17 29 32H420Z"/><path d="M1110 218c-6-23 12-39 35-35 11-29 51-32 68-5 30-6 48 20 37 40H1110Z" opacity=".52"/></g>
          </g>
          <g className="storyNightLayer">
            <rect width="1440" height="620" fill="url(#storyNightSky)"/>
            <g className="storyMilkyWay" fill="#d9e8ff" opacity=".22">{Array.from({length:40},(_,i)=><circle key={i} cx={(i*89+170)%1430} cy={(i*47+28)%320} r={i%5===0?2:0.9}/>)}</g>
            {Array.from({length: 64}, (_, i) => (
              <circle key={i} className="storyStar" cx={(i * 197 + 43) % 1430 + 5} cy={(i * 71 + 19) % 290 + 8} r={i % 7 === 0 ? 2.1 : 1.15} style={{ "--i": i } as React.CSSProperties} />
            ))}
            <g className="storyMoonRig">
              <circle cx="1128" cy="112" r="150" fill="url(#storyMoonGlow)" className="storyMoonAura"/>
              <circle cx="1128" cy="112" r="53" fill="#f3f5ff" className="storyMoonDisc"/>
              <g fill="#a9c8ff" opacity=".5"><circle cx="1110" cy="91" r="8"/><circle cx="1144" cy="124" r="12"/><circle cx="1139" cy="82" r="5"/><circle cx="1097" cy="127" r="4"/><circle cx="1161" cy="101" r="6"/><circle cx="1118" cy="145" r="3"/><circle cx="1089" cy="103" r="4"/></g>
            </g>
            <g className="storyShootingStarWrap" aria-hidden="true">
              <g className="storyShootingStar">
                <path d="M0 -2.6 L195 0 L0 2.6 Z" fill="url(#storyShootGrad)" opacity=".72" filter="url(#shootTrailGlow)" className="storyShootTrail"/>
                <g filter="url(#shootStarGlow)">
                  <circle cx="0" cy="0" r="9.5" fill="#ffffff" opacity=".46" className="storyShootGlow"/>
                  <path d="M0 -11 L2.4 -2.4 L11 0 L2.4 2.4 L0 11 L-2.4 2.4 L-11 0 L-2.4 -2.4 Z" fill="#ffffff"/>
                  <circle cx="0" cy="0" r="4.2" fill="#ffffff" className="storyShootCore"/>
                </g>
              </g>
            </g>
          </g>
          <g className="storyMountains">
            <path d="M0 440 115 300 180 350 322 145 455 335 560 220 692 366 818 190 972 356 1095 245 1240 363 1360 285 1440 344V620H0Z" fill="url(#storyFarMountain)" stroke="#568d84" strokeWidth="4" strokeLinejoin="round"/><path d="m0 440 115-140 65 50 142-205 133 190 105-115 132 146 126-176 154 166 123-111 145 118 120-78 80 59-125-19-85-43-121 31-112-21-106 41-111-19-96 33-94-15-111 31-87-6-111 41Z" fill="#eaf6ff" opacity=".46"/><path d="m275 194 47-49 45 65-39-18-22 11-14-15-16 13ZM772 239l46-49 47 55-37-12-21 12-18-11-17 10ZM1055 279l40-34 44 52-35-14-20 12-13-11-16 8Z" fill="#f5fbff" opacity=".92"/>
            <path d="m220 248 102-103 78 111-51-25-30 12-24-25-25 22Z" fill="#e9f4e6" opacity=".9"/>
            <path d="m720 293 98-103 93 109-50-20-34 15-29-25-29 21Z" fill="#e8f2e5" opacity=".85"/>
            <path d="M0 490 145 377 250 424 400 294 540 445 670 345 800 455 940 327 1070 444 1190 362 1320 435 1440 390V620H0Z" fill="url(#storyNearMountain)" stroke="#397963" strokeWidth="4" strokeLinejoin="round"/><path d="m365 329 35-35 47 50-35-17-22 12-25-10ZM632 383l38-38 42 49-33-15-21 12-26-8ZM902 366l38-39 47 53-37-17-23 10-25-7Z" fill="#d9f1e8" opacity=".82"/><path d="M0 493 145 377 205 403 145 396 76 455 0 515ZM540 445l130-100 74 85-80-48-63 35-61 28ZM1070 444l120-82 79 73-78-45-51 26-70 28Z" fill="#183f47" opacity=".25"/>
            <path d="M0 514Q190 464 365 504T735 493T1100 494T1440 474V620H0Z" fill="#477d5c"/><path d="M0 515Q165 493 295 518T590 528Q745 514 855 531T1150 513T1440 496V620H0Z" fill="url(#storyLake)" opacity=".76"/><path d="M80 550Q260 528 402 549T690 549" fill="none" stroke="#d9f5ff" strokeWidth="3" opacity=".5"/><path d="M40 574Q240 555 365 574M510 560q88-11 154 0" fill="none" stroke="#c8f2ff" strokeWidth="2" opacity=".3"/>
          </g>
          <g className="storyPlateauLand">
            <path d="M560 510Q690 466 820 488T1050 465Q1230 454 1440 492V620H490Q540 568 560 510Z" fill="url(#storyPlateau)" stroke="#356c4c" strokeWidth="4"/><path d="M525 575Q680 533 842 548T1160 529T1440 542V620H500Z" fill="#254f43" opacity=".3"/><g className="storyPines" fill="#244d43" stroke="#173b35" strokeWidth="2"><path d="m1250 503 28-83 28 83h-18l25 30h-70l25-30Z"/><path d="m1310 522 20-61 22 61h-14l20 22h-54l20-22Z"/><path d="m1370 513 25-75 26 75h-16l22 26h-62l22-26Z"/></g>
            <path d="M575 525Q780 488 950 511T1440 516" fill="none" stroke="#b5d69a" strokeWidth="4" strokeLinecap="round" opacity=".7"/>
            <g className="storyGrass" stroke="#d4e8a7" strokeWidth="3" strokeLinecap="round"><path d="m650 570 5-13m-5 13-8-8M720 594l2-14m0 14 9-9M1320 557l5-13m-5 13-8-8M1400 590l3-12"/></g>
          </g>
          <g className="storyBirds">
            <g className="storyBirdSlot storyBirdSlotOne">
              <g transform="translate(395 206)">
                <g className="storyDayBird storyBirdOne">
                  <g className="birdWingBack"><path d="M6 -2 C13 -22, 27 -24, 34 -10 C24 -8, 16 -4, 11 0 Z" fill="#f58a76" stroke="#7e373c" strokeWidth="2.2" strokeLinejoin="round"/></g>
                  <path d="M18 3 L38 7 L31 11 L16 6 Z" fill="#b83838" stroke="#7e373c" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M-12 0 C-4 -7, 10 -6, 22 2 C13 8, -2 7, -12 0 Z" fill="#df514f" stroke="#7e373c" strokeWidth="2.4" strokeLinejoin="round"/>
                  <path d="M-12 0 L-20 3 L-11 4 Z" fill="#f2a746" stroke="#7e373c" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="-7" cy="0" r="1.4" fill="#1e1b18"/>
                  <g className="birdWingFront"><path d="M2 0 C9 -24, 26 -26, 31 -7 C21 -5, 13 -1, 7 3 Z" fill="#ef625b" stroke="#7e373c" strokeWidth="2.4" strokeLinejoin="round"/></g>
                </g>
              </g>
            </g>
            <g className="storyBirdSlot storyBirdSlotTwo">
              <g transform="translate(486 160) scale(.84)">
                <g className="storyDayBird storyBirdTwo">
                  <g className="birdWingBack"><path d="M6 -2 C13 -22, 27 -24, 34 -10 C24 -8, 16 -4, 11 0 Z" fill="#82ccf5" stroke="#244e87" strokeWidth="2.2" strokeLinejoin="round"/></g>
                  <path d="M18 3 L38 7 L31 11 L16 6 Z" fill="#235aa2" stroke="#244e87" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M-12 0 C-4 -7, 10 -6, 22 2 C13 8, -2 7, -12 0 Z" fill="#3279ce" stroke="#244e87" strokeWidth="2.4" strokeLinejoin="round"/>
                  <path d="M-12 0 L-20 3 L-11 4 Z" fill="#f2b84b" stroke="#244e87" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="-7" cy="0" r="1.4" fill="#162135"/>
                  <g className="birdWingFront"><path d="M2 0 C9 -24, 26 -26, 31 -7 C21 -5, 13 -1, 7 3 Z" fill="#529ee5" stroke="#244e87" strokeWidth="2.4" strokeLinejoin="round"/></g>
                </g>
              </g>
            </g>
            <g className="storyBirdSlot storyBirdSlotThree">
              <g transform="translate(550 226) scale(.72)">
                <g className="storyDayBird storyBirdThree">
                  <g className="birdWingBack"><path d="M6 -2 C13 -22, 27 -24, 34 -10 C24 -8, 16 -4, 11 0 Z" fill="#ffe58c" stroke="#946226" strokeWidth="2.2" strokeLinejoin="round"/></g>
                  <path d="M18 3 L38 7 L31 11 L16 6 Z" fill="#cf8a25" stroke="#946226" strokeWidth="2" strokeLinejoin="round"/>
                  <path d="M-12 0 C-4 -7, 10 -6, 22 2 C13 8, -2 7, -12 0 Z" fill="#e9a73b" stroke="#946226" strokeWidth="2.4" strokeLinejoin="round"/>
                  <path d="M-12 0 L-20 3 L-11 4 Z" fill="#f6c95d" stroke="#946226" strokeWidth="1.5" strokeLinejoin="round"/>
                  <circle cx="-7" cy="0" r="1.4" fill="#3a2812"/>
                  <g className="birdWingFront"><path d="M2 0 C9 -24, 26 -26, 31 -7 C21 -5, 13 -1, 7 3 Z" fill="#f8c24e" stroke="#946226" strokeWidth="2.4" strokeLinejoin="round"/></g>
                </g>
              </g>
            </g>
            <g className="storyOwls">
              <g className="storyOwlSlot storyOwlSlotOne">
                <g transform="translate(382 188)">
                  <g className="storyOwl storyOwlOne">
                    <g className="owlWingLeft"><path d="M-16 0 C-36 -18, -56 -12, -52 8 C-39 14, -25 12, -16 8 Z" fill="#594561" stroke="#1c1934" strokeWidth="2.5" strokeLinejoin="round"/><path d="M-24 2 L-45 2 M-23 7 L-42 9" stroke="#857091" strokeWidth="1.8" strokeLinecap="round"/></g>
                    <g className="owlWingRight"><path d="M16 0 C36 -18, 56 -12, 52 8 C39 14, 25 12, 16 8 Z" fill="#594561" stroke="#1c1934" strokeWidth="2.5" strokeLinejoin="round"/><path d="M24 2 L45 2 M23 7 L42 9" stroke="#857091" strokeWidth="1.8" strokeLinecap="round"/></g>
                    <path d="M-10 20 L-6 33 L0 26 L6 33 L10 20 Z" fill="#4f3c56" stroke="#1c1934" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M-18-11-23-27-7-19Q0-23 7-19L23-27 18-9Q29 7 17 21Q0 34-17 21Q-29 7-18-11Z" fill="#66506c" stroke="#1c1934" strokeWidth="3"/>
                    <ellipse cx="0" cy="14" rx="10" ry="9" fill="#7d6683" opacity=".45"/>
                    <ellipse cx="-9" cy="2" rx="7" ry="8" fill="#f58d39"/><ellipse cx="9" cy="2" rx="7" ry="8" fill="#f58d39"/>
                    <circle cx="-9" cy="2" r="3.8" fill="#080b17"/><circle cx="9" cy="2" r="3.8" fill="#080b17"/>
                    <circle cx="-10.5" cy=".5" r="1.1" fill="#fff7e2"/><circle cx="7.5" cy=".5" r="1.1" fill="#fff7e2"/>
                    <path d="m-4 12 4 5 4-5" fill="#f3b55b"/>
                  </g>
                </g>
              </g>
              <g className="storyOwlSlot storyOwlSlotTwo">
                <g transform="translate(490 144) scale(.74)">
                  <g className="storyOwl storyOwlTwo">
                    <g className="owlWingLeft"><path d="M-16 0 C-36 -18, -56 -12, -52 8 C-39 14, -25 12, -16 8 Z" fill="#445873" stroke="#1c1934" strokeWidth="2.5" strokeLinejoin="round"/><path d="M-24 2 L-45 2 M-23 7 L-42 9" stroke="#6f87a6" strokeWidth="1.8" strokeLinecap="round"/></g>
                    <g className="owlWingRight"><path d="M16 0 C36 -18, 56 -12, 52 8 C39 14, 25 12, 16 8 Z" fill="#445873" stroke="#1c1934" strokeWidth="2.5" strokeLinejoin="round"/><path d="M24 2 L45 2 M23 7 L42 9" stroke="#6f87a6" strokeWidth="1.8" strokeLinecap="round"/></g>
                    <path d="M-10 20 L-6 33 L0 26 L6 33 L10 20 Z" fill="#3a4c63" stroke="#1c1934" strokeWidth="2" strokeLinejoin="round"/>
                    <path d="M-18-11-23-27-7-19Q0-23 7-19L23-27 18-9Q29 7 17 21Q0 34-17 21Q-29 7-18-11Z" fill="#4d627f" stroke="#1c1934" strokeWidth="3"/>
                    <ellipse cx="0" cy="14" rx="10" ry="9" fill="#687e9e" opacity=".42"/>
                    <ellipse cx="-9" cy="2" rx="7" ry="8" fill="#ff9a36"/><ellipse cx="9" cy="2" rx="7" ry="8" fill="#ff9a36"/>
                    <circle cx="-9" cy="2" r="3.8" fill="#080b17"/><circle cx="9" cy="2" r="3.8" fill="#080b17"/>
                    <circle cx="-10.5" cy=".5" r="1.1" fill="#fff7e2"/><circle cx="7.5" cy=".5" r="1.1" fill="#fff7e2"/>
                    <path d="m-4 12 4 5 4-5" fill="#f3b55b"/>
                  </g>
                </g>
              </g>
            </g>
          </g>
          <g className="storyCamp">
            <g className="storyTent">
              {/* Taut triangular canvas with visible ridge, stitched seams, stakes and a believable dark entrance. */}
              <ellipse cx="1112" cy="551" rx="123" ry="9" fill="#142d2a" opacity=".3"/>
              <path d="M1001 550 1113 378 1226 550Z" fill="url(#storyTentCanvas)" stroke="#59412e" strokeWidth="5" strokeLinejoin="round"/>
              <path d="M1113 378 1104 550 1001 550Z" fill="#fff3cf" opacity=".46"/>
              <path d="M1113 389 1208 541 1113 541Z" fill="#c18b52" opacity=".38"/>
              <path d="M1113 381 1113 550" stroke="#785438" strokeWidth="4" strokeLinecap="round"/>
              <path d="M1113 390 1012 541M1120 397 1216 541" fill="none" stroke="#fff4d7" strokeWidth="2.5" opacity=".78"/>
              <path d="M1030 512 1077 439M1045 526 1086 463M1184 514 1147 455" fill="none" stroke="#c18a53" strokeWidth="2" opacity=".58"/>
              <path d="M1080 550 1113 466 1150 550Z" fill="#382b24" stroke="#63462f" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M1090 550 1113 485 1139 550Z" fill="#101b27"/>
              <path d="M1113 467 1113 550" stroke="#94704d" strokeWidth="2" opacity=".8"/>
              <path d="M1004 548 1113 378 1224 548" fill="none" stroke="#fff0c6" strokeWidth="3" strokeLinecap="round"/>
              <path d="M1002 550 987 556M1225 550l15 6" stroke="#766044" strokeWidth="3" strokeLinecap="round"/>
              <path d="M1110 390 1116 390" stroke="#fff9e5" strokeWidth="4" strokeLinecap="round"/>
              <g className="storySleeper" aria-hidden="true">
                {/* Only a soft sleeping silhouette is visible through the tent fabric at night. */}
                <ellipse cx="1115" cy="537" rx="39" ry="6" fill="#080f1b" opacity=".45"/>
                <path d="M1080 529Q1086 516 1104 517L1126 520Q1140 524 1147 535L1137 541 1088 540Z" fill="#101522" opacity=".96"/>
                <circle cx="1090" cy="518" r="10" fill="#0a101c"/>
                <path d="M1083 513Q1085 505 1094 508L1100 515 1092 522 1084 520Z" fill="#070d18"/>
                <path d="M1117 524 1134 528 1141 536 1128 537 1114 531Z" fill="#0a111d"/>
                <path d="M1097 526 1109 532 1119 531" fill="none" stroke="#273044" strokeWidth="2.5" strokeLinecap="round" opacity=".8"/>
              </g>
              <g className="storyZzz" aria-hidden="true"><text x="1104" y="512">Z</text><text x="1110" y="512">z</text><text x="1106" y="512">z</text></g>
            </g>

            <g className="storyCamper">
              <ellipse cx="815" cy="574" rx="48" ry="8" fill="#102b25" opacity=".48" className="storyCamperCastShadow"/>
              <BenCamperArtwork />
              <g className="storyLimeBag">
                <ellipse cx="864" cy="572" rx="28" ry="5" fill="#142b24" opacity=".4"/>
                <path d="M844 535Q844 529 851 527L874 527Q881 530 882 539L884 565Q883 570 877 571L850 571Q844 569 844 563Z" fill="#b5d934" stroke="#5d7620" strokeWidth="3" strokeLinejoin="round"/>
                <path d="M850 534Q862 526 875 534" fill="none" stroke="#e4f68b" strokeWidth="3" strokeLinecap="round"/>
                <path d="M850 542 878 542 878 557 850 557Z" fill="#9bc42b" stroke="#6b8724" strokeWidth="2.5" strokeLinejoin="round"/>
                <path d="M854 546 874 546M854 551 870 551" stroke="#d9ef77" strokeWidth="2" strokeLinecap="round"/>
                <rect x="860" y="557" width="8" height="5" rx="1.5" fill="#4d6123"/>
                <path d="M846 541 841 549 843 560M880 541l5 8-2 10" fill="none" stroke="#758e28" strokeWidth="2.5" strokeLinecap="round"/>
              </g>
            </g>

            {/* Animated actor visible only during Day<->Night 6s transitions */}
            {transitionPhase !== "idle" && (
              <g key={`tx-${transitionKey}`} className="storyTransitionStage" aria-hidden="true">
                <g className="storyTransitionWalker">
                  <ellipse cx="815" cy="574" rx="34" ry="7" fill="#102b25" opacity=".46" className="storyWalkerShadow"/>
                  <BenCamperArtwork withLighter={true} />
                </g>
                <g className="storyMorningGust">
                  <path d="M875 548 Q935 538 1005 550" fill="none" stroke="#d9f4ff" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M895 562 Q955 554 1025 564" fill="none" stroke="#eefaff" strokeWidth="2.2" strokeLinecap="round"/>
                </g>
              </g>
            )}

            <g className="storyFire">
              <ellipse cx="978" cy="571" rx="108" ry="76" fill="url(#storyFireGlow)" className="storyFireLight"/><ellipse cx="978" cy="584" rx="57" ry="15" fill="#ffb95b" opacity=".2"/>
              <g className="storyFireFlames">
                <path d="M948 580q-20-26 2-48 1 18 14 23-5-34 22-55 1 28 13 40 14 15-1 40Z" fill="#ff7426" stroke="#d94e25" strokeWidth="3" className="storyFlame storyFlameA"/>
                <path d="M962 580q-9-20 8-34 2 14 10 17 10 7 2 17Z" fill="#ffe27b" className="storyFlame storyFlameB"/>
                <path d="M971 580q-4-11 5-19 2 8 6 11 5 4 1 8Z" fill="#fff9cf" className="storyFlame storyFlameC"/>
              </g>
              <path d="m943 585 57-13m-49-4 45 19" stroke="#644438" strokeWidth="8" strokeLinecap="round"/>
              <circle cx="950" cy="548" r="3" fill="#ffcf6c" className="storyEmber storyEmberOne"/>
              <circle cx="1000" cy="535" r="2.5" fill="#ffcf6c" className="storyEmber storyEmberTwo"/>
              <circle cx="976" cy="542" r="2.2" fill="#ffe48f" className="storyEmber storyEmberThree"/>
            </g>
            <g className="storyAshes" aria-hidden="true">
              <ellipse cx="978" cy="581" rx="48" ry="9" fill="#c7c0a9" opacity=".75"/>
              <ellipse cx="979" cy="579" rx="31" ry="5" fill="#77796f" opacity=".72"/>
              <path d="m941 579 29-10 20 8 21-5 12 8-26 5-22-3-18 2Z" fill="#514b43" stroke="#6f665b" strokeWidth="2" strokeLinejoin="round"/>
              <path d="m948 574 25-12 20 5 13-5 10 7-22 5-19-3-16 5Z" fill="#76543d" stroke="#493b31" strokeWidth="3" strokeLinejoin="round"/>
              <path d="m952 570 17-7m16 8 18-6" stroke="#b28a60" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="959" cy="580" r="2.5" fill="#d8d2c1" opacity=".8"/>
              <circle cx="990" cy="582" r="2" fill="#e0dac8" opacity=".8"/>
              <circle cx="1002" cy="576" r="1.5" fill="#d8d2c1" opacity=".8"/>
              <g className="storyAshWind">
                <circle className="storyAshParticle storyAshP1" cx="964" cy="573" r="2.3" fill="#dcd6c4"/>
                <circle className="storyAshParticle storyAshP2" cx="978" cy="571" r="1.8" fill="#c9c3b1"/>
                <circle className="storyAshParticle storyAshP3" cx="991" cy="574" r="2.1" fill="#e6e0cf"/>
                <circle className="storyAshParticle storyAshP4" cx="970" cy="568" r="1.5" fill="#b7b1a0"/>
                <circle className="storyAshParticle storyAshP5" cx="985" cy="570" r="1.9" fill="#d7d1bf"/>
                <path className="storyAshWisp storyAshWisp1" d="M966 567 Q980 554 996 550" fill="none" stroke="#d8d4c8" strokeWidth="2" strokeLinecap="round"/>
                <path className="storyAshWisp storyAshWisp2" d="M982 569 Q998 557 1014 553" fill="none" stroke="#ccc7ba" strokeWidth="1.6" strokeLinecap="round"/>
              </g>
            </g>
          </g>
        </svg>

        <div className="orb orbOne" />
        <div className="orb orbTwo" />
        <div className="heroGrid" />
        <div className="particles">
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
        <div className="heroInner">
          <p className="eyebrow heroReveal heroRevealOne">
            <span /> Creative Developer · AI · Web
          </p>
          <h1 className="heroReveal heroRevealTwo">SHIVRAJ</h1>
          <p className="heroSub heroReveal heroRevealThree">
            A curious mind, a love for nature, and a little magic in everything we build.
          </p>
          <a href="#work" className="heroButton heroReveal heroRevealFour">
            Wander through <span>↓</span>
          </a>
        </div>
        <div className="scrollHint">
          <span /> Scroll to explore
        </div>
      </section>

      <section id="about" className="about section">
        <div className="sectionLabel">01 — ABOUT</div>
        <div className="aboutGrid">
          <div className="aboutIdentity">
            <p className="identityIntro">Hey My Name is</p>
            <h2 className="identityName">SHIVRAJ</h2>
            <p className="identityAge">
              I Am Just <strong>17</strong> Years old Boy
            </p>
            <p className="identityLocation">
              I Am From{" "}
              <a
                className="locationLink"
                href="https://www.google.com/maps/search/?api=1&query=Ramgarh%2C%20Jharkhand%20829122%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Ramgarh, Jharkhand 829122 in Google Maps in a new tab"
              >
                Ramgarh, Jharkhand - 829122
              </a>
            </p>
            <a
              className="identityContact"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                window.history.replaceState(null, "", "#contact");
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
            >
              <span>CONTACT</span>
              <b>↗</b>
            </a>
          </div>
          <div className="aboutCopy">
            <p className="lead">
              I like turning ambitious ideas into digital products that feel as good as they work.
            </p>
            <div className="traits">
              <p>
                🧠 <span><b>Creative mind</b> — turning ideas into polished digital experiences.</span>
              </p>
              <p>
                🎯 <span><b>Requirement-first</b> — listening carefully and building what the client actually needs.</span>
              </p>
              <p>
                ⚡ <span><b>Always building</b> — experimenting with AI, web and new technologies.</span>
              </p>
              <p>
                ✨ <span><b>Detail-focused</b> — caring about the small things that make a product feel premium.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="work section">
        <div className="sectionHead">
          <div className="sectionLabel">02 — SELECTED WORK</div>
          <span>Things I&apos;ve built ↘</span>
        </div>

        <div className="projectList">
          {projects.map((p) => (
            <a
              className="project"
              href={p.href}
              target="_blank"
              rel="noreferrer"
              key={p.name}
            >
              <div className={"projectVisual " + p.className}>
                <div className="browserBar">
                  <div className="macDots">
                    <i className="macRed" />
                    <i className="macYellow" />
                    <i className="macGreen" />
                  </div>
                  <small>
                    {p.name.toLowerCase().replaceAll(" ", "-")}.vercel.app
                  </small>
                </div>

                <div className="preview">
                  {p.className === "incoload" ? (
                    <>
                      <div className="incMoon" aria-hidden="true" />
                      <div className="incStar incStarOne" aria-hidden="true" />
                      <div className="incStar incStarTwo" aria-hidden="true" />
                      <div className="incTop">INCOLOAD</div>
                      <div className="incInterface">
                        <div className="incMiniNav">
                          <b>INCOLOAD</b>
                          <span>CRT-86 // 4K + Reels</span>
                          <em>●</em>
                        </div>
                        <div className="incScreen">
                          <div className="incScan" />
                          <div className="incCrest" aria-hidden="true">
                            <svg viewBox="0 0 64 44" fill="none">
                              <path d="M18 22L23 6L32 10L41 6L46 22Z" fill="#39ff14" />
                              <path d="M8 24Q32 17 56 24Q32 21 8 24Z" fill="#39ff14" />
                              <circle cx="23" cy="33" r="6.5" stroke="#39ff14" strokeWidth="2.6" />
                              <circle cx="41" cy="33" r="6.5" stroke="#39ff14" strokeWidth="2.6" />
                              <path
                                d="M29.5 32.5Q32 30.5 34.5 32.5"
                                stroke="#39ff14"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                              />
                            </svg>
                          </div>
                          <div className="incSubject">
                            MIDNIGHT
                            <br />
                            <b>INCOLOAD.</b>
                          </div>
                          <div className="incCaption">
                            Up to 4K YouTube, Reels &amp; <strong>MP3 / WAV.</strong>
                          </div>
                          <div className="incControls">
                            <span>&gt;_</span>
                            <i />
                            <small>4K READY</small>
                          </div>
                        </div>
                        <div className="incCards">
                          <span>4K UHD</span>
                          <span>Reels</span>
                          <span className="active">MP3</span>
                          <span>WAV</span>
                        </div>
                      </div>
                      <div className="incGlow" />
                      <div className="incPill">Launch INCOLOAD&nbsp; →</div>
                    </>
                  ) : (
                    <>
                      <div className="swLogo">SW</div>
                      <div className="swTitle">
                        ROAD TO
                        <br />
                        <b>SECRET WARS</b>
                      </div>
                      <div className="swLine" />
                      <div className="swDate">DEC 17, 2027</div>
                    </>
                  )}
                </div>

                <span className="viewDot">↗</span>
              </div>

              <div className="projectMeta">
                <div>
                  <span>{p.number}</span>
                  <h3>{p.name}</h3>
                  <p>{p.type}</p>
                </div>
                <div className="projectArrow">
                  View Project <b>↗</b>
                </div>
              </div>

              <p className="projectDesc">{p.desc}</p>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="contact section">
        <div className="sectionLabel">03 — CONTACT</div>
        <div className="contactInner">
          <p>Have an idea?</p>
          <h2>
            Let&apos;s make it
            <br />
            <span>real.</span>
          </h2>
          <div className="mailActions">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}`}
              className="mail"
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONTACT_EMAIL} <b>↗</b>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <span>© 2026 SHIVRAJ KUMAR</span>
        <span>CREATIVE DEVELOPER · AI · WEB</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
