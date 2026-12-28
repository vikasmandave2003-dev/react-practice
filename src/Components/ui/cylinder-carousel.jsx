import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const CylinderCarousel = React.forwardRef(
  (
    {
      images = [],
      className,
      containerClassName,
      cardClassName,
      animationDuration = 30,
      cardWidth = 185,
      gap = 16,
      pauseOnHover = true,
      showControls = true,
      ...props
    },
    ref
  ) => {
    const N = images.length;
    const stageRef = useRef(null);
    const ringRef = useRef(null);

    const [effectiveWidth, setEffectiveWidth] = useState(cardWidth);
    const [isDragging, setIsDragging] = useState(false);

    const angleRef = useRef(0);
    const velocityRef = useRef(0);
    const targetAngleRef = useRef(null);
    const isHoveringRef = useRef(false);
    const isDraggingRef = useRef(false);
    const lastPointerXRef = useRef(0);

    const stepAngle = N > 0 ? 360 / N : 0;

    // Responsive card sizing based on container width
    useEffect(() => {
      const el = stageRef.current;
      if (!el) return;

      const updateSize = (width) => {
        if (width < 360) {
          setEffectiveWidth(Math.min(cardWidth, 128));
        } else if (width < 480) {
          setEffectiveWidth(Math.min(cardWidth, 150));
        } else if (width < 640) {
          setEffectiveWidth(Math.min(cardWidth, 168));
        } else {
          setEffectiveWidth(cardWidth);
        }
      };

      updateSize(el.clientWidth);

      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          updateSize(entry.contentRect.width);
        }
      });

      observer.observe(el);
      return () => observer.disconnect();
    }, [cardWidth]);

    // Calculate convex cylinder radius so cards sit cleanly around the ring
    const radius =
      N > 2
        ? Math.round(
            (effectiveWidth / 2 + gap / 2) / Math.tan(Math.PI / N)
          )
        : 220;

    // Smooth 60fps rotation loop with drag inertia & hover pause
    useEffect(() => {
      if (N === 0) return;

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      const degPerSec = animationDuration > 0 ? 360 / animationDuration : 0;
      let frameId = 0;
      let lastTime = performance.now();

      const applyTransform = () => {
        if (ringRef.current) {
          ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${angleRef.current}deg)`;
        }
      };

      applyTransform();

      const tick = (now) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - angleRef.current;
          if (Math.abs(diff) < 0.08) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            angleRef.current += diff * Math.min(dt * 8, 1);
          }
        } else if (isDraggingRef.current) {
          // Angle updated directly by pointer move handler
        } else if (Math.abs(velocityRef.current) > 0.02) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else if (
          !prefersReducedMotion &&
          !(pauseOnHover && isHoveringRef.current)
        ) {
          angleRef.current -= degPerSec * dt;
        }

        applyTransform();
        frameId = requestAnimationFrame(tick);
      };

      frameId = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(frameId);
    }, [N, radius, animationDuration, pauseOnHover]);

    const handlePointerDown = (e) => {
      isDraggingRef.current = true;
      setIsDragging(true);
      targetAngleRef.current = null;
      velocityRef.current = 0;
      lastPointerXRef.current = e.clientX;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastPointerXRef.current;
      lastPointerXRef.current = e.clientX;
      const deltaAngle = dx * 0.28;
      angleRef.current += deltaAngle;
      velocityRef.current = deltaAngle * 0.6;
    };

    const endDrag = () => {
      isDraggingRef.current = false;
      setIsDragging(false);
    };

    const stepBy = (direction) => {
      if (N === 0) return;
      velocityRef.current = 0;
      const base = targetAngleRef.current ?? angleRef.current;
      targetAngleRef.current = base + direction * stepAngle;
    };

    const setRefs = (node) => {
      stageRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    if (N === 0) return null;

    return (
      <div
        ref={setRefs}
        className={cn(
          "relative w-full min-h-[380px] sm:min-h-[430px] flex items-center justify-center overflow-hidden select-none touch-pan-y group/carousel",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          className
        )}
        style={{
          perspective: "1100px",
          maskImage:
            "linear-gradient(90deg, transparent, #000 10% 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, #000 10% 90%, transparent)",
        }}
        onPointerEnter={() => {
          isHoveringRef.current = true;
        }}
        onPointerLeave={() => {
          isHoveringRef.current = false;
          if (isDraggingRef.current) endDrag();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        {...props}
      >
        {/* Soft Ambient Floor Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 w-3/4 max-w-md h-8 rounded-full bg-pink-900/15 blur-2xl"
        />

        {/* 3D Rotating Ring */}
        <div
          ref={ringRef}
          className={cn(
            "relative grid place-items-center [transform-style:preserve-3d] will-change-transform",
            containerClassName
          )}
        >
          {images.map((img, i) => (
            <div
              key={img.src || i}
              className={cn(
                "[grid-area:1/1] relative overflow-hidden rounded-2xl bg-slate-100 border border-white/80 shadow-xl shadow-slate-900/15 [backface-visibility:hidden] group/card transition-shadow duration-300 hover:shadow-2xl",
                cardClassName
              )}
              style={{
                width: `${effectiveWidth}px`,
                aspectRatio: "3/4",
                transform: `rotateY(${i * stepAngle}deg) translateZ(${radius}px)`,
              }}
            >
              <img
                src={img.src}
                alt={img.alt || img.title || `Fashion look ${i + 1}`}
                draggable={false}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105 pointer-events-none"
              />
              {img.title && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent px-3 pt-8 pb-2.5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-xs font-semibold tracking-wide truncate">
                    {img.title}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {showControls && N > 1 && (
          <>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => stepBy(1)}
              aria-label="Previous look"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 backdrop-blur-md border border-pink-100 text-gray-800 shadow-md flex items-center justify-center hover:bg-white hover:text-pink-600 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => stepBy(-1)}
              aria-label="Next look"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 backdrop-blur-md border border-pink-100 text-gray-800 shadow-md flex items-center justify-center hover:bg-white hover:text-pink-600 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    );
  }
);

CylinderCarousel.displayName = "CylinderCarousel";
