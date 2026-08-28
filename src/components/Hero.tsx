import StoryScene from "@/components/StoryScene";
import Reveal from "@/components/Reveal";

function Silk() {
  return (
    <svg
      className="hero-silk"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silk1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DDE8D2" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#C4D9BC" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="silk2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D3E2C6" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#E9EFE0" stopOpacity="0.06" />
        </linearGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <path
        d="M 880 -100 C 640 220 1180 340 900 560 C 700 720 1060 820 980 1000"
        stroke="url(#silk1)"
        strokeWidth="130"
        fill="none"
        filter="url(#soft)"
        strokeLinecap="round"
      />
      <path
        d="M 1120 -140 C 900 200 1420 380 1120 620 C 940 770 1260 860 1200 1040"
        stroke="url(#silk2)"
        strokeWidth="90"
        fill="none"
        filter="url(#soft)"
        strokeLinecap="round"
      />
    </svg>
  );
}

const STRIP = [
  {
    title: "Recover",
    strong: "More Nutrients",
    sub: "From waste streams",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
  {
    title: "Reduce",
    strong: "Dependency",
    sub: "On external inputs",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
  },
  {
    title: "Build",
    strong: "Circular Value",
    sub: "For a sustainable future",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 16v-5" />
        <path d="M12 16V8" />
        <path d="M17 16v-9" />
      </svg>
    ),
  },
  {
    title: "Protect",
    strong: "Our Planet",
    sub: "For generations to come",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <Silk />

      <div className="hero-inner">
        <div className="hero-copy">
          <Reveal>
            <span className="hero-badge">
              <i />
              Nutrient Intelligence
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1>
              Waste is a nutrient
              <br />
              <em>in the wrong place.</em>
              <span className="h1-line">
                We are building
                <span className="grad-text"> the way back.</span>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="hero-sub">
              Zerovyn evaluates scientific pathways to recover nutrients from
              India&rsquo;s industrial and organic waste streams — and develop
              them into standardized resources for agriculture.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="hero-actions">
              <a href="#journey" className="btn btn-primary">
                Follow the Journey <span className="arr">→</span>
              </a>
              <a href="#contact" className="btn btn-glass">
                Start a Conversation
              </a>
            </div>
          </Reveal>
          <Reveal delay={340}>
            <div className="hero-meta">
              <span className="meta-chip">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Evaluation Stage
              </span>
              <span className="meta-chip">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Mumbai, Maharashtra, India
              </span>
            </div>
          </Reveal>
        </div>

        <div className="hero-visual">
          <div className="glass story-frame hero-frame">
            <StoryScene mode="hero" />
            <div className="frame-caption">
              <span>Waste → Recovery → Nutrients → Soil</span>
              <b>The Zerovyn Loop</b>
            </div>
          </div>
        </div>
      </div>

      <div className="container hero-strip">
        <div className="glass">
          {STRIP.map((s, i) => (
            <div className="strip-item" key={i}>
              <span className="strip-ico">{s.icon}</span>
              <div>
                <b>
                  <span>{s.title}</span> {s.strong}
                </b>
                <span className="strip-sub">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
