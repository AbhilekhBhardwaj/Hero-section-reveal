"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const windowContainerRef = useRef<HTMLDivElement>(null);
  const skyContainerRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroHeaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const windowContainer = windowContainerRef.current;
    const skyContainer = skyContainerRef.current;
    const heroCopy = heroCopyRef.current;
    const heroHeader = heroHeaderRef.current;
    const hero = heroRef.current;

    if (
      !windowContainer ||
      !skyContainer ||
      !heroCopy ||
      !heroHeader ||
      !hero
    ) {
      return () => {
        lenis.destroy();
      };
    }

    const skyContainerHeight = skyContainer.offsetHeight;
    const viewportHeight = window.innerHeight;
    const skyMoveDistance = skyContainerHeight - viewportHeight;

    gsap.set(heroCopy, { yPercent: 100 });

    const scrollTrigger = ScrollTrigger.create({
      trigger: hero,
      start: "top top",
      end: `+=${window.innerHeight * 3}px`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        let windowScale: number;
        if (progress <= 0.5) {
          windowScale = 1 + (progress / 0.5) * 3;
        } else {
          windowScale = 4;
        }
        gsap.set(windowContainer, { scale: windowScale });
        gsap.set(heroHeader, { scale: windowScale, z: progress * 500 });

        gsap.set(skyContainer, {
          y: -progress * skyMoveDistance,
        });

        let heroCopyY: number;
        if (progress <= 0.66) {
          heroCopyY = 100;
        } else if (progress >= 1) {
          heroCopyY = 0;
        } else {
          heroCopyY = 100 * (1 - (progress - 0.66) / 0.34);
        }
        gsap.set(heroCopy, { yPercent: heroCopyY });
      },
    });

    return () => {
      scrollTrigger.kill();
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <section className="hero" ref={heroRef}>
        <div className="sky-container" ref={skyContainerRef}>
          <img src="/sky.jpg" alt="" />
        </div>
        <div className="hero-copy" ref={heroCopyRef}>
          <div className="saas-hero">
            <p className="saas-eyebrow">Now in public beta</p>
            <h1 className="saas-title">
              One workspace for pipelines, people, and revenue
            </h1>
            <p className="saas-lead">
              Connect your stack in minutes, automate the busywork, and give
              every team a live view of what is actually moving—without another
              painful migration.
            </p>
            <div className="saas-actions">
              <a className="saas-btn saas-btn-primary" href="#">
                Start free trial
              </a>
              <a className="saas-btn saas-btn-secondary" href="#">
                Book a demo
              </a>
            </div>
            <p className="saas-footnote">
              No credit card required · SOC 2 Type II · 14-day trial
            </p>
          </div>
        </div>
        <div className="window-container" ref={windowContainerRef}>
          <img src="/window.png" alt="" />
        </div>
        <div className="hero-header" ref={heroHeaderRef}>
          <div className="hero-panel" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
