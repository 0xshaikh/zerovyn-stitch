"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import gsap from "gsap";

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const backOut = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const y = clamp01(x) - 1;
  return 1 + c3 * y * y * y + c1 * y * y;
};
const travel = (t: number, start: number, dur: number) =>
  clamp01((t - start) / dur);

type Props = { mode: "hero" | "journey"; progressRef?: MutableRefObject<number> };

function initScene(
  root: HTMLElement,
  mode: "hero" | "journey",
  progressRef?: MutableRefObject<number>
) {
  const q = <T extends Element>(sel: string) =>
    Array.from(root.querySelectorAll<T>(sel));
  const one = <T extends Element>(sel: string) => root.querySelector<T>(sel);

  const p1 = one("#p1") as SVGPathElement;
  const p2 = one("#p2") as SVGPathElement;
  const stem = one("#stem") as SVGPathElement;
  const roots = q<SVGPathElement>("path.root");
  const pms = q<SVGCircleElement>(".pm");
  const pgs = q<SVGCircleElement>(".pg");
  const orbs = q<SVGGElement>(".orb");
  const blob = one("#blob") as SVGGElement;
  const ring = one("#ringRot") as SVGGElement;
  const core = one("#core") as SVGGElement;
  const plant = one("#plant") as SVGGElement;
  const leaf1 = one("#leaf1") as SVGGElement;
  const leaf2 = one("#leaf2") as SVGGElement;
  const leaf3 = one("#leaf3") as SVGGElement;
  const bud = one("#bud") as SVGGElement;

  if (!p1 || !p2 || !stem || !blob || !ring || !core || !plant) return;

  const L1 = p1.getTotalLength();
  const L2 = p2.getTotalLength();
  const Ls = stem.getTotalLength();
  const Lr = roots.map((r) => r.getTotalLength());

  stem.style.strokeDasharray = `${Ls}`;
  stem.style.strokeDashoffset = `${Ls}`;
  roots.forEach((r, i) => {
    r.style.strokeDasharray = `${Lr[i]}`;
    r.style.strokeDashoffset = `${Lr[i]}`;
  });

  const setTF = (
    el: Element,
    x: number,
    y: number,
    s: number
  ) => {
    el.setAttribute(
      "transform",
      `translate(${x} ${y}) scale(${Math.max(s, 0.001)}) translate(${-x} ${-y})`
    );
  };

  const orbCenters: [number, number][] = [
    [612, 238],
    [768, 228],
    [692, 172],
  ];

  const render = (t: number, now: number) => {
    const s = 1 + 0.045 * Math.sin(t * Math.PI * 3) * smooth(0, 0.25, t);
    setTF(blob, 152, 462, s);

    pms.forEach((c, i) => {
      const u = travel(t, 0.02 + i * 0.016, 0.3);
      const pt = p1.getPointAtLength(u * L1);
      c.setAttribute("cx", `${pt.x}`);
      c.setAttribute("cy", `${pt.y}`);
      c.setAttribute(
        "opacity",
        `${(u <= 0 ? 0 : 1) * (1 - smooth(0.82, 1, u)) * smooth(0, 0.04, t)}`
      );
    });

    ring.setAttribute(
      "transform",
      `rotate(${t * 200 + now * 0.012} 452 320)`
    );
    const glow = smooth(0.16, 0.3, t);
    core.setAttribute(
      "opacity",
      `${0.35 + 0.4 * glow + 0.12 * Math.sin(now * 0.004)}`
    );

    pgs.forEach((c, i) => {
      const u = travel(t, 0.36 + i * 0.013, 0.24);
      const pt = p2.getPointAtLength(u * L2);
      c.setAttribute("cx", `${pt.x}`);
      c.setAttribute("cy", `${pt.y}`);
      c.setAttribute(
        "opacity",
        `${smooth(0.32, 0.38, t) * smooth(0, 0.1, u) * (1 - smooth(0.88, 1, u))}`
      );
    });

    orbs.forEach((o, i) => {
      const [cx, cy] = orbCenters[i];
      const sc = backOut(travel(t, 0.52 + i * 0.05, 0.14));
      const fy = Math.sin(now * 0.0011 + i * 1.7) * 4;
      o.setAttribute(
        "transform",
        `translate(${cx} ${cy + fy}) scale(${Math.max(sc, 0.001)}) translate(${-cx} ${-cy})`
      );
    });

    const draw = travel(t, 0.6, 0.16);
    stem.style.strokeDashoffset = `${Ls * (1 - draw)}`;

    const leaves: [SVGGElement, number, number, number][] = [
      [leaf1, 690, 430, 0.68],
      [leaf2, 690, 388, 0.74],
      [leaf3, 690, 340, 0.8],
    ];
    leaves.forEach(([el, x, y, st]) => {
      if (el) setTF(el, x, y, backOut(travel(t, st, 0.1)));
    });
    if (bud) setTF(bud, 690, 300, backOut(travel(t, 0.86, 0.06)));

    roots.forEach((r, i) => {
      const d = travel(t, 0.84 + i * 0.02, 0.12);
      r.style.strokeDashoffset = `${Lr[i] * (1 - d)}`;
    });

    const sway = Math.sin(now * 0.0011) * 2 * smooth(0.78, 0.96, t);
    plant.setAttribute("transform", `rotate(${sway} 690 470)`);
  };

  if (mode === "hero") {
    const loop = () => {
      const now = performance.now();
      render((0.62 + now / 16000) % 1, now);
    };
    loop();
    gsap.ticker.add(loop);
    return () => {
      gsap.ticker.remove(loop);
    };
  }

  const loopJ = () => {
    render(progressRef?.current ?? 0, performance.now());
  };
  loopJ();
  gsap.ticker.add(loopJ);
  return () => {
    gsap.ticker.remove(loopJ);
  };
}

export default function StoryScene({ mode, progressRef }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = boxRef.current;
    if (!root) return;
    let cleanup: (() => void) | undefined;
    try {
      cleanup = initScene(root, mode, progressRef);
    } catch {
      return;
    }
    return cleanup;
  }, [mode, progressRef]);

  return (
    <div ref={boxRef} className="story-box-inner" aria-hidden="true">
      <svg viewBox="0 0 900 620" className="story-svg">
        <defs>
          <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4CAF72" />
            <stop offset="1" stopColor="#1E6B43" />
          </linearGradient>
          <linearGradient id="gBlob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#A79467" />
            <stop offset="1" stopColor="#6E5F42" />
          </linearGradient>
          <radialGradient id="gCore" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#EAF6EC" stopOpacity="0.95" />
            <stop offset="1" stopColor="#DDEEDF" stopOpacity="0.25" />
          </radialGradient>
        </defs>

        <g id="blob">
          <path
            d="M150 395 C185 392 216 415 221 455 C226 496 200 529 154 531 C108 533 80 505 84 462 C88 421 116 398 150 395 Z"
            fill="url(#gBlob)"
            opacity="0.92"
          />
          <circle cx="128" cy="446" r="9" fill="#5C4F35" opacity="0.55" />
          <circle cx="168" cy="478" r="7" fill="#5C4F35" opacity="0.45" />
          <circle cx="152" cy="428" r="5" fill="#5C4F35" opacity="0.4" />
          <text x="152" y="565" textAnchor="middle" className="svg-label">
            WASTE SLURRY
          </text>
        </g>

        <path
          id="p1"
          d="M228 462 C330 462 340 330 452 322"
          fill="none"
          stroke="#C5B98F"
          strokeWidth="2"
          strokeDasharray="1 9"
          strokeLinecap="round"
          opacity="0.55"
        />

        <g id="reactor">
          <circle cx="452" cy="320" r="80" fill="none" stroke="#1E6B43" strokeWidth="1.6" strokeDasharray="4 10" opacity="0.55" />
          <g id="ringRot">
            <circle cx="452" cy="320" r="68" fill="none" stroke="#1E6B43" strokeWidth="1.4" strokeDasharray="30 14" opacity="0.6" />
            <circle cx="452" cy="252" r="5" fill="#2E8B57" />
            <circle cx="393" cy="354" r="4" fill="#8FBC8F" />
            <circle cx="511" cy="354" r="4" fill="#8FBC8F" />
          </g>
          <g id="core" opacity="0.35">
            <circle cx="452" cy="320" r="56" fill="url(#gCore)" stroke="#FFFFFF" strokeWidth="2" />
          </g>
          <text x="452" y="428" textAnchor="middle" className="svg-label">
            RECOVERY
          </text>
        </g>

        <path
          id="p2"
          d="M512 342 C600 380 600 440 664 464"
          fill="none"
          stroke="#A9CDB6"
          strokeWidth="2"
          strokeDasharray="1 9"
          strokeLinecap="round"
          opacity="0.55"
        />

        <path d="M598 486 Q690 434 782 486 Q690 512 598 486 Z" fill="#8A7458" opacity="0.4" />
        <line x1="560" y1="487" x2="830" y2="487" stroke="#132A1E" strokeOpacity="0.12" strokeWidth="1" />

        <g className="dust">
          <circle cx="300" cy="180" r="3" fill="#1E6B43" opacity="0.18" />
          <circle cx="560" cy="120" r="2.5" fill="#1E6B43" opacity="0.15" />
          <circle cx="820" cy="330" r="3" fill="#1E6B43" opacity="0.15" />
          <circle cx="240" cy="300" r="2" fill="#B98A2F" opacity="0.25" />
          <circle cx="740" cy="90" r="2" fill="#1E6B43" opacity="0.18" />
        </g>

        <g id="plant">
          <path className="root" d="M690 500 C688 525 680 545 668 562" fill="none" stroke="#6E5B3F" strokeWidth="2.5" strokeLinecap="round" />
          <path className="root" d="M690 502 C694 530 702 550 716 566" fill="none" stroke="#6E5B3F" strokeWidth="2.5" strokeLinecap="round" />
          <path className="root" d="M690 501 C690 528 690 552 690 575" fill="none" stroke="#6E5B3F" strokeWidth="2.5" strokeLinecap="round" />
          <path className="root" d="M690 503 C682 522 670 532 655 538" fill="none" stroke="#6E5B3F" strokeWidth="2.5" strokeLinecap="round" />
          <path id="stem" d="M690 486 C688 440 694 396 690 352 C688 332 690 318 690 306" fill="none" stroke="#1E6B43" strokeWidth="5" strokeLinecap="round" />
          <g id="leaf1">
            <path d="M690 430 C655 428 628 408 622 378 C652 376 682 396 690 430 Z" fill="url(#gLeaf)" />
          </g>
          <g id="leaf2">
            <path d="M690 388 C725 384 750 362 754 334 C724 334 698 356 690 388 Z" fill="url(#gLeaf)" />
          </g>
          <g id="leaf3">
            <path d="M690 340 C668 336 652 322 648 304 C668 304 684 318 690 340 Z" fill="url(#gLeaf)" />
          </g>
          <g id="bud">
            <circle cx="690" cy="300" r="8" fill="#2E8B57" />
          </g>
        </g>

        <g className="orb">
          <circle cx="612" cy="238" r="24" fill="rgba(255,255,255,0.9)" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="612" y="244" textAnchor="middle" className="svg-orb">N</text>
        </g>
        <g className="orb">
          <circle cx="768" cy="228" r="24" fill="rgba(255,255,255,0.9)" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="768" y="234" textAnchor="middle" className="svg-orb">P</text>
        </g>
        <g className="orb">
          <circle cx="692" cy="172" r="24" fill="rgba(255,255,255,0.9)" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="692" y="178" textAnchor="middle" className="svg-orb">K</text>
        </g>

        <circle className="pm" cx="0" cy="0" r="4.5" fill="#7C6C4C" />
        <circle className="pm" cx="0" cy="0" r="4" fill="#7C6C4C" />
        <circle className="pm" cx="0" cy="0" r="5" fill="#8B7B5A" />
        <circle className="pm" cx="0" cy="0" r="3.5" fill="#7C6C4C" />
        <circle className="pm" cx="0" cy="0" r="4.5" fill="#8B7B5A" />
        <circle className="pm" cx="0" cy="0" r="4" fill="#7C6C4C" />
        <circle className="pm" cx="0" cy="0" r="3.5" fill="#8B7B5A" />

        <circle className="pg" cx="0" cy="0" r="4.5" fill="#2E8B57" />
        <circle className="pg" cx="0" cy="0" r="4" fill="#3FA06B" />
        <circle className="pg" cx="0" cy="0" r="5" fill="#2E8B57" />
        <circle className="pg" cx="0" cy="0" r="3.5" fill="#3FA06B" />
        <circle className="pg" cx="0" cy="0" r="4.5" fill="#2E8B57" />
        <circle className="pg" cx="0" cy="0" r="4" fill="#3FA06B" />
        <circle className="pg" cx="0" cy="0" r="3.5" fill="#2E8B57" />
      </svg>
    </div>
  );
}
