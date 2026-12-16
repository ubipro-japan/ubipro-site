import { useEffect, useState, type ReactNode } from "react";
import { prefersReducedMotion, useInView } from "@/pages/prosku/offer/useInView";

/** Fades and slides its content in when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  from?: "up" | "left" | "right" | "zoom";
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  const hidden = {
    up: "opacity-0 translate-y-8",
    left: "opacity-0 -translate-x-10",
    right: "opacity-0 translate-x-10",
    zoom: "opacity-0 scale-95",
  }[from];
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${inView ? "opacity-100 translate-x-0 translate-y-0 scale-100" : hidden} ${className}`}
    >
      {children}
    </div>
  );
}

/** Counts from 0 up to `value` when it scrolls into view. */
export function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setN(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);
  return <span ref={ref}>{n.toLocaleString()}</span>;
}
