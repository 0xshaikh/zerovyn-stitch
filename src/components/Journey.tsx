"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StoryScene from "@/components/StoryScene";
import Reveal from "@/components/Reveal";

const STEPS = [
  {
    tag: "01 · Waste",
    t: "The slurry nobody wants.",
    d: "Digestate, sludge, spent wash and press mud leave plants and farms every single day — nutrient-rich, and treated as a cost to be managed.",
  },
  {
    tag: "02 · Recovery",
    t: "Characterize, then separate.",
    d: "First we establish what is actually in the stream. Then precipitation, stripping, membrane and sorption pathways are evaluated to pull the nutrients out.",
  },
  {
    tag: "03 · Nutrients",
    t: "Value, made visible.",
    d: "Nitrogen, phosphorus, potassium, sulphur and micronutrients — refined from a variable slurry toward standardized, specifiable resources.",
  },
  {
    tag: "04 · Regeneration",
    t: "Back to the soil.",
    d: "Where evidence holds, recovered nutrients return as validated product. Plants grow, roots deepen, and the loop closes where it began.",
  },
];

export default function Journey() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = wrapRef.current;
    if (!wrap) return;

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progressRef.current = self.progress;
        if (barRef.current) {
          barRef.current.style.transform = `scaleY(${self.progress})`;
        }
        const idx =
          self.progress < 0.27 ? 0 : self.progress < 0.5 ? 1 : self.progress < 0.74 ? 2 : 3;
        setStep((prev) => (prev === idx ? prev : idx));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section className="journey" id="journey" ref={wrapRef}>
      <div className="journey-stage">
        <div className="container journey-head">
          <span className="eyebrow">The Loop · Scroll</span>
          <h2>
            From slurry <em>to soil.</em>
          </h2>
        </div>

        <div className="container journey-grid">
          <div className="journey-copy">
            <div className="jbar">
              <span ref={barRef} />
            </div>
            <div className="jsteps">
              {STEPS.map((s, i) => (
                <div key={s.tag} className={`jstep ${step === i ? "on" : ""}`}>
                  <span className="jtag">{s.tag}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="journey-visual">
            <div className="glass story-frame">
              <StoryScene mode="journey" progressRef={progressRef} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
