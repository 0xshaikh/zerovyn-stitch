import Reveal from "@/components/Reveal";
import ImageSlot from "@/components/ImageSlot";

function SectionHead({
  num,
  eyebrow,
  title,
  sub,
}: {
  num: string;
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <Reveal className="section-head">
      <span className="eyebrow">
        {eyebrow} <span className="sec-num">/ {num}</span>
      </span>
      <h2>{title}</h2>
      {sub ? <p>{sub}</p> : null}
    </Reveal>
  );
}

export function Opportunity() {
  const steps = [
    { n: "01", t: "Waste streams", d: "Industrial, municipal and organic residues identified for evaluation." },
    { n: "02", t: "Recoverable nutrients", d: "Characterization establishes what is present and in what form." },
    { n: "03", t: "Recovery pathways", d: "Whether recovery is technically and economically viable." },
    { n: "04", t: "Resource", d: "Standardized resource products, where evidence supports them." },
  ];

  return (
    <section className="section" id="opportunity">
      <div className="container">
        <SectionHead num="01" eyebrow="The Opportunity" title={<>The problem is not the absence of nutrients.</>} />
        <Reveal>
          <p className="opp-quote">
            It is <em>what happens to them</em> after they enter the waste stream.
          </p>
          <p className="opp-body">
            Across industrial, municipal and organic waste streams, nutrients can
            remain embedded in solids, liquids and process residues — while the
            same nutrients continue to be needed elsewhere. Zerovyn evaluates
            whether those resources can be recovered, refined and developed into
            standardized resource products, wherever the science, safety,
            regulation and economics support it.
          </p>
        </Reveal>
        <div className="opp-steps grid-stretch">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="glass opp-card">
                <span className="num">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p style={{ marginTop: 26, fontSize: 13.5, color: "var(--faint)", maxWidth: 780 }}>
            Not every waste stream is recoverable. Characterization determines
            what is present, what can be recovered, and whether recovery is viable.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Approach() {
  const cards = [
    {
      t: "Recover",
      d: "Valuable nutrients from waste streams",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
      ),
    },
    {
      t: "Refine",
      d: "Develop recovered nutrients into standardized products, subject to validation and regulatory requirements",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v7.31" />
          <path d="M14 9.3V2" />
          <path d="M8.5 2h7" />
          <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
          <path d="M5.52 16h12.96" />
        </svg>
      ),
    },
    {
      t: "Regenerate",
      d: "Evaluate potential benefits for soil health and nutrient-use efficiency",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
        </svg>
      ),
    },
    {
      t: "Sustain",
      d: "Build a circular, resilient and sustainable future",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      ),
    },
  ];

  return (
    <section className="section section-tint" id="approach">
      <div className="container">
        <SectionHead
          num="02"
          eyebrow="The Approach"
          title={<>Four movements, <em>one loop.</em></>}
          sub="Our mission is to build science-driven, sustainable solutions that benefit farmers, industries and the environment."
        />
        <div className="approach-grid grid-stretch">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 90}>
              <div className="glass approach-card">
                <span className="big">0{i + 1}</span>
                <span className="approach-ico">{c.icon}</span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Challenge() {
  const stats = [
    {
      v: "90%",
      p: "Rock phosphate requirement imported",
      s: "Standing Committee on Chemicals & Fertilizers, 18th Lok Sabha (report presented 1 Dec 2025)",
    },
    {
      v: "100%",
      p: "Potash requirement imported",
      s: "Standing Committee on Chemicals & Fertilizers, 18th Lok Sabha (report presented 1 Dec 2025)",
    },
    {
      v: "₹1.86 L Cr",
      p: "Fertilizer subsidy: Revised Estimate, FY 2025–26",
      s: "Union Budget 2026–27, Expenditure Profile, Statement 7 (Ministry of Finance)",
    },
  ];

  const items = [
    {
      n: "01",
      t: "High import dependency",
      d: "India imports all of its potash requirement and around 90% of its rock phosphate raw material. Roughly half of finished phosphatic fertilizer is imported as well.",
      s: "Source: Standing Committee on Chemicals & Fertilizers, 18th Lok Sabha (Dec 2025)",
    },
    {
      n: "02",
      t: "Rising fertilizer subsidy burden",
      d: "₹1.86 lakh crore in fertilizer subsidy at Revised Estimate for FY 2025–26, against a Budget Estimate of ₹1.68 lakh crore. FY 2024–25 closed at ₹1.92 lakh crore in final allocation after Supplementary Demands.",
      s: "Source: Union Budget 2026–27, Expenditure Profile, Statement 7 (Ministry of Finance)",
    },
    {
      n: "03",
      t: "Limited domestic nutrient resources",
      d: "India remains structurally dependent on imported sources for important fertilizer nutrients and raw materials, particularly phosphatic and potassic inputs. More than 80% of domestic urea production also runs on imported natural gas.",
      s: "Source: Standing Committee on Chemicals & Fertilizers, 18th Lok Sabha (Dec 2025)",
    },
    {
      n: "04",
      t: "Soil nutrient imbalance",
      d: "Deficiencies of sulphur, zinc and boron were found across a large share of surveyed Indian soils, alongside a nitrogen-skewed NPK application ratio.",
      s: "Source: ICAR AICRP-MSPE; Shukla, Behera & Prakash, Scientific Reports 11:19760 (2021) — 242,827 samples, 615 districts, 28 states",
    },
  ];

  const rows = [
    { sym: "N", name: "Nitrogen", dom: 75, imp: 25, basis: "of urea consumption", src: "Oman, Saudi Arabia, UAE, China, Russia, Qatar" },
    { sym: "P", name: "Phosphorus", dom: 10, imp: 90, basis: "of rock phosphate raw material", src: "Morocco, Saudi Arabia, Jordan, China, Russia" },
    { sym: "K", name: "Potassium", dom: 0, imp: 100, basis: "of MOP requirement", src: "Canada, Russia, Belarus, Israel, Jordan" },
  ];

  return (
    <section className="section" id="challenge">
      <div className="container">
        <SectionHead num="03" eyebrow="The Challenge" title={<>India imports the nutrients its <em>own waste already contains.</em></>} />

        <div className="challenge-top">
          <Reveal>
            <div className="glass challenge-intro">
              <p>
                National context, published by others. These figures describe the
                gap Zerovyn is evaluating — not results Zerovyn has produced.
              </p>
              <blockquote>
                &ldquo;India spends billions on fertilizer imports while
                recoverable nutrients remain present across multiple waste
                streams.&rdquo;
              </blockquote>
              <cite>Source: Zerovyn assessment, on Standing Committee and ICAR data</cite>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="glass challenge-media">
              <ImageSlot
                src="/images/challenge-ship.jpg"
                alt="Bulk cargo ship carrying imported fertilizer"
                label="Image yahan aayegi: public/images/challenge-ship.jpg"
                ratio="16 / 11"
              />
              <div className="media-caption">
                <span>Import dependency</span>
                <b>₹1.86 lakh crore / year</b>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="stat-cards grid-stretch">
          {stats.map((s, i) => (
            <Reveal key={s.p} delay={i * 90}>
              <div className="glass stat-card">
                <div className="val">{s.v}</div>
                <p>{s.p}</p>
                <small>{s.s}</small>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="challenge-list grid-stretch">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 70}>
              <div className="glass challenge-item">
                <span className="num">{it.n}</span>
                <div style={{ minWidth: 0 }}>
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                  <small>{it.s}</small>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 style={{ fontSize: 24, margin: "60px 0 18px" }}>
            Import dependency
            <span style={{ display: "block", fontSize: 14.5, fontWeight: 400, color: "var(--muted)", marginTop: 6 }}>
              Where India&rsquo;s primary nutrients actually come from.
            </span>
          </h3>
          <div className="glass import-table">
            <table>
              <thead>
                <tr>
                  <th>Nutrient</th>
                  <th>Domestic</th>
                  <th>Split</th>
                  <th>Imported</th>
                  <th>Key sources</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.sym}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span className="nut-sym">{r.sym}</span>
                        <span className="nut-name">
                          {r.name}
                          <small>{r.basis}</small>
                        </span>
                      </div>
                    </td>
                    <td className="pct" style={{ color: "var(--leaf)" }}>
                      {r.dom === 0 ? "Nil" : `~${r.dom}%`}
                    </td>
                    <td>
                      <div className="bar">
                        <span className="dom" style={{ width: `${r.dom}%` }} />
                        <span className="imp" style={{ width: `${r.imp}%` }} />
                      </div>
                    </td>
                    <td className="pct">~{r.imp}%</td>
                    <td style={{ fontSize: 13, color: "var(--muted)", minWidth: 180 }}>{r.src}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="src-note">
              Source: Standing Committee on Chemicals &amp; Fertilizers, 18th Lok Sabha, report presented 1 December 2025
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type Stream = {
  img: string;
  cat: string;
  t: string;
  d: string;
  chips: [string, string][];
  why: string[];
  src: string;
};

const STREAMS: Stream[] = [
  {
    img: "stream-cbg",
    cat: "Solid & Liquid",
    t: "CBG Digestate",
    d: "By-product of anaerobic digestion in Compressed Bio-Gas plants, generated in large volumes daily. Composition varies with feedstock and digestion regime — no single digestate composition exists.",
    chips: [["N", "Nitrogen"], ["P", "Phosphorus"], ["K", "Potassium"], ["S", "Sulfur"], ["C", "Organic Carbon"]],
    why: [
      "No assured buyer or standardized market for all digestate streams",
      "Storage, handling and transport burden",
      "Variable composition and inconsistent quality",
      "Potential value trapped in an unstandardized residual stream",
    ],
    src: "Source: MoPNG / SATAT documentation and relevant CBG-sector material.",
  },
  {
    img: "stream-stp",
    cat: "Municipal / Urban",
    t: "STP Sludge & Sidestreams",
    d: "Nutrients in sewage treatment systems are distributed differently between sludge, treated effluent and internal liquid sidestreams. Recovery potential depends on plant configuration and operating conditions.",
    chips: [["P", "Phosphorus"], ["N", "Nitrogen"], ["Mg", "Magnesium"], ["Ca", "Calcium"]],
    why: [
      "Nutrient discharge can contribute to eutrophication",
      "Phosphorus can concentrate in sludge and sidestreams",
      "Struvite scaling increases maintenance requirements",
      "Sidestream recovery targets smaller, concentrated flows",
    ],
    src: "Source: CPCB National Inventory of Sewage Treatment Plants; published research on Indian sewage sludge.",
  },
  {
    img: "stream-distillery",
    cat: "High-Strength Liquid",
    t: "Distillery Spent Wash",
    d: "High-strength liquid by-product of molasses-based and grain-based distilleries. Potassium is particularly relevant in molasses-based streams; nitrogen, sulfur and organic matter may also be present.",
    chips: [["K", "Potassium"], ["N", "Nitrogen"], ["S", "Sulfur"], ["C", "Organic Matter"]],
    why: [
      "Very high BOD/COD load and compliance burden",
      "High dissolved-solids concentration",
      "Environmental risk if inadequately managed",
      "Potentially valuable potassium and organic fractions",
    ],
    src: "Source: CPCB Charter for Zero Liquid Discharge in Molasses-Based Distilleries; Environment (Protection) Rules.",
  },
  {
    img: "stream-pressmud",
    cat: "Agro-Industrial Residual",
    t: "Sugar Industry Press Mud",
    d: "Filter cake generated during clarification of sugarcane juice. Contains substantial moisture, organic material, plant nutrients and mineral components — composition varies by process and source.",
    chips: [["N", "Nitrogen"], ["P", "Phosphorus"], ["K", "Potassium"], ["S", "Sulfur"], ["Ca", "Calcium"], ["Mg", "Magnesium"]],
    why: [
      "Large-volume residual from sugar processing",
      "Nutrient-rich relative to many organic residues",
      "High moisture creates handling and transport challenges",
      "Existing low-value utilization may not capture all recoverable value",
    ],
    src: "Source: FAO fertilizer and plant nutrition literature; Indian agricultural references on sugar-industry press mud.",
  },
  {
    img: "stream-poultry",
    cat: "Solid Animal Residual",
    t: "Poultry Litter & Manure",
    d: "Manure combined with bedding material, spilled feed and organic residues. Phosphorus extraction and precipitation from poultry litter — including struvite — have been experimentally demonstrated.",
    chips: [["N", "Nitrogen"], ["P", "Phosphorus"], ["K", "Potassium"], ["Ca", "Calcium"], ["Mg", "Magnesium"]],
    why: [
      "Nutrient-rich organic residual",
      "Phosphorus can accumulate in animal-production systems",
      "Storage can create odor and nutrient-loss issues",
      "Potential for nutrient extraction beyond land application",
    ],
    src: "Source: Published nutrient-recovery research; IIT Bombay research on phosphorus recovery from poultry litter.",
  },
  {
    img: "stream-dairy",
    cat: "High-Organic Liquid",
    t: "Dairy Processing Wastewater",
    d: "Generated from milk processing, cleaning operations and dairy-product manufacturing. Nitrogen and phosphorus concentrations vary substantially across dairy wastewater streams.",
    chips: [["N", "Nitrogen"], ["P", "Phosphorus"], ["K", "Potassium"], ["Ca", "Calcium"]],
    why: [
      "High organic load requiring treatment",
      "Nutrients diluted across large liquid volumes",
      "Process and cleaning practices affect composition",
      "Potential for combined water, carbon and nutrient recovery",
    ],
    src: "Evaluation focus: nutrient concentration, organic load, contaminant profile, ETP configuration and concentration cost.",
  },
  {
    img: "stream-food",
    cat: "High-Organic Liquid",
    t: "Food Processing Wastewater",
    d: "Wastewater from washing, processing, product losses and cleaning. Highly heterogeneous — fruit and vegetable, starch, meat and beverage facilities produce substantially different waste profiles.",
    chips: [["N", "Nitrogen"], ["P", "Phosphorus"], ["K", "Potassium"], ["C", "Organic Carbon"]],
    why: [
      "High organic loading with large variability between industries",
      "Nutrients can be diluted in wastewater",
      "Existing treatment often focuses on compliance, not recovery",
      "Opportunity to combine carbon and nutrient recovery",
    ],
    src: "Evaluation focus: feedstock characterization, nutrient concentration, contaminant profile, volume and existing infrastructure.",
  },
  {
    img: "stream-slaughter",
    cat: "High-Nutrient Organic",
    t: "Slaughterhouse Wastewater",
    d: "Generated during animal processing through washing, blood handling and rendering-related operations. Requires conservative evaluation due to pathogen control, fats and oils, contaminants and regulation.",
    chips: [["N", "Nitrogen"], ["P", "Phosphorus"], ["K", "Potassium"], ["Ca", "Calcium"]],
    why: [
      "High nitrogen and organic loading",
      "Nutrients currently managed primarily as pollutants",
      "Potential for recovery alongside treatment",
      "Requires strict contaminant and pathogen management",
    ],
    src: "Evaluation focus: nutrient concentration, pathogen profile, fats and oils, treatment configuration and regulations.",
  },
];

export function Streams() {
  return (
    <section className="section section-tint" id="streams">
      <div className="container">
        <SectionHead num="04" eyebrow="Waste Streams" title={<>Where recovery opportunities <em>may exist.</em></>} />
        <Reveal>
          <p className="streams-intro">
            The central question is not whether a nutrient exists somewhere in
            the stream. It is whether that nutrient occurs at a concentration,
            chemical form, purity and recovery cost that can support a viable
            pathway. The streams below are under evaluation, not assumed
            feedstocks.
          </p>
        </Reveal>
        <div className="streams-grid grid-stretch">
          {STREAMS.map((s, i) => (
            <Reveal key={s.t} delay={(i % 2) * 90}>
              <article className="glass stream-card">
                <div className="stream-media">
                  <ImageSlot
                    src={`/images/${s.img}.jpg`}
                    alt={s.t}
                    label={`Image: public/images/${s.img}.jpg`}
                    ratio="16 / 9"
                  />
                </div>
                <div className="stream-body">
                  <div className="stream-tag">
                    <span className="cat">{s.cat}</span>
                    <span className="st">Full evaluation</span>
                  </div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <div className="chips">
                    {s.chips.map(([sym, name]) => (
                      <span className="chip" key={sym + name}>
                        <b>{sym}</b> {name}
                      </span>
                    ))}
                    <span className="chip">
                      <b>+</b> Micronutrients
                    </span>
                  </div>
                  <div className="stream-why">
                    <h4>Why it matters</h4>
                    <ul>
                      {s.why.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="stream-src">{s.src}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Science() {
  const ions: [string, string][] = [
    ["Mg²⁺", "Magnesium"],
    ["PO₄³⁻", "Phosphate"],
    ["NH₄⁺", "Ammonium"],
    ["6 H₂O", "Water"],
  ];

  return (
    <section className="section" id="method">
      <div className="container">
        <SectionHead num="05" eyebrow="Method" title={<>Established principles, <em>real streams.</em></>} />
        <Reveal>
          <p className="streams-intro" style={{ marginTop: -34 }}>
            Nutrient recovery is established science operating commercially
            elsewhere. What is open is applicability — feedstock variability,
            contaminant limits, regulatory pathway and unit economics all change
            with the stream and the geography. Zerovyn evaluates and adapts
            established nutrient-recovery principles through laboratory
            characterization, technical validation, pilot testing and
            techno-economic assessment.
          </p>
        </Reveal>

        <div className="science-grid grid-stretch">
          <Reveal>
            <div className="glass method-card">
              <span className="eyebrow">Working Hypothesis</span>
              <div className="method-media">
                <ImageSlot
                  src="/images/method-lab.jpg"
                  alt="Laboratory characterization of waste stream samples"
                  label="Image: public/images/method-lab.jpg"
                  ratio="16 / 8"
                />
              </div>
              <h3>A proposition to be tested, not a finding.</h3>
              <p>
                That appropriate separation, recovery and formulation
                technologies may enable nutrient-rich waste streams to become
                standardized resource products with potential agricultural or
                industrial value.
              </p>
              <p>
                Feedstock too variable to process consistently, contaminants
                above applicable regulatory limits, or recovery costs above the
                delivered cost of the alternative nutrient would each disqualify
                a stream. Any of those outcomes is a valid result.
              </p>
              <div className="method-note">
                <b>Scientific note — </b>
                No recovery efficiency, product specification or economic figure
                is published on this site, because none has been established
                yet. Results will be reported with their methods and limits —
                including the negative ones.
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass struvite-card">
              <span className="eyebrow">Science in Practice</span>
              <h3 style={{ marginTop: 18 }}>One crystal carries three nutrients.</h3>
              <div style={{ margin: "16px 0 4px" }}>
                <div className="struvite-formula">MgNH₄PO₄·6H₂O</div>
                <div className="struvite-sub">Struvite · Magnesium Ammonium Phosphate Hexahydrate</div>
              </div>
              <p>
                When magnesium, ammonium and phosphate meet in roughly equal
                molar proportion at controlled alkaline pH — commonly cited as
                pH 8 to 9.5 — they crystallise out of solution together as a
                solid mineral, which reactor design then grows into
                fertilizer-grade granules. Three nutrients recovered in a single
                solid, from a liquid they were previously dissolved in.
              </p>
              <div className="ion-grid">
                {ions.map(([f, n]) => (
                  <div className="ion" key={f}>
                    <b>{f}</b>
                    <span>{n}</span>
                  </div>
                ))}
              </div>
              <div className="struvite-note">
                Struvite is one established pathway being evaluated as an
                example. Zerovyn is evaluating multiple recovery pathways,
                technologies and potential products depending on waste-stream
                composition and economics.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  const stages = [
    { t: "Source identification", d: "Identify and shortlist nutrient-bearing industrial, municipal and organic waste sources." },
    { t: "Sample collection", d: "Collect representative samples across seasons and operating conditions." },
    { t: "Laboratory characterization", d: "Analyze nutrient profile, heavy metals, pathogens and physical parameters." },
    { t: "Bench-scale testing", d: "Evaluate separation and recovery routes at bench scale to establish what is worth piloting." },
    { t: "Pilot-scale trials", d: "Validate recovery efficiency, process stability and equipment performance on real feedstock." },
    { t: "Product development", d: "Develop recovered nutrients into granular or liquid formulations against applicable specifications." },
    { t: "Techno-economic evaluation", d: "Assess capital and operating cost, revenue potential, payback and sensitivity." },
    { t: "Scale-up assessment", d: "Assess whether evidence supports scale-up. A decision not to proceed is a legitimate outcome." },
  ];

  const framework = [
    { t: "Physical parameters", d: "Moisture, pH, EC, TDS, TSS, VSS, Colour, Odour, Particle size" },
    { t: "Chemical parameters", d: "Total N, NH₄⁺-N, P (total, PO₄³⁻), K, S, Organic carbon, C/N ratio, Alkalinity, COD, BOD" },
    { t: "Heavy metals", d: "Pb, Cd, Cr, Ni, Cu, Zn, As, Hg — against applicable regulatory requirements" },
    { t: "Contaminant & safety", d: "Residual organics, salinity and sodicity indicators, stream-specific contaminants" },
    { t: "Biological parameters", d: "Pathogens (E. coli, Salmonella), Total coliform, Helminth eggs" },
    { t: "Agronomic parameters", d: "Plant-available nutrients, Organic matter quality, Germination, Phytotoxicity tests" },
  ];

  const precedents = [
    { n: "01", b: "Ostara", c: "Canada / USA", p: "Pearl® struvite crystallization" },
    { n: "02", b: "CNP CYCLES", c: "Germany", p: "AirPrex® magnesium ammonium phosphate recovery" },
    { n: "03", b: "Veolia Water Technologies", c: "France", p: "Struvia™ crystallization" },
    { n: "04", b: "SUEZ", c: "France", p: "PhosphoGREEN struvite recovery" },
  ];

  return (
    <section className="section section-tint" id="workflow">
      <div className="container">
        <SectionHead num="06" eyebrow="Workflow" title={<>Source to scale, <em>in eight stages.</em></>} />
        <div className="flow-grid grid-stretch">
          {stages.map((s, i) => (
            <Reveal key={s.t} delay={(i % 4) * 80}>
              <div className="glass flow-card">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass framework">
            <h3>Analytical framework</h3>
            <p>
              This is the framework analyses are selected from, not a panel
              every sample receives. Which tests a sample requires is determined
              by the feedstock, the recovery route, the intended application and
              applicable regulatory requirements.
            </p>
            <div className="framework-grid">
              {framework.map((f, i) => (
                <div className="framework-item" key={f.t}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h4>{f.t}</h4>
                  <p>{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="precedents">
          <h3>Commercial precedents</h3>
          <div className="precedent-grid grid-stretch">
            {precedents.map((p) => (
              <div className="glass precedent" key={p.b}>
                <span className="num">{p.n}</span>
                <b>{p.b}</b>
                <span>{p.c}</span>
                <small>{p.p}</small>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12.5, color: "var(--faint)", maxWidth: 860 }}>
            These examples demonstrate commercial deployment of nutrient-recovery
            principles. They do not constitute evidence that the same recovery
            rates, economics or regulatory outcomes will apply to Indian waste
            streams or to Zerovyn. None of these organizations has any
            relationship with Zerovyn.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Platform() {
  const stages = [
    { t: "Characterize", d: "Establish the nutrient profile, contaminant load and physical properties of the stream.", q: "What is actually in this stream?" },
    { t: "Recover", d: "Evaluate which physical, chemical or biological recovery pathways suit that composition.", q: "Which pathway does this chemistry support?" },
    { t: "Refine", d: "Separate, concentrate and condition recovered fractions into a material with consistent properties.", q: "Can the output be made consistent?" },
    { t: "Formulate", d: "Develop standardized resource or product forms where technically and commercially viable.", q: "Is there a product worth making here?" },
    { t: "Validate", d: "Assess quality, safety, agronomic performance, regulatory requirements and economics.", q: "Does it hold up under all five tests?" },
  ];

  const difficulty = [
    { t: "Variable feedstocks", d: "Waste-stream composition changes with source, season, process conditions and site management. A recovery pathway has to tolerate a range rather than a specification." },
    { t: "Contaminants", d: "Heavy metals, pathogens and other contaminants can travel the same routes that concentrate nutrients. Product limits apply regardless of origin." },
    { t: "Process performance", d: "A pathway that performs well on a synthetic solution in a laboratory can lose selectivity, foul, or drift out of specification on real feedstock." },
    { t: "Economics", d: "Most streams are dilute, and moving and heating water is where the cost goes. Technical recoverability and commercial viability are different questions." },
  ];

  const values = [
    { t: "Science-led", d: "Data-driven research and evidence-based solutions" },
    { t: "Sustainable", d: "Environmentally responsible and resource efficient" },
    { t: "Impact driven", d: "Real impact for farmers, soil health and the economy" },
    { t: "Collaborative", d: "Open to partnerships and knowledge collaboration" },
  ];

  return (
    <section className="section" id="platform">
      <div className="container">
        <SectionHead
          num="07"
          eyebrow="What Zerovyn is building"
          title={<>A platform for evaluating <em>nutrient-recovery pathways.</em></>}
          sub="Nutrient recovery is not one machine. It is a sequence of decisions, and which unit operations a stream needs depends entirely on what characterization finds in it."
        />
        <div className="platform-grid grid-stretch">
          {stages.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <div className="glass platform-card">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <div className="platform-q">{s.q}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="platform-note">
            Each stage is gated on the one before it. A stream that fails
            characterization is never carried into recovery, and a fraction that
            cannot be made consistent is never formulated — which is why the
            programme is designed to stop early rather than arrive at a
            predetermined answer.
          </p>
        </Reveal>

        <Reveal className="difficulty">
          <h3>The chemistry is rarely the obstacle.</h3>
          <p>
            Nutrient recovery has been demonstrated in laboratories for decades.
            What decides whether a pathway reaches a real plant is everything
            around the chemistry — and each of the four below can end a project
            on its own.
          </p>
          <div className="difficulty-grid grid-stretch">
            {difficulty.map((d, i) => (
              <div className="glass difficulty-item" key={d.t}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div style={{ minWidth: 0 }}>
                  <h4>{d.t}</h4>
                  <p>{d.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="values-grid">
          {values.map((v) => (
            <div className="glass value-card" key={v.t}>
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h4>{v.t}</h4>
              <p>{v.d}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Roadmap() {
  const stages = [
    {
      t: "Evaluate",
      tag: "Current stage",
      current: true,
      items: ["Priority opportunity identification", "Waste-stream characterization", "Nutrient mapping", "Regulatory assessment", "Technology screening"],
    },
    {
      t: "Validate",
      tag: "Next stage",
      items: ["Bench-scale testing", "Recovery pathway comparison", "Product characterization", "Safety assessment"],
    },
    {
      t: "Pilot",
      tag: "Planned",
      items: ["Pilot-scale validation", "Process stability", "Product consistency", "Operating-cost evaluation"],
    },
    {
      t: "Demonstrate",
      tag: "Planned",
      items: ["Larger-scale demonstration", "Techno-economic validation", "Regulatory pathway", "Commercial feasibility"],
    },
    {
      t: "Scale",
      tag: "Future",
      items: ["Commercial deployment, subject to validated justification"],
    },
  ];

  return (
    <section className="section section-tint" id="roadmap">
      <div className="container">
        <SectionHead
          num="08"
          eyebrow="Development Roadmap"
          title={<>Five stages, <em>one has started.</em></>}
          sub="Progress here is gated on evidence, not on a calendar. Each stage begins when the one before it produces a result that justifies continuing — and a result that does not justify continuing is a legitimate place to stop."
        />
        <div className="roadmap grid-stretch">
          {stages.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <div className={`glass stage ${s.current ? "current" : ""}`}>
                <span className="dot" />
                <span className="tag">{s.tag}</span>
                <h3>{s.t}</h3>
                {s.current && <div className="sub">Where we are today</div>}
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="roadmap-note">
            No timelines, production volumes or milestone dates are published,
            because none have been committed to. This roadmap describes order
            and dependency, not schedule.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
