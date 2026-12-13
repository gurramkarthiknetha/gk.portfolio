"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";

interface ScrollyContextValue {
  scrollYProgress: MotionValue<number>;
  smoothProgress: MotionValue<number>;
  totalFrames: number;
  hasExternalSequence: boolean;
}

const ScrollyContext = createContext<ScrollyContextValue | null>(null);

export function useScrollyScroll() {
  return useContext(ScrollyContext);
}

interface ScrollyCanvasProps {
  /** Sorted URLs from `/sequence/...` discovered on the server. */
  frames: string[];
  children?: React.ReactNode;
}

const BACKGROUND_HEX = "#121212";

const STUDIO_VIEWS = [
  { src: "/images/karthik-view-left.jpg", label: "01 · Left Profile" },
  { src: "/images/karthik-view-front.jpg", label: "02 · Front Studio" },
  { src: "/images/karthik-view-right.jpg", label: "03 · Right Profile" },
];

/**
 * Draws an HTMLImageElement onto a 2D canvas with `object-fit: cover` geometry,
 * optional zoom factor, subtle pan offset, and opacity for seamless transitions.
 */
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  zoom = 1,
  panX = 0,
  panY = 0,
  alpha = 1
) {
  const imgW = img.naturalWidth;
  const imgH = img.naturalHeight;
  if (!imgW || !imgH || alpha <= 0.001) return;

  const canvasRatio = width / height;
  const imgRatio = imgW / imgH;

  let drawW = width;
  let drawH = height;

  if (imgRatio > canvasRatio) {
    drawH = height;
    drawW = height * imgRatio;
  } else {
    drawW = width;
    drawH = width / imgRatio;
  }

  drawW *= zoom;
  drawH *= zoom;

  const offsetX = (width - drawW) / 2 + panX;
  const offsetY = (height - drawH) * 0.2 + panY;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  ctx.restore();
}

export default function ScrollyCanvas({ frames, children }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const studioImgsRef = useRef<(HTMLImageElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastDrawnFrameRef = useRef<number>(-1);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const pointerRef = useRef({ x: 0, y: 0, smoothX: 0, smoothY: 0 });
  const manualViewRef = useRef<number | null>(null);
  const loopPhaseRef = useRef(0);

  const hasExternalSequence = frames.length > 0;
  const totalFrames = hasExternalSequence ? frames.length : STUDIO_VIEWS.length;

  const [loadedCount, setLoadedCount] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [activeView, setActiveView] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.0005,
  });

  const drawStudioViews = useCallback(
    (progressValue: number, timeSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const { width, height, dpr } = sizeRef.current;
      if (!width || !height) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = BACKGROUND_HEX;
      ctx.fillRect(0, 0, width, height);

      // Smooth pointer micro-parallax (gentle camera float, zero distortion)
      pointerRef.current.smoothX +=
        (pointerRef.current.x - pointerRef.current.smoothX) * 0.08;
      pointerRef.current.smoothY +=
        (pointerRef.current.y - pointerRef.current.smoothY) * 0.08;

      const panX = -pointerRef.current.smoothX * 14;
      const panY = -pointerRef.current.smoothY * 10;

      // Determine continuous view index [0..2]:
      // - If user selected a specific view, stay on it cleanly.
      // - If user is scrolling (> 2%), scrub smoothly across Left -> Front -> Right.
      // - At rest near 0% scroll with autoCycle enabled, slowly crossfade through the 3 views like a studio bg video.
      let t = 0;
      if (manualViewRef.current !== null) {
        t = manualViewRef.current;
      } else if (progressValue > 0.025) {
        t = Math.min(2, Math.max(0, progressValue * 2.25));
      } else if (autoCycle) {
        // Gentle 12s studio reel cycling smoothly: 0 -> 1 -> 2 -> 0
        const cycle = (timeSec * 0.16) % 3;
        t = cycle;
      }

      const idxA = Math.floor(t) % STUDIO_VIEWS.length;
      const idxB = (idxA + 1) % STUDIO_VIEWS.length;
      const rawBlend = t - Math.floor(t);
      // Smoothstep easing for ultra-clean crossfade with long hold on each view
      const holdBlend =
        rawBlend < 0.55
          ? 0
          : Math.min(1, (rawBlend - 0.55) / 0.45);
      const easeBlend = holdBlend * holdBlend * (3 - 2 * holdBlend);

      const displayIdx = easeBlend > 0.5 ? idxB : idxA;
      setActiveView((prev) => (prev === displayIdx ? prev : displayIdx));

      // Subtle cinematic Ken Burns motion without over-cropping headroom
      const kenBurnsZoom = 1.005 + Math.sin(timeSec * 0.35 + progressValue * 3) * 0.015;

      const imgA = studioImgsRef.current[idxA];
      const imgB = studioImgsRef.current[idxB];

      if (imgA && imgA.complete && imgA.naturalWidth > 0) {
        drawImageCover(
          ctx,
          imgA,
          width,
          height,
          kenBurnsZoom,
          panX,
          panY,
          1 - easeBlend
        );
      }

      if (easeBlend > 0.005 && imgB && imgB.complete && imgB.naturalWidth > 0) {
        drawImageCover(
          ctx,
          imgB,
          width,
          height,
          kenBurnsZoom + 0.015,
          panX,
          panY,
          easeBlend
        );
      }

      // Subtle atmospheric crimson/dark edge blend so side panels & bottom text read effortlessly
      const leftScrim = ctx.createLinearGradient(0, 0, width * 0.45, 0);
      leftScrim.addColorStop(0, "rgba(18, 18, 18, 0.72)");
      leftScrim.addColorStop(1, "rgba(18, 18, 18, 0)");
      ctx.fillStyle = leftScrim;
      ctx.fillRect(0, 0, width, height);

      const rightScrim = ctx.createLinearGradient(width * 0.6, 0, width, 0);
      rightScrim.addColorStop(0, "rgba(18, 18, 18, 0)");
      rightScrim.addColorStop(1, "rgba(18, 18, 18, 0.58)");
      ctx.fillStyle = rightScrim;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
    },
    [autoCycle]
  );

  const renderExternalSequenceFrame = useCallback(
    (progressValue: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const { width, height, dpr } = sizeRef.current;
      if (!width || !height) return;

      const clamped = Math.max(0, Math.min(1, progressValue));
      const frameIdx = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(clamped * (totalFrames - 1)))
      );

      setCurrentFrame((prev) => (prev === frameIdx ? prev : frameIdx));

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let targetImg = imagesRef.current[frameIdx];
      if (!targetImg || !targetImg.complete || targetImg.naturalWidth === 0) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const back = imagesRef.current[frameIdx - offset];
          if (back && back.complete && back.naturalWidth > 0) {
            targetImg = back;
            break;
          }
          const fwd = imagesRef.current[frameIdx + offset];
          if (fwd && fwd.complete && fwd.naturalWidth > 0) {
            targetImg = fwd;
            break;
          }
        }
      }

      ctx.fillStyle = BACKGROUND_HEX;
      ctx.fillRect(0, 0, width, height);

      if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
        drawImageCover(ctx, targetImg, width, height);
      }

      ctx.restore();
      lastDrawnFrameRef.current = frameIdx;
    },
    [totalFrames]
  );

  // Sync canvas dimensions cleanly with Retina DPR
  useEffect(() => {
    const updateSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      sizeRef.current = { width, height, dpr };
      if (hasExternalSequence) {
        renderExternalSequenceFrame(smoothProgress.get());
      } else {
        drawStudioViews(smoothProgress.get(), loopPhaseRef.current);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [drawStudioViews, hasExternalSequence, renderExternalSequenceFrame, smoothProgress]);

  // Preload sequence frames (or the 3 studio portrait views) in useEffect
  useEffect(() => {
    let cancelled = false;

    if (hasExternalSequence) {
      imagesRef.current = new Array(frames.length).fill(null);
      setLoadedCount(0);

      frames.forEach((src, index) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;

        const markDone = () => {
          if (cancelled) return;
          imagesRef.current[index] = img;
          setLoadedCount((prev) => prev + 1);
          if (index === 0 || index === lastDrawnFrameRef.current) {
            renderExternalSequenceFrame(smoothProgress.get());
          }
        };

        img.onload = markDone;
        img.onerror = markDone;
      });
    } else {
      studioImgsRef.current = new Array(STUDIO_VIEWS.length).fill(null);
      setLoadedCount(0);

      STUDIO_VIEWS.forEach((view, index) => {
        const img = new Image();
        img.decoding = "async";
        img.src = view.src;

        const markDone = () => {
          if (cancelled) return;
          studioImgsRef.current[index] = img;
          setLoadedCount((prev) => prev + 1);
          drawStudioViews(smoothProgress.get(), loopPhaseRef.current);
        };

        img.onload = markDone;
        img.onerror = markDone;
      });
    }

    return () => {
      cancelled = true;
    };
  }, [
    drawStudioViews,
    frames,
    hasExternalSequence,
    renderExternalSequenceFrame,
    smoothProgress,
  ]);

  // Continuous 60fps canvas animation loop for 3-view studio reel + smooth parallax
  useEffect(() => {
    if (hasExternalSequence) return;

    let animId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      loopPhaseRef.current = (now - start) / 1000;
      drawStudioViews(smoothProgress.get(), loopPhaseRef.current);
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [drawStudioViews, hasExternalSequence, smoothProgress]);

  // Scrub external WebP sequence frames on scroll
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (latest > 0.025 && manualViewRef.current !== null) {
      manualViewRef.current = null;
    }
    if (!hasExternalSequence) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      renderExternalSequenceFrame(latest);
      rafRef.current = null;
    });
  });

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handleSelectView = (idx: number) => {
    manualViewRef.current = idx;
    setAutoCycle(false);
    setActiveView(idx);
  };

  const handleResumeReel = () => {
    manualViewRef.current = null;
    setAutoCycle((prev) => !prev);
  };

  const preloadPercent = Math.min(
    100,
    Math.round((loadedCount / Math.max(1, totalFrames)) * 100)
  );

  const contextValue = useMemo(
    () => ({
      scrollYProgress,
      smoothProgress,
      totalFrames,
      hasExternalSequence,
    }),
    [scrollYProgress, smoothProgress, totalFrames, hasExternalSequence]
  );

  return (
    <ScrollyContext.Provider value={contextValue}>
      <section
        ref={containerRef}
        id="hero-sequence"
        aria-label="Interactive scrollytelling showcase"
        onPointerMove={handlePointerMove}
        className="relative h-[500vh] w-full bg-[#121212]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
          <canvas
            ref={canvasRef}
            className="block h-full w-full bg-[#121212]"
          />

          {/* Top & bottom vignettes for crisp readability & #121212 blend */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-28 bg-gradient-to-b from-[#121212]/75 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-40 bg-gradient-to-t from-[#121212] via-[#121212]/65 to-transparent" />

          {/* Text Overlay Layer (z-10) */}
          {children}

          {/* 3-View Switcher HUD centered cleanly above bottom strip, clear of face & side text */}


          {/* Preload progress indicator for WebP sequence */}
          {hasExternalSequence && preloadPercent < 100 && (
            <div className="pointer-events-none absolute bottom-6 left-6 z-20">
              <div className="glass-pill rounded-full px-3 py-1.5 font-mono text-[11px] text-zinc-300">
                PRELOADING {preloadPercent}% ({currentFrame + 1}/{totalFrames})
              </div>
            </div>
          )}
        </div>
      </section>
    </ScrollyContext.Provider>
  );
}
