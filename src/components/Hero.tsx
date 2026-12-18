"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";

type Phase = "intro" | "idle";

export default function Hero() {
  const introRef = useRef<HTMLVideoElement | null>(null);
  const idleRef = useRef<HTMLVideoElement | null>(null);

  const [phase, setPhase] = useState<Phase>("intro");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        introRef.current?.pause();
        idleRef.current?.pause();
        setIsPlaying(false);
        setIsMuted(true);
      }
    };

    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Attempt intro playback on mount; fall back to muted if browser blocks audible autoplay
  useEffect(() => {
    if (reducedMotion) return;
    const intro = introRef.current;
    if (!intro) return;

    let cancelled = false;

    const startIntro = async () => {
      try {
        intro.muted = false;
        intro.volume = 1;
        await intro.play();
        if (!cancelled) {
          setIsMuted(false);
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }
      } catch {
        // Browser blocked unmuted autoplay; start muted and expose clear prompt
        if (cancelled) return;
        intro.muted = true;
        setIsMuted(true);
        setAutoplayBlocked(true);
        try {
          await intro.play();
          if (!cancelled) setIsPlaying(true);
        } catch {
          if (!cancelled) setIsPlaying(false);
        }
      }
    };

    startIntro();

    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  const activeVideo = () =>
    phase === "intro" ? introRef.current : idleRef.current;

  const handleIntroEnded = () => {
    if (phase !== "intro") return;
    setPhase("idle");
    const idle = idleRef.current;
    if (idle) {
      idle.muted = true;
      idle.currentTime = 0;
      idle
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const handleTogglePlay = () => {
    const video = activeVideo();
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleSound = () => {
    const intro = introRef.current;
    if (!intro) return;

    const nextMuted = !isMuted;
    intro.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      intro.volume = 1;
      setAutoplayBlocked(false);
      // If currently in idle, restart intro with sound so spoken audio plays once cleanly
      if (phase === "idle") {
        idleRef.current?.pause();
        setPhase("intro");
        intro.currentTime = 0;
        intro
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      } else if (intro.paused) {
        intro
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const handleReplay = (withSound = false) => {
    const intro = introRef.current;
    if (!intro) return;

    idleRef.current?.pause();
    setPhase("intro");
    intro.currentTime = 0;

    if (withSound) {
      intro.muted = false;
      intro.volume = 1;
      setIsMuted(false);
      setAutoplayBlocked(false);
    } else {
      intro.muted = isMuted;
    }

    intro
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between bg-[var(--bg)] pt-20 pb-6 sm:pt-24 sm:pb-10 px-4 sm:px-8 overflow-x-clip border-b border-neutral-300/60"
    >
      {/* Top editorial metadata bar */}
      <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-neutral-600">
        <span>00 // Intro</span>
        <span>{PROFILE.location}</span>
      </div>

      {/* Main 2-column Hero layout */}
      <div className="max-w-7xl w-full mx-auto my-auto py-6 lg:py-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* LEFT SIDE: Gradually revealed heading, intro text, and CTAs */}
        <div className="lg:col-span-5 relative z-20 flex flex-col items-start justify-center text-left">
          <div className="reveal-up is-visible inline-flex items-center gap-2 rounded-full border border-neutral-400/50 bg-white/55 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-700">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#0a0a0a]"
            />
            <span>{PROFILE.name}</span>
          </div>

          <h1
            className="reveal-up is-visible mt-5 text-[2.6rem] sm:text-5xl xl:text-[4.25rem] font-semibold tracking-[-0.035em] text-[#0a0a0a] leading-[1.03]"
            style={{ transitionDelay: "90ms" }}
          >
            Junior Software{" "}
            <span className="font-serif italic font-normal block sm:inline">
              Engineer.
            </span>
          </h1>

          <p
            className="reveal-up is-visible mt-3 font-mono text-xs uppercase tracking-[0.14em] text-neutral-600"
            style={{ transitionDelay: "160ms" }}
          >
            Full-Stack &amp; Android Development
          </p>

          <p
            className="reveal-up is-visible mt-4 text-base sm:text-lg leading-relaxed text-neutral-700 max-w-xl"
            style={{ transitionDelay: "230ms" }}
          >
            {PROFILE.heroIntro}
          </p>

          <div
            className="reveal-up is-visible mt-8 flex flex-wrap xl:flex-nowrap items-center gap-2 sm:gap-2.5 w-full"
            style={{ transitionDelay: "320ms" }}
          >
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full bg-[#0a0a0a] text-white px-4 py-2.5 text-[13px] sm:text-sm font-medium tracking-tight hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
            >
              Explore work
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center justify-center rounded-full border border-neutral-400/70 bg-white/75 text-[#0a0a0a] px-4 py-2.5 text-[13px] sm:text-sm font-mono tracking-tight hover:border-[#0a0a0a] hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              Download Resume ↓
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-full border border-neutral-400/70 bg-white/65 text-[#0a0a0a] px-4 py-2.5 text-[13px] sm:text-sm font-medium tracking-tight hover:border-[#0a0a0a] hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-neutral-400/70 bg-transparent text-[#0a0a0a] px-4 py-2.5 text-[13px] sm:text-sm font-medium tracking-tight hover:border-[#0a0a0a] hover:bg-white/60 transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s talk
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: S K backdrop letters + prominent seamless 16:9 burgundy-suit character (intro -> idle) */}
        <div className="lg:col-span-7 relative flex flex-col items-center justify-center">
          <div className="relative w-full aspect-video flex items-center justify-center bg-transparent border-0 shadow-none overflow-hidden">
            {/* Independent S (left) and K (right) outlined typography behind character */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-20 pointer-events-none select-none flex items-center justify-between px-4 sm:px-10"
            >
              <span className="hero-ghost-word font-sans font-extrabold uppercase leading-none text-[10rem] sm:text-[14.5rem] lg:text-[14.5rem] xl:text-[17rem]">
                S
              </span>
              <span className="hero-ghost-word font-sans font-extrabold uppercase leading-none text-[10rem] sm:text-[14.5rem] lg:text-[14.5rem] xl:text-[17rem]">
                K
              </span>
            </div>

            {reducedMotion || videoError ? (
              <div className="relative z-10 w-full h-full">
                <Image
                  src="/portrait.png"
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="hero-video-edge-mask object-contain"
                />
              </div>
            ) : (
              <>
                {/* Intro video (plays once with spoken audio) */}
                <video
                  ref={introRef}
                  src="/intro.mp4"
                  autoPlay
                  playsInline
                  preload="auto"
                  poster="/portrait.png"
                  onEnded={handleIntroEnded}
                  onPlay={() => {
                    if (phase === "intro") setIsPlaying(true);
                  }}
                  onPause={() => {
                    if (phase === "intro") setIsPlaying(false);
                  }}
                  onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                  onError={() => setVideoError(true)}
                  aria-label={`${PROFILE.name} introduction video`}
                  className={`hero-video-edge-mask absolute inset-0 z-10 w-full h-full object-contain transition-opacity duration-200 ${
                    phase === "intro"
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />

                {/* Preloaded muted idle loop (prevents black frame on transition) */}
                <video
                  ref={idleRef}
                  src="/idle.mp4"
                  loop
                  muted
                  playsInline
                  preload="auto"
                  poster="/portrait.png"
                  onPlay={() => {
                    if (phase === "idle") setIsPlaying(true);
                  }}
                  onPause={() => {
                    if (phase === "idle") setIsPlaying(false);
                  }}
                  onError={() => setVideoError(true)}
                  aria-label={`${PROFILE.name} idle character animation`}
                  className={`hero-video-edge-mask absolute inset-0 z-10 w-full h-full object-contain transition-opacity duration-200 ${
                    phase === "idle"
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                />
              </>
            )}
          </div>

          {/* Accessible Video & Audio Controls (never overlapping character) */}
          {!reducedMotion && !videoError && (
            <div
              role="group"
              aria-label="Introduction video and audio controls"
              className="mt-3 relative z-20 flex flex-wrap items-center justify-center lg:justify-end w-full gap-1.5"
            >
              {autoplayBlocked && isMuted ? (
                <button
                  type="button"
                  onClick={() => handleReplay(true)}
                  aria-label="Enable sound and replay introduction"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0a0a0a] bg-[#0a0a0a] text-white px-3.5 py-1.5 font-mono text-[11px] tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
                >
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    🔊
                  </span>
                  <span>ENABLE SOUND &amp; REPLAY</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleToggleSound}
                  aria-pressed={!isMuted}
                  aria-label={
                    isMuted
                      ? "Turn introduction sound on"
                      : "Turn introduction sound off"
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors cursor-pointer shadow-xs ${
                    isMuted
                      ? "border-neutral-300 bg-white/90 text-[#0a0a0a] hover:border-[#0a0a0a]"
                      : "border-[#0a0a0a] bg-[#0a0a0a] text-white hover:bg-neutral-800"
                  }`}
                >
                  <span aria-hidden="true" className="text-[11px] leading-none">
                    {isMuted ? "🔇" : "🔊"}
                  </span>
                  <span>{isMuted ? "SOUND OFF" : "SOUND ON"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-pressed={!isPlaying}
                aria-label={
                  isPlaying
                    ? "Pause character video"
                    : "Resume character video"
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#0a0a0a] hover:border-[#0a0a0a] transition-colors cursor-pointer shadow-xs"
              >
                <span aria-hidden="true" className="text-[10px] leading-none">
                  {isPlaying ? "❚❚" : "▶"}
                </span>
                <span>{isPlaying ? "PAUSE" : "RESUME"}</span>
              </button>

              <button
                type="button"
                onClick={() => handleReplay(false)}
                aria-label="Replay introduction from start"
                className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white/90 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#0a0a0a] hover:border-[#0a0a0a] transition-colors cursor-pointer shadow-xs"
              >
                <span aria-hidden="true" className="text-[11px] leading-none">
                  ↺
                </span>
                <span>REPLAY</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom quiet scroll cue */}
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500">
        <span>{PROFILE.role}</span>
        <a href="#about" className="hover:text-[#0a0a0a] transition-colors">
          Scroll ↓
        </a>
      </div>
    </section>
  );
}
