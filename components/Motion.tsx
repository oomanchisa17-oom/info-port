"use client";
import { useLayoutEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** เอฟเฟกต์ใหญ่ทั้งหมดอยู่ที่นี่ (GSAP + ScrollTrigger) ครอบทั้งหน้า */
export default function Motion({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1) Hero: หัวข้อเลื่อนขึ้นทีละบรรทัด (จังหวะเดียวตอนโหลด)
      gsap.from(".hero-line", { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.12 });
      gsap.from(".hero-blob", { scale: 0, duration: 1.1, ease: "elastic.out(1,.6)", stagger: 0.1, delay: 0.2 });

      // 2) Hero: ก้อนโค้งลอยตามการเลื่อน (parallax)
      gsap.utils.toArray<HTMLElement>(".hero-blob").forEach((el, i) => {
        gsap.to(el, {
          yPercent: (i % 2 ? -1 : 1) * 40, rotate: (i % 2 ? 1 : -1) * 25, ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true },
        });
      });

      // 3) About: แผงโค้งขยายจากเล็กไปเต็มเมื่อเลื่อนมาถึง
      gsap.fromTo("#about-panel", { scale: 0.86, borderRadius: "140px" }, {
        scale: 1, borderRadius: "48px", ease: "none",
        scrollTrigger: { trigger: "#about", start: "top 90%", end: "top 30%", scrub: true },
      });
    });

    // 4) Works: เลื่อนแนวตั้งแล้วแกลเลอรีไหลไปทางขวา (เฉพาะจอใหญ่)
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = document.querySelector<HTMLElement>("#works-track");
      if (!track) return;
      const dist = () => track.scrollWidth - window.innerWidth + 64;
      const tween = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: { trigger: "#works", pin: true, scrub: 0.8, end: () => "+=" + dist(), invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".work-img").forEach((img) => {
        gsap.fromTo(img, { scale: 1.25 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: img, containerAnimation: tween, start: "left 100%", end: "left 30%", scrub: true },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return <>{children}</>;
}
