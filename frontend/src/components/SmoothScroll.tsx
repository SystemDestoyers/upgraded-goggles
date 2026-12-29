"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Lenis smooth scroll wired into GSAP ScrollTrigger + reveal animations. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0, filter: "blur(10px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" } });
      });
      const lines = gsap.utils.toArray<HTMLElement>("[data-statement]");
      if (lines.length) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-statements]", start: "top 70%", end: "bottom 40%", scrub: 0.6 } });
        lines.forEach((line, i) => {
          tl.to(line, { opacity: 1, filter: "blur(0px)", duration: 1 }, i)
            .to(line, { opacity: 0.22, filter: "blur(3px)", duration: 1 }, i + 0.85);
        });
      }
    });
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);
  return null;
}
