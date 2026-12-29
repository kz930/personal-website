/* ============================================================
   Kary's World — full app
   Terminal landing → animated welcome → portfolio sections
   ============================================================ */

const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mode": "day",
  "accentColor": "#c4714a"
} /*EDITMODE-END*/;

/* ---------- TERMINAL LANDING (full screen) ---------- */
function Landing({ onEnter, exiting }) {
  const script = [
  { type: "cmd", prompt: "kary@world", path: "~", text: "whoami" },
  { type: "out", text: "kary zheng — software engineer" },
  { type: "blank" },
  { type: "cmd", prompt: "kary@world", path: "~", text: "open ./world" }];


  const [lineIdx, setLineIdx] = useState(0); // current line being typed
  const [charIdx, setCharIdx] = useState(0); // chars typed in current line
  const [doneTyping, setDoneTyping] = useState(false);

  // any key or click finishes the typing instantly
  useEffect(() => {
    if (doneTyping) return;
    const skip = () => {setLineIdx(script.length);setCharIdx(0);};
    window.addEventListener("keydown", skip);
    window.addEventListener("pointerdown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, [doneTyping]);

  // once typing finishes, walk in automatically
  useEffect(() => {
    if (!doneTyping) return;
    const t = setTimeout(onEnter, 250);
    return () => clearTimeout(t);
  }, [doneTyping]);

  useEffect(() => {
    if (lineIdx >= script.length) {setDoneTyping(true);return;}
    const line = script[lineIdx];
    const target = line.text || "";

    // for non-typed lines (blank, output), pause briefly then advance
    if (line.type === "blank" || line.type === "out") {
      const t = setTimeout(() => {setLineIdx(lineIdx + 1);setCharIdx(0);}, line.type === "out" ? 160 : 50);
      return () => clearTimeout(t);
    }

    if (charIdx < target.length) {
      const delay = 14 + Math.random() * 16;
      const t = setTimeout(() => setCharIdx(charIdx + 1), delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {setLineIdx(lineIdx + 1);setCharIdx(0);}, 100);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx]);

  const renderLine = (line, idx, isCurrent) => {
    if (line.type === "blank") return <div className="term-line" key={idx}>&nbsp;</div>;
    if (line.type === "out") {
      return (
        <div className="term-line" key={idx}>
          <span className={line.accent ? "accent" : "out"}>{line.text}</span>
        </div>);

    }
    const shownText = isCurrent ? line.text.slice(0, charIdx) : line.text;
    return (
      <div className="term-line" key={idx}>
        <span className="prompt">{line.prompt}</span>
        <span>:</span>
        <span className="path">{line.path}</span>
        <span>$ </span>
        <span className="cmd">{shownText}</span>
        {isCurrent && <span className="cursor"></span>}
      </div>);

  };

  return (
    <div className={"landing" + (exiting ? " exit" : "")}>
      <div className="landing-terminal">
        <div className="term-bar">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="title">kary — zsh — 80×24</span>
        </div>
        <div className="term-body">
          {script.slice(0, lineIdx + 1).map((l, i) => renderLine(l, i, i === lineIdx && !doneTyping))}
          {doneTyping &&
          <div className="term-line">
              <span className="prompt">kary@world</span>
              <span>:</span>
              <span className="path">~</span>
              <span>$ </span>
              <span className="cursor"></span>
            </div>
          }
        </div>
      </div>
    </div>);

}

/* ---------- WELCOME (animated splash) ---------- */
function Welcome() {
  const marquee = [
  "software engineer", "open source @ apache texera", "uc irvine", "cs + psych",
  "ai / ml research", "full-stack builder", "matcha enthusiast",
  "k-pop on every walk"];

  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 50);
    return () => clearTimeout(t);
  }, []);
  return (
    <section className="welcome" id="welcome">
      <p className="hero-eyebrow">welcome to Kary's world <span aria-hidden="true">✦</span></p>
      <h1>Kary Zheng</h1>
      <p className="hero-tagline">Software engineer building apps, data tools, and research simulations.</p>
      <p className="hero-id">
        <span>Open source at Apache Texera</span><span className="sep"> · </span>
        <span>CS + Psych at UC Irvine</span><span className="sep"> · </span>
        <span>Open to SWE internships and full-time roles</span>
      </p>

      <div className="hero-links">
        <a className="hero-link primary" href="resume.pdf" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M14 2v6h6M8 13h8M8 17h5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          Résumé
        </a>
        <a className="hero-link" href="https://github.com/kz930" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
          GitHub
        </a>
        <a className="hero-link" href="https://www.linkedin.com/in/kary-zheng-30451b244/" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
          LinkedIn
        </a>
        <a className="hero-link" href="mailto:zhengj29@uci.edu">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Email
        </a>
      </div>

      <div className={"welcome-marquee" + (revealed ? " in" : "")}>
        <div className="marquee-track">
          {[...marquee, ...marquee].map((w, i) =>
          <span key={i}>
              {w} <span className="star">✦</span>
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        className={"scroll-cue" + (revealed ? " in" : "")}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}>
        scroll to dive in
      </button>
    </section>);

}

/* ---------- ISOMETRIC ROOM ---------- */
function IsoRoom() {
  return (
    <img src="public/assets/bedroom.webp" alt="isometric illustration of a small bedroom with desk, bed, plants, and a window" width="640" height="640" loading="lazy" />
  );
}


/* ---------- TOP NAV ---------- */
function TopNav({ onLamp, mode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={"topnav" + (scrolled ? " scrolled" : "")}>
      <a href="#welcome" className="logo">Kary Zheng</a>
      <nav className="nav-links">
        <a href="#about">about</a>
        <a href="#experience">experience</a>
        <a href="#projects">projects</a>
        <a href="#publications">publications</a>
        <a href="#skills">skills</a>
        <a href="#extras">fun</a>
        <a href="#contact">contact</a>
      </nav>
      <a className="nav-resume" href="resume.pdf" target="_blank" rel="noreferrer">résumé ↗</a>
    </header>);

}

/* ---------- LAMP CORD (day/night) ---------- */
function LampCord({ mode, onPull }) {
  const [pulling, setPulling] = useState(false);
  const handle = () => {
    setPulling(true);
    onPull();
    setTimeout(() => setPulling(false), 500);
  };
  return (
    <div className="lamp-toggle" title={mode === "day" ? "turn off the light" : "turn on the light"}>
      <div className={"lamp-cord" + (pulling ? " pulled" : "")} onClick={handle}></div>
      <div className="lamp-knob" onClick={handle}></div>
    </div>);

}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section className="about container" id="about">
      <div className="about-grid">
        <div>
          <h2>About<br /><em>Kary.</em></h2>
          <div className="about-facts">
            {["UC Irvine", "B.S. Computer Science", "B.A. Psychological Science", "ICS Honors", "GPA 3.95"].map((f) => (
              <span key={f} className="about-tag">{f}</span>
            ))}
          </div>
        </div>
        <div className="about-body">
          <p>
            My work is shaped by both sides of my background: computer
            science teaches me how to build reliable systems, while
            psychology helps me understand how people think, learn, and make
            decisions. I'm especially interested in technology that connects
            strong engineering with human needs, and in making complex
            ideas feel clear, useful, and approachable.
          </p>
          <p>
            I enjoy building full-stack applications, AI-powered tools,
            backend systems, and research simulations — with interests in
            learning technology, healthcare technology, human-centered
            product design, reinforcement learning, and intelligent systems.
          </p>
        </div>
        <div className="room-card">
          <div className="room"><IsoRoom /></div>
          <div className="room-caption">a quiet corner of my own.</div>
        </div>
      </div>
    </section>);

}

/* ---------- PROJECTS ---------- */
const PROJECTS = [
  {
    num: "01",
    title: "Iron Women",
    year: "Dec 2026",
    category: "AI / FITNESS / IMESSAGE",
    summary: "A fitness and food coach for women that lives in iMessage. Text how much time you have and where you are, and get a workout that fits your body, equipment, and cycle.",
    tags: ["Node.js", "LLMs", "iMessage", "Webhooks"],
    highlights: [
      "Built a rules-first coach: tested rules decide workouts, logs, and reminders, while an open model interprets everyday wording.",
      "Added food-photo logging and dinner ideas from what's in the fridge, with server-side checks on model output and built-in fallbacks.",
      "Connected iMessage through Linq webhooks with signature checks and de-duplication, and hashed phone numbers for privacy."
    ],
    href: "https://iron-women-production.up.railway.app",
    linkLabel: "try it live ↗",
    visual: "phoenix",
    image: "public/assets/shots/iron-women.webp",
    imageAlt: "Iron Women home page: a phone showing an iMessage chat where the coach plans a 30-minute home workout that is easy on the knees"
  },
  {
    num: "02",
    title: "LifeLink",
    year: "Apr 2026",
    category: "AI / HEALTHCARE / HARDWARE",
    summary: "AI-powered CPR emergency-response platform with voice coaching, SOS coordination, and live compression feedback.",
    tags: ["React", "TypeScript", "Web Serial"],
    highlights: [
      "Built an AI CPR voice agent with ElevenLabs, delivering real-time CPR instructions through a React/TypeScript frontend.",
      "Integrated Arduino sensor feedback via Web Serial, enabling live compression feedback in an end-to-end demo.",
      "Connected SOS activation, AED routing, volunteer alerts, and patient handoff into a coordinated emergency workflow."
    ],
    href: "https://www.lifelinkfor.us/",
    visual: "lifelink",
    image: "public/assets/shots/lifelink.webp",
    imageAlt: "LifeLink live CPR session: compression-depth meter, breathing prompt, voice coaching and responder map",
    imageFit: "phone"
  },
  {
    num: "03",
    title: "Scalable Search Engine",
    year: "Jan 2026 — Mar 2026",
    category: "SYSTEMS / INFORMATION RETRIEVAL",
    summary: "Disk-based search engine over 50K+ web pages with crawling, inverted indexing, TF-IDF ranking, and sub-300ms query response.",
    tags: ["Python", "Information Retrieval", "Data Structures"],
    highlights: [
      "Engineered a crawler with domain filtering, trap avoidance, and politeness controls to improve crawl quality.",
      "Designed a disk-based inverted index with partial indexing and k-way merging, reducing memory usage at scale.",
      "Developed TF-IDF ranking with HTML tag weighting and term proximity, improving relevance for ranked results."
    ],
    href: null,
    visual: "search"
  },
  {
    num: "04",
    title: "Fabflix",
    year: "Jan 2026 — Mar 2026",
    category: "FULL-STACK / CLOUD",
    summary: "Full-stack movie platform with search, login, a shopping cart, and checkout.",
    tags: ["Java", "MySQL", "REST APIs", "Docker", "Kubernetes", "AWS"],
    highlights: [
      "Developed RESTful APIs using Java Servlets, Tomcat, and MySQL to support modular backend services.",
      "Implemented secure login, session handling, and role-based employee access for customer and admin workflows.",
      "Optimized MySQL queries and full-text search, reducing query response time by ~40%.",
      "Deployed Dockerized microservices on Kubernetes and AWS, enabling load-balanced backend performance."
    ],
    href: null,
    visual: "fabflix",
    image: "public/assets/shots/fabflix.webp",
    imageAlt: "Fabflix movie list: Comedy titles sorted by rating, with sort and page-size controls and add-to-cart buttons",
    imagePos: "left top"
  },
  {
    num: "05",
    title: "Edugen",
    year: "2025",
    category: "AI / EDTECH",
    summary: "AI lesson generator that turns a learning objective into structured slides and narrated instructional videos, grounded in retrieved educational sources.",
    tags: ["Python", "LLMs", "RAG", "Full-Stack"],
    highlights: [
      "Built a retrieval-augmented generation (RAG) pipeline to fetch and rank curriculum-aligned educational content.",
      "Developed a content-structuring pipeline (hook → concept → examples → assessment → recap) for consistent instructional output.",
      "Implemented automated multimedia generation with editable outputs and citation support."
    ],
    href: "https://github.com/kz930/Edugen",
    linkLabel: "view on GitHub ↗",
    visual: "phoenix",
    image: "public/assets/shots/edugen-lesson.webp",
    imageAlt: "An Edugen lesson slide teaching breadth-first search: animated graph on the left, step 4 of 7 with the queue state on the right"
  }
];

const EXTRAS = [
  { num: "a", title: "Rising Stars!", desc: "UX/UI designer for the game's interface, from menus to the in-game HUD. A playable demo is up on itch.io.", year: "Jan — Jun 2025", tags: ["Game Design", "UX/UI"], href: "https://vvilder.itch.io/rising-stars-demo", linkLabel: "play the demo ↗",
    image: "public/assets/shots/rising-stars.webp", imageAlt: "Rising Stars battle screen with the Main Attack, Skills, Act and Items menu",
    bullets: []
  },
  { num: "b", title: "PhoenixConnect", desc: "Hackathon disaster-response web app mapping real-time wildfire data, shelters, and community reports.", year: "Jan 2025", tags: ["Flask", "MongoDB", "REST APIs"], links: [{ label: "view on GitHub ↗", href: "https://github.com/atomar1/phoenixconnect" }, { label: "see on Devpost ↗", href: "https://devpost.com/software/phoenixconnect" }],
    bullets: [
      "Built a disaster response app using NASA and Google Maps APIs to map real-time wildfire data and shelters.",
      "Developed Flask and MongoDB backend services for user reports, improving access to emergency updates."
    ]
  },
  { num: "c", title: "Lingualize", desc: "LLM writing assistant that refines language while tracking changes in emotional tone.", year: "Sep 2024 — Sep 2025", tags: ["Python", "Streamlit", "LLMs", "Emotion Analysis"], href: "https://github.com/Jerry4232/Lingualize", linkLabel: "view on GitHub ↗",
    bullets: [
      "Designed pipeline integrating APIs for emotion analysis and text generation.",
      "Developed Streamlit interface for real-time user interaction.",
      "Evaluated how LLM outputs affect emotional tone using automated analysis."
    ]
  },
  { num: "d", title: "Starlight Supermarket", desc: "A supermarket-management game where I led the overall design direction — gameplay, economy, and progression.", year: "Apr 2025", tags: ["Game Design", "Systems Design", "Economy Balancing"], href: null,
    bullets: [
      "Led the overall game design direction, including core gameplay mechanics, economic systems, and player progression.",
      "Owned macro-level planning (economy balance, content pacing, unlock systems) and micro-level design (product pricing, customer behavior, inventory mechanics).",
      "Delivered detailed design documentation and blueprints to guide both artists and programmers throughout development."
    ]
  }
];

/* real screenshot when we have one, otherwise the drawn illustration */
function openLightbox(e, src, alt) {
  e.preventDefault();
  e.stopPropagation();
  window.dispatchEvent(new CustomEvent("lightbox", { detail: { src, alt } }));
}

function CardVisual({ item }) {
  if (item.image) {
    return (
      <button
        type="button"
        className={"card-shot-btn" + (item.imageFit === "phone" ? " phone" : "")}
        onClick={(e) => openLightbox(e, item.image, item.imageAlt)}
        aria-label={"Enlarge image: " + (item.imageAlt || "")}>
        <img
          className={"card-shot" + (item.imageFit === "contain" ? " contain" : "") + (item.imageFit === "phone" ? " phone" : "")}
          src={item.image}
          alt={item.imageAlt || ""}
          loading="lazy"
          style={item.imagePos ? { objectPosition: item.imagePos } : undefined} />
        <span className="card-shot-zoom" aria-hidden="true">⤢</span>
      </button>);
  }
  return <ProjectVisual kind={item.visual} badge={item.badge} />;
}

function ProjectVisual({ kind, badge }) {
  switch (kind) {
    case "search":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-search" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fcd6c1" />
              <stop offset="1" stopColor="#dce0e9" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-search)" />
          <rect x="20" y="34" width="120" height="22" rx="11" fill="#fff8ee" stroke="#a87850" strokeWidth="0.8" />
          <line x1="30" y1="46" x2="100" y2="46" stroke="#a89090" strokeWidth="0.8" />
          <circle cx="138" cy="45" r="6" fill="none" stroke="#6b4a52" strokeWidth="1.6" />
          <line x1="142" y1="49" x2="148" y2="55" stroke="#6b4a52" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="20" y="74" width="160" height="6" rx="3" fill="#fff8ee" opacity="0.85" />
          <rect x="20" y="86" width="120" height="4" rx="2" fill="#fff8ee" opacity="0.7" />
          <rect x="20" y="100" width="160" height="6" rx="3" fill="#fff8ee" opacity="0.85" />
          <rect x="20" y="112" width="100" height="4" rx="2" fill="#fff8ee" opacity="0.7" />
          <rect x="20" y="126" width="140" height="6" rx="3" fill="#fff8ee" opacity="0.85" />
          <circle cx="14" cy="77" r="2" fill="#e09878" />
          <circle cx="14" cy="103" r="2" fill="#e09878" />
          <circle cx="14" cy="129" r="2" fill="#e09878" />
        </svg>);

    case "fabflix":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-fab" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dce0e9" />
              <stop offset="1" stopColor="#b1979e" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-fab)" />
          <rect x="18" y="22" width="40" height="60" rx="3" fill="#fff8ee" />
          <rect x="64" y="22" width="40" height="60" rx="3" fill="#fff8ee" opacity="0.85" />
          <rect x="110" y="22" width="40" height="60" rx="3" fill="#fff8ee" opacity="0.7" />
          <rect x="156" y="22" width="32" height="60" rx="3" fill="#fff8ee" opacity="0.55" />
          <g fill="#6b4a52" opacity="0.4">
            <rect x="22" y="28" width="3" height="3" />
            <rect x="22" y="36" width="3" height="3" />
            <rect x="22" y="44" width="3" height="3" />
            <rect x="22" y="52" width="3" height="3" />
            <rect x="22" y="60" width="3" height="3" />
            <rect x="22" y="68" width="3" height="3" />
          </g>
          <rect x="22" y="98" width="120" height="14" rx="7" fill="#fff8ee" />
          <rect x="148" y="98" width="36" height="14" rx="7" fill="#e09878" />
          <rect x="22" y="122" width="80" height="5" rx="2.5" fill="#fff8ee" opacity="0.7" />
          <rect x="22" y="132" width="120" height="5" rx="2.5" fill="#fff8ee" opacity="0.5" />
        </svg>);

    case "lifelink":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-life" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fcd6c1" />
              <stop offset="1" stopColor="#ecb8a6" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-life)" />
          <path d="M100 38 Q92 28 84 32 Q74 38 84 50 L100 64 L116 50 Q126 38 116 32 Q108 28 100 38 Z" fill="#c34248" />
          <polyline
            points="20,90 50,90 60,70 70,108 80,60 90,90 130,90 140,78 150,90 180,90"
            fill="none" stroke="#c34248" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <g stroke="#fff8ee" strokeWidth="2" strokeLinecap="round">
            <line x1="42" y1="124" x2="42" y2="138" />
            <line x1="50" y1="118" x2="50" y2="144" />
            <line x1="58" y1="122" x2="58" y2="140" />
            <line x1="66" y1="116" x2="66" y2="146" />
            <line x1="74" y1="120" x2="74" y2="142" />
            <line x1="82" y1="124" x2="82" y2="138" />
          </g>
          <rect x="118" y="116" width="64" height="28" rx="14" fill="#fff8ee" />
          <text x="150" y="135" textAnchor="middle" fontSize="13" fontFamily="serif" fontStyle="italic" fill="#6b4a52">SOS</text>
        </svg>);

    case "pipeline":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-pipe" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dce0e9" />
              <stop offset="1" stopColor="#fcd6c1" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-pipe)" />
          <g stroke="#6b4a52" strokeWidth="1.2" fill="none" opacity="0.6">
            <path d="M52 50 L80 50" />
            <path d="M52 50 Q66 50 66 80 L80 80" />
            <path d="M112 50 Q126 50 126 65 L140 65" />
            <path d="M112 80 Q126 80 126 65 L140 65" />
          </g>
          <rect x="20" y="40" width="32" height="20" rx="4" fill="#fff8ee" stroke="#a87850" strokeWidth="0.8" />
          <rect x="80" y="40" width="32" height="20" rx="4" fill="#fff8ee" stroke="#a87850" strokeWidth="0.8" />
          <rect x="80" y="70" width="32" height="20" rx="4" fill="#fff8ee" stroke="#a87850" strokeWidth="0.8" />
          <rect x="140" y="55" width="40" height="20" rx="4" fill="#e09878" />
          <rect x="20" y="108" width="160" height="34" rx="4" fill="#2f2a2c" opacity="0.85" />
          <text x="30" y="122" fontSize="8" fontFamily="monospace" fill="#b8ce98">def op_148(df):</text>
          <text x="30" y="134" fontSize="8" fontFamily="monospace" fill="#f5e0a8">  ✓ ci passed · 4× faster</text>
        </svg>);

    case "wellness":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-well" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#dee9c5" />
              <stop offset="1" stopColor="#ebe9e2" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-well)" />
          <rect x="30" y="26" width="90" height="108" rx="3" fill="#fff8ee" />
          <rect x="40" y="36" width="56" height="6" rx="1.5" fill="#6b4a52" />
          <rect x="40" y="50" width="70" height="2" rx="1" fill="#a89090" />
          <rect x="40" y="56" width="70" height="2" rx="1" fill="#a89090" />
          <rect x="40" y="62" width="50" height="2" rx="1" fill="#a89090" />
          <rect x="40" y="74" width="70" height="30" rx="2" fill="#dee9c5" />
          <rect x="40" y="112" width="60" height="2" rx="1" fill="#a89090" />
          <rect x="40" y="118" width="44" height="2" rx="1" fill="#a89090" />
          <path d="M150 70 Q142 60 134 64 Q124 70 134 82 L150 96 L166 82 Q176 70 166 64 Q158 60 150 70 Z" fill="#e09878" />
          <path d="M140 118 Q150 104 160 118" fill="none" stroke="#6b8a4a" strokeWidth="2" strokeLinecap="round" />
          <line x1="150" y1="112" x2="150" y2="134" stroke="#6b8a4a" strokeWidth="2" strokeLinecap="round" />
        </svg>);

    case "carl":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-carl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ced6d3" />
              <stop offset="1" stopColor="#dce0e9" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-carl)" />
          <line x1="20" y1="140" x2="180" y2="140" stroke="#a89090" strokeWidth="0.6" />
          <line x1="20" y1="140" x2="20" y2="20" stroke="#a89090" strokeWidth="0.6" />
          <path d="M20 140 Q60 130 100 100 Q140 80 180 60" fill="none" stroke="#e09878" strokeWidth="1.8" />
          <g stroke="#6b4a52" strokeWidth="1" opacity="0.5">
            <line x1="40" y1="50" x2="100" y2="80" />
            <line x1="40" y1="110" x2="100" y2="80" />
            <line x1="100" y1="80" x2="160" y2="50" />
            <line x1="100" y1="80" x2="160" y2="110" />
          </g>
          <g fill="#6b4a52">
            <circle cx="40" cy="50" r="6" />
            <circle cx="40" cy="110" r="6" />
            <circle cx="160" cy="50" r="6" />
            <circle cx="160" cy="110" r="6" />
          </g>
          <circle cx="100" cy="80" r="11" fill="#fff8ee" stroke="#6b4a52" strokeWidth="1" />
          <circle cx="100" cy="80" r="4" fill="#e09878" />
        </svg>);

    case "phoenix":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-ph" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffead9" />
              <stop offset="1" stopColor="#ffd9c6" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-ph)" />
          <path d="M20 30 Q50 20 80 32 L110 28 L150 38 L180 30 L180 130 L150 128 L120 138 L80 132 L40 138 L20 130 Z" fill="#fff8ee" opacity="0.9" />
          <path d="M30 60 Q80 70 140 50" fill="none" stroke="#a89090" strokeWidth="0.8" strokeDasharray="3 2" />
          <path d="M40 100 Q90 90 160 110" fill="none" stroke="#a89090" strokeWidth="0.8" strokeDasharray="3 2" />
          <path d="M80 50 Q86 40 92 50 Q90 60 86 64 Q82 60 80 50 Z" fill="#c34248" />
          <circle cx="86" cy="58" r="2" fill="#f5e0a8" />
          <path d="M138 88 L148 88 L143 76 Z" fill="#6b4a52" />
          <rect x="138" y="86" width="10" height="6" fill="#6b4a52" />
          <circle cx="170" cy="142" r="10" fill="#fff8ee" stroke="#6b4a52" strokeWidth="0.8" />
          <line x1="170" y1="135" x2="170" y2="149" stroke="#c34248" strokeWidth="1.2" />
        </svg>);

    case "research":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-research" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ced6d3" />
              <stop offset="1" stopColor="#dce0e9" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-research)" />
          <line x1="20" y1="140" x2="180" y2="140" stroke="#a89090" strokeWidth="0.6" />
          <line x1="20" y1="140" x2="20" y2="20" stroke="#a89090" strokeWidth="0.6" />
          <path d="M20 140 Q60 130 100 100 Q140 80 180 60" fill="none" stroke="#e09878" strokeWidth="1.8" />
          <g stroke="#6b4a52" strokeWidth="1" opacity="0.5">
            <line x1="40" y1="50" x2="100" y2="80" />
            <line x1="40" y1="110" x2="100" y2="80" />
            <line x1="100" y1="80" x2="160" y2="50" />
            <line x1="100" y1="80" x2="160" y2="110" />
          </g>
          <g fill="#6b4a52">
            <circle cx="40" cy="50" r="6" />
            <circle cx="40" cy="110" r="6" />
            <circle cx="160" cy="50" r="6" />
            <circle cx="160" cy="110" r="6" />
          </g>
          <circle cx="100" cy="80" r="11" fill="#fff8ee" stroke="#6b4a52" strokeWidth="1" />
          <circle cx="100" cy="80" r="4" fill="#e09878" />
        </svg>);

    case "dashboard":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-dash" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffead9" />
              <stop offset="1" stopColor="#fcd6c1" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-dash)" />
          <rect x="18" y="22" width="120" height="116" rx="4" fill="#fff8ee" />
          <line x1="18" y1="38" x2="138" y2="38" stroke="#a89090" strokeWidth="0.5" />
          <line x1="18" y1="56" x2="138" y2="56" stroke="#a89090" strokeWidth="0.5" />
          <line x1="18" y1="74" x2="138" y2="74" stroke="#a89090" strokeWidth="0.5" />
          <line x1="18" y1="92" x2="138" y2="92" stroke="#a89090" strokeWidth="0.5" />
          <line x1="18" y1="110" x2="138" y2="110" stroke="#a89090" strokeWidth="0.5" />
          <line x1="58" y1="22" x2="58" y2="138" stroke="#a89090" strokeWidth="0.5" />
          <line x1="98" y1="22" x2="98" y2="138" stroke="#a89090" strokeWidth="0.5" />
          <rect x="58" y="56" width="40" height="18" fill="#e09878" opacity="0.4" />
          <path d="M148 80 L166 80 M163 76 L168 80 L163 84" stroke="#6b4a52" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="146" y="92" width="38" height="46" rx="3" fill="#fff8ee" />
          <rect x="150" y="124" width="6" height="10" fill="#e09878" />
          <rect x="158" y="118" width="6" height="16" fill="#e09878" />
          <rect x="166" y="110" width="6" height="24" fill="#e09878" />
          <rect x="174" y="104" width="6" height="30" fill="#e09878" />
        </svg>);

    case "teaching":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-teach" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ebe9e2" />
              <stop offset="1" stopColor="#dce0e9" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-teach)" />
          <rect x="18" y="22" width="164" height="88" rx="4" fill="#fff8ee" />
          <rect x="18" y="22" width="164" height="14" rx="4" fill="#dce0e9" />
          <rect x="18" y="32" width="164" height="4" fill="#dce0e9" />
          <circle cx="26" cy="29" r="2" fill="#e09878" />
          <circle cx="34" cy="29" r="2" fill="#f5e0a8" />
          <circle cx="42" cy="29" r="2" fill="#b8ce98" />
          <line x1="28" y1="48" x2="50" y2="48" stroke="#e09878" strokeWidth="1.5" />
          <line x1="56" y1="48" x2="100" y2="48" stroke="#6b4a52" strokeWidth="1.5" />
          <line x1="36" y1="60" x2="80" y2="60" stroke="#a89090" strokeWidth="1.5" />
          <line x1="36" y1="70" x2="120" y2="70" stroke="#a89090" strokeWidth="1.5" />
          <line x1="28" y1="82" x2="60" y2="82" stroke="#e09878" strokeWidth="1.5" />
          <line x1="66" y1="82" x2="140" y2="82" stroke="#6b4a52" strokeWidth="1.5" />
          <line x1="36" y1="94" x2="100" y2="94" stroke="#a89090" strokeWidth="1.5" />
          <g fill="#6b4a52">
            <circle cx="40" cy="130" r="5" />
            <circle cx="60" cy="130" r="5" />
            <circle cx="80" cy="130" r="5" />
            <circle cx="100" cy="130" r="5" />
            <circle cx="120" cy="130" r="5" />
            <circle cx="140" cy="130" r="5" />
            <circle cx="160" cy="130" r="5" />
          </g>
        </svg>);

    case "publication":
      return (
        <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vg-pub" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ced6d3" />
              <stop offset="1" stopColor="#ebe9e2" />
            </linearGradient>
          </defs>
          <rect width="200" height="160" rx="8" fill="url(#vg-pub)" />
          <rect x="40" y="20" width="120" height="120" rx="3" fill="#fff8ee" />
          <rect x="50" y="32" width="80" height="6" rx="1.5" fill="#6b4a52" />
          <rect x="50" y="44" width="60" height="3" rx="1" fill="#a89090" />
          <rect x="50" y="56" width="100" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="62" width="100" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="68" width="80" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="82" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="88" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="94" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="100" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="106" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="50" y="112" width="32" height="2" rx="1" fill="#a89090" />
          <rect x="106" y="82" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="106" y="88" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="106" y="94" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="106" y="100" width="44" height="2" rx="1" fill="#a89090" />
          <rect x="106" y="106" width="32" height="2" rx="1" fill="#a89090" />
          <circle cx="148" cy="128" r={badge && badge.length > 3 ? 12 : 9} fill="#e09878" />
          <text x="148" y="131" textAnchor="middle" fontSize="9" fontFamily="serif" fontStyle="italic" fill="#fff8ee">{badge || "Sci"}</text>
        </svg>);

    default:
      return null;
  }
}

// bullet list; long lists show the first two until "show more" is clicked
function Bullets({ items }) {
  const [open, setOpen] = useState(false);
  const extra = items.length - 2;
  const collapsible = extra >= 2;   // hiding a single bullet isn't worth a tap
  return (
    <>
      <ul className={"project-card-bullets" + (open || !collapsible ? " open" : "")}>
        {items.map((h, i) => <li key={i}>{h}</li>)}
      </ul>
      {collapsible &&
      <button type="button" className="bullets-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "show less ↑" : "show " + extra + " more ↓"}
        </button>
      }
    </>);

}

// compact card for everything that isn't a headline item; the full story opens on click
function MiniCard({ item, title, when, sub, venue }) {
  const [open, setOpen] = useState(false);
  const id = "details-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <article className="mini-card">
      <div className="mini-card-meta">
        <span className="project-card-num">{item.num}</span>
        <span className="project-card-year">{when}</span>
      </div>
      <h3>{title}</h3>
      {sub && <div className="mini-card-sub">{sub}</div>}
      {venue && <div className="pub-venue">{venue}</div>}
      <p className="project-card-summary">{item.summary}</p>
      <div className="project-card-tags">
        {item.tags.map((t) => <span key={t}>{t}</span>)}
      </div>
      <div className="mini-card-actions">
        <button type="button" className="mini-toggle" aria-expanded={open} aria-controls={id} aria-label={(open ? "Hide details: " : "Details: ") + title} onClick={() => setOpen(!open)}>
          {open ? "hide details ↑" : "details ↓"}
        </button>
        {item.href &&
          <a className="project-card-link" href={item.href} target="_blank" rel="noreferrer">{item.linkLabel || "visit project ↗"}</a>}
      </div>
      <div id={id} className="mini-card-detail" hidden={!open}>
        {open && item.image && <CardVisual item={item} />}
        <ul className="project-card-bullets open">
          {item.highlights.map((h, i) => <li key={i}>{h}</li>)}
        </ul>
      </div>
    </article>);

}

function ProjectCard({ p, featured }) {
  // no real screenshot -> text-only card, same rule as experience
  const compact = !p.image;
  return (
    <article className={"project-card" + (featured ? " featured" : "") + (compact ? " compact" : "")}>
      <div className="project-card-text">
        <div className="project-card-meta">
          <span className="project-card-num">{p.num}</span>
          <span className="project-card-cat">{p.category}</span>
          <span className="project-card-year">{p.year}</span>
        </div>
        <h3>{p.title}</h3>
        <p className="project-card-summary">{p.summary}</p>
        <Bullets items={p.highlights} />
        <div className="project-card-tags">
          {p.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
        {p.href &&
          <a className="project-card-link" href={p.href} target="_blank" rel="noreferrer">
            {p.linkLabel || "visit project ↗"}
          </a>
        }
      </div>
      {!compact &&
      <div className="project-card-visual">
        <CardVisual item={p} />
      </div>}
    </article>);

}

function Projects() {
  return (
    <section className="container" id="projects">
      <div className="section-head">
        <h2>Projects.</h2>
        <span className="meta">engineering · product builds</span>
      </div>
      <div className="project-list">
        {PROJECTS.slice(0, 2).map((p) => <ProjectCard key={p.num} p={p} featured />)}
      </div>
      <div className="mini-grid">
        {PROJECTS.slice(2).map((p) => <MiniCard key={p.num} item={p} title={p.title} when={p.year} />)}
      </div>
    </section>);

}

/* ---------- EXTRAS (fun projects) ---------- */
const FUN_COLORS = [
  { from: "#d6e6ef", to: "#a8c8dc", ink: "#2c4a63" },  // light blue
  { from: "#dee9c5", to: "#bcd098", ink: "#3d4a1f" },  // matcha
  { from: "#dce0e9", to: "#bec5d4", ink: "#39425a" },  // lilac
  { from: "#fde4b8", to: "#f5c87a", ink: "#6b4910" }   // honey
];

function ExtraCard({ p, index }) {
  const c = FUN_COLORS[index % FUN_COLORS.length];
  const style = { "--fun-from": c.from, "--fun-to": c.to, "--fun-ink": c.ink };
  const [open, setOpen] = useState(false);
  const hasBullets = Array.isArray(p.bullets) && p.bullets.length > 0;
  const hasDetails = hasBullets || !!p.image;
  // only the labels link out, so reading or opening details never leaves the page
  const links = p.links || (p.href ? [{ label: p.linkLabel || "visit ↗", href: p.href }] : []);

  const toggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen((o) => !o);
  };

  const inner =
    <>
      <div className="fun-card-head">
        <span className="fun-num">{p.num}</span>
        <span className="fun-year">{p.year}</span>
      </div>
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <div className="fun-tags">
        {p.tags.map((t) => <span key={t}>{t}</span>)}
      </div>
      {links.length > 0 &&
        <div className="fun-links">
          {links.map((l) =>
            <a key={l.href} className="fun-link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          )}
        </div>}
      {hasDetails &&
        <button
          type="button"
          className="extra-toggle"
          onClick={toggle}
          aria-expanded={open}>
          {open ? "hide details ↑" : "details ↓"}
        </button>
      }
      {hasDetails && open &&
        <div className="extra-detail">
          {p.image &&
            <span className="fun-detail-shot" role="button" tabIndex={0}
              aria-label={"Enlarge image: " + (p.imageAlt || "")}
              onClick={(e) => openLightbox(e, p.image, p.imageAlt)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") openLightbox(e, p.image, p.imageAlt); }}>
              <img className="fun-shot" src={p.image} alt={p.imageAlt || ""} />
            </span>}
          {hasBullets &&
            <ul>
              {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>}
        </div>
      }
    </>;

  return <div className="fun-card" style={style}>{inner}</div>;

}

function Extras() {
  return (
    <section className="container extras-section" id="extras">
      <div className="section-head">
        <h2><em>Fun projects.</em></h2>
        <span className="meta">built for fun + curiosity</span>
      </div>
      <p className="extras-intro">
        Smaller experiments and weekend builds — things I made because the idea wouldn't leave me alone.
      </p>
      <div className="extras-grid">
        {EXTRAS.map((p, i) => <ExtraCard key={p.num} p={p} index={i} />)}
      </div>
    </section>);

}

/* ---------- EXPERIENCE ---------- */
const EXPERIENCE = [
  {
    num: "01",
    role: "Open-Source Software Engineering Intern",
    where: "Apache Texera · UC Irvine",
    whereHref: "https://texera.io",
    when: "May 2026 — Present",
    category: "OPEN SOURCE / DATA SYSTEMS",
    summary: "Building Python code export and a multi-operator results viewer for Apache Texera, an open-source data-science workflow system.",
    tags: ["Python", "Scala", "TypeScript", "Angular", "GitHub Actions", "CI/CD"],
    highlights: [
      "Implemented Python standalone-code generation for 148 Texera workflow operators, enabling execution independent of the native Scala/JVM engine.",
      "Designed an integration-based verification framework comparing native Texera execution against generated Python outputs in GitHub CI.",
      "Optimized workflow verification with persistent worker pools, batching, and parallel execution, reducing runtime from 32.8s to 8.0s (~4×) in a benchmark of the first 53 implemented operators.",
      "Built a multi-operator results viewer: hover previews and pinned result windows with a tab per output port in the Angular editor, backed by port-aware result pagination in the Scala backend.",
      "Wrote user guides and recorded tutorial videos for both features."
    ],
    href: "https://github.com/apache/texera",
    linkLabel: "view on GitHub ↗",
    videos: [
      { title: "Export a workflow as Python", href: "https://www.youtube.com/watch?v=Y4CjftuzfRQ", thumb: "public/assets/shots/video-export-python.webp" },
      { title: "View the results of several operators", href: "https://www.youtube.com/watch?v=IzYz9H6Go7o", thumb: "public/assets/shots/video-operator-results.webp" }
    ],
    visual: "pipeline",
    image: "public/assets/shots/texera.webp",
    imageAlt: "Texera's Workflow as Python Script dialog showing generated pandas code, from my pull request",
    imagePos: "center center"
  },
  {
    num: "02",
    role: "Research Assistant",
    where: "Cognitive Anteater Robotics Lab · UC Irvine",
    whereHref: "https://sites.socsci.uci.edu/~jkrichma/CARL/",
    when: "Sep 2024 — Jun 2026",
    category: "RESEARCH / REINFORCEMENT LEARNING",
    summary: "Reinforcement learning simulations modeling episodic-like memory and delayed gratification in cuttlefish behavior. Co-authored two peer-reviewed papers.",
    tags: ["Python", "Machine Learning"],
    highlights: [
      "Designed Q-learning simulations across 4 experimental conditions, achieving stable convergence under 130-second delays.",
      "Improved decision accuracy by ~20–30% through reward tuning, punishment modeling, and cross-environment evaluation."
    ],
    href: "#publications",
    linkLabel: "see publications ↓",
    visual: "research",
    image: "public/assets/shots/carl-learning.webp",
    imageAlt: "Training learning curves by state over 30 runs from my Q-learning simulation",
    imageFit: "contain"
  },
  {
    num: "03",
    role: "Intern",
    where: "Mucci Assessment · Remote",
    when: "Sep 2024 — Sep 2025",
    category: "AUTOMATION / WEB",
    summary: "Industry-sponsored consulting internship led by Prof. James A. Mucci, building websites for client projects.",
    tags: ["REST APIs", "JavaScript", "HTML/CSS"],
    highlights: [
      "Integrated Google Sheets API to automatically sync website content, replacing manual content updates.",
      "Built reusable web modules for client projects, reducing duplicate development across similar website features."
    ],
    visual: "dashboard"
  },
  {
    num: "04",
    role: "Learning Assistant",
    where: "ICS 32 · UC Irvine",
    when: "Apr 2025 — Jun 2025",
    category: "TEACHING / CS EDUCATION",
    summary: "Teaching support for the ICS 32 Python programming labs.",
    tags: ["Python"],
    highlights: [
      "Led weekly Python labs for 30+ students, reinforcing Python programming and core CS concepts.",
      "Guided students through debugging, program design, and problem-solving during hands-on lab sessions."
    ],
    visual: "teaching"
  },
  {
    num: "05",
    role: "Volunteer · Field Study",
    where: "WISE PAC · UC Irvine School of Social Ecology",
    when: "Oct 2024",
    category: "COMMUNITY / MENTAL HEALTH",
    summary: "Student organization advocating mental-health awareness and supporting students who feel stressed or depressed.",
    tags: ["Writing", "Event Planning"],
    highlights: [
      "Wrote the weekly newsletter promoting mental-health awareness and campus resources.",
      "Organized events throughout the quarter to support students dealing with stress."
    ],
    visual: "wellness"
  }
];

function ExperienceCard({ e, featured }) {
  // smaller roles with no real screenshot render as a lighter, text-only card
  const compact = !e.image && !e.videos;
  return (
    <article className={"project-card" + (featured ? " featured" : "") + (compact ? " compact" : "")}>
      <div className="project-card-text">
        <div className="project-card-meta">
          <span className="project-card-num">{e.num}</span>
          <span className="project-card-cat">{e.category}</span>
          <span className="project-card-year">{e.when}</span>
        </div>
        <h3>{e.role}</h3>
        <div className="exp-where">
          {e.whereHref ?
            <a href={e.whereHref} target="_blank" rel="noreferrer">{e.where} ↗</a> :
            e.where}
        </div>
        <p className="project-card-summary">{e.summary}</p>
        <Bullets items={e.highlights} />
        <div className="project-card-tags">
          {e.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="card-links">
          {e.href &&
            <a className="project-card-link" href={e.href} {...(e.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}>
              {e.linkLabel || "learn more ↗"}
            </a>
          }
          {(e.extraLinks || []).map((l) =>
            <a key={l.href} className="project-card-link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          )}
        </div>
      </div>
      {!compact &&
      <div className="project-card-visual">
        <div className="visual-stack">
          <CardVisual item={e} />
          {e.videos &&
            <div className="video-tiles">
              {e.videos.map((v) =>
                <a key={v.href} className="video-tile" href={v.href} target="_blank" rel="noreferrer">
                  <span className="video-thumb">
                    <img src={v.thumb} alt="" loading="lazy" />
                    <span className="video-play" aria-hidden="true">▶</span>
                  </span>
                  <span className="video-title">{v.title} <span className="video-src">· YouTube ↗</span></span>
                </a>
              )}
            </div>}
        </div>
      </div>}
    </article>);

}

function Experience() {
  return (
    <section className="container" id="experience">
      <div className="section-head">
        <h2>Experience.</h2>
        <span className="meta">open source · research · work · teaching</span>
      </div>
      <div className="project-list">
        {EXPERIENCE.slice(0, 2).map((e, i) => <ExperienceCard key={e.num} e={e} featured={i === 0} />)}
      </div>
      <div className="mini-grid">
        {EXPERIENCE.slice(2).map((e) => <MiniCard key={e.num} item={e} title={e.role} when={e.when} sub={e.where} />)}
      </div>
    </section>);

}

/* ---------- PUBLICATIONS ---------- */
const PUBLICATIONS = [
  {
    num: "01",
    title: "Episodic-like memory in a simulation of cuttlefish behavior",
    venue: "Scientific Reports · 2025",
    year: "2025",
    category: "PEER-REVIEWED / NATURE",
    authors: "Kandimalla, S., Wong, Q. Y., Zheng, K. et al.",
    summary: "Computational model of episodic-like memory in cuttlefish foraging behavior, validating biological plausibility through Q-learning simulations.",
    tags: ["Python", "Q-learning", "NumPy", "Cognitive Modeling"],
    highlights: [
      "Reinforcement-learning simulations across four delay/reward conditions, with stable convergence up to 130s delays.",
      "Co-authored figures, statistical analyses, and the simulation framework in Python."
    ],
    href: "https://www.nature.com/articles/s41598-025-31950-x",
    linkLabel: "read on Nature ↗",
    visual: "publication",
    image: "public/assets/shots/nature-paper.webp",
    imageAlt: "Scientific Reports article header: Episodic-like memory in a simulation of cuttlefish behavior, by Kandimalla, Wong, Zheng and Krichmar",
    imageFit: "contain",
    badge: "Sci"
  },
  {
    num: "02",
    title: "Delayed Gratification in a Robotic Model of Cuttlefish Behavior",
    venue: "Lecture Notes in Artificial Intelligence · Springer Nature · 2026",
    year: "2026",
    category: "PEER-REVIEWED / SPRINGER",
    authors: "Wong, Q. Y., Zheng, K. et al.",
    summary: "Robotic and simulated model of how cuttlefish trade immediate rewards for better delayed ones, extending our reinforcement-learning framework to self-control behavior.",
    tags: ["Python", "Reinforcement Learning", "Robotics", "Cognitive Modeling"],
    highlights: [
      "Modeled delayed-gratification behavior with reward tuning and punishment modeling across experimental conditions."
    ],
    href: null,
    visual: "publication",
    badge: "LNAI",
    image: "public/assets/shots/carl-delay.webp",
    imageAlt: "Plot of percent choosing the better option versus delay: experimental agent waits until about 60 seconds, control stays flat",
    imageFit: "contain"
  }
];

function Publications() {
  return (
    <section className="container" id="publications">
      <div className="section-head">
        <h2><em>Publications.</em></h2>
      </div>
      <div className="mini-grid two">
        {PUBLICATIONS.map((p) => <MiniCard key={p.num} item={p} title={p.title} when={p.year} sub={p.authors} venue={p.venue} />)}
      </div>
    </section>);

}

/* ---------- SKILLS ---------- */
const SKILLS = [
  { group: "Languages", items: [
    { name: "Python" }, { name: "Java" }, { name: "Scala" }, { name: "C++" },
    { name: "JavaScript" }, { name: "TypeScript" }, { name: "SQL" }
  ]},
  { group: "Frameworks & Tools", items: [
    { name: "React" }, { name: "Flask" }, { name: "Pandas" }, { name: "Java Servlets" },
    { name: "PostgreSQL" }, { name: "MySQL" }, { name: "MongoDB" }, { name: "Docker" },
    { name: "Kubernetes" }, { name: "AWS" }, { name: "Git" }, { name: "GitHub Actions" },
    { name: "HTML" }, { name: "CSS" }
  ]},
  { group: "Topics", items: [
    { name: "Data Structures & Algorithms" }, { name: "REST APIs" }, { name: "CI/CD" },
    { name: "Information Retrieval" }, { name: "Machine Learning" },
    { name: "Reinforcement Learning" }, { name: "Data Mining" }
  ]}
];

function Skills() {
  return (
    <section className="container" id="skills">
      <div className="section-head">
        <h2>Skills.</h2>
        <span className="meta"></span>
      </div>
      <div className="skills-grid">
        {SKILLS.map((g) =>
        <div className="skill-group" key={g.group}>
            <h4>{g.group}</h4>
            <ul>
              {g.items.map((i) =>
            <li key={i.name}>
                  <span>{i.name}</span>
                </li>
            )}
            </ul>
          </div>
        )}
      </div>
    </section>);

}

/* ---------- THINGS I LIKE ---------- */
const LIKES = [
  { kind: "Drinking",  title: "matcha breaks",     by: "my afternoon ritual",   img: "public/assets/matcha.webp" },
  { kind: "Listening", title: "k-pop playlists",   by: "on every walk",         img: "public/assets/kpop.webp" },
  { kind: "Playing",   title: "ping pong",         by: "loudly, badly",         img: "public/assets/pingpong.webp" },
  { kind: "Playing",   title: "badminton",         by: "weekend regulars",      img: "public/assets/badminton.webp" },
  { kind: "Reading",   title: "books",             by: "stacks by the bed",     img: "public/assets/books.webp" },
  { kind: "Building",  title: "coding",             by: "keyboard hum",          img: "public/assets/laptop.webp" },
  { kind: "Studying",  title: "cuttlefish",        by: "my research muse",      img: "public/assets/cuttlefish.webp" },
  { kind: "Doing",     title: "research",          by: "questions on questions", img: "public/assets/research.webp" }
];

function Likes() {
  return (
    <section className="likes" id="likes">
      <div className="container">
        <div className="section-head">
          <h2>Things I <em>like.</em></h2>
          <span className="meta">a small archive</span>
        </div>
        <div className="likes-grid">
          {LIKES.map((l, i) =>
          <div className="like-card" key={i}>
              <div className="like-photo">
                <img src={l.img} alt={l.title} loading="lazy" />
              </div>
              <span className="kind">{l.kind}</span>
              <span className="title">{l.title}</span>
              <span className="by">{l.by}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}

/* ---------- CONTACT ---------- */
function Contact() {
  return (
    <section className="contact container" id="contact">
      <p className="eyebrow">last stop</p>
      <h2><em>Say hello.</em></h2>
      <p>
        Open to software engineering internships, full-time roles, and AI/ML research.
        Drop me a line — I read everything.
      </p>
      <div className="contact-links">
        <a className="contact-link" href="mailto:zhengj29@uci.edu">
          <span className="dot"></span> zhengj29@uci.edu
        </a>
        <a className="contact-link" href="https://github.com/kz930" target="_blank" rel="noreferrer">
          <span className="dot" style={{ background: "#6b4a52" }}></span> github / kz930
        </a>
        <a className="contact-link" href="https://www.linkedin.com/in/kary-zheng-30451b244/" target="_blank" rel="noreferrer">
          <span className="dot" style={{ background: "#b1979e" }}></span> linkedin / kary-zheng
        </a>
        <a className="contact-link" href="https://x.com/kary_builds" target="_blank" rel="noreferrer">
          <span className="dot" style={{ background: "#8fb3cc" }}></span> dev journal / @kary_builds
        </a>
        <a className="contact-link" href="resume.pdf" target="_blank" rel="noreferrer">
          <span className="dot" style={{ background: "#e09878" }}></span> view résumé ↗
        </a>
      </div>
    </section>);

}

/* ---------- LIGHTBOX (click a screenshot to see it full size) ---------- */
function Lightbox() {
  const [img, setImg] = useState(null);
  useEffect(() => {
    const open = (e) => setImg(e.detail);
    const key = (e) => { if (e.key === "Escape") setImg(null); };
    window.addEventListener("lightbox", open);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("lightbox", open); window.removeEventListener("keydown", key); };
  }, []);
  if (!img) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={img.alt} onClick={() => setImg(null)}>
      <img src={img.src} alt={img.alt} />
      <p className="lightbox-caption">{img.alt}</p>
      <button type="button" className="lightbox-close" aria-label="Close" autoFocus>×</button>
    </div>);
}

/* ---------- VINYL PLAYER ---------- */
function Vinyl() {
  const [open, setOpen] = useState(false);
  const track = { t: "Ditto", a: "NewJeans" };

  return (
    <div className="vinyl-stack">
      <div
        className={"vinyl" + (open ? " playing" : "")}
        onClick={() => setOpen((o) => !o)}
        role="button"
        tabIndex={0}
        aria-label={open ? "Hide music player" : "Play lo-fi music"}
        onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); setOpen((o) => !o); } }}
        title={open ? "hide player" : "show player"}>
        <div className="disk"></div>
        <div className="vinyl-info">
          <span className="now">{open ? "now showing" : "lo-fi"}</span>
          <span>{open ? `${track.t} — ${track.a}` : "click to play"}</span>
        </div>
      </div>
      {open &&
        <div className="vinyl-embed">
          <iframe
            src="https://archive.org/embed/newjeans-ditto-24bit-192khz"
            width="500"
            height="30"
            frameBorder="0"
            allowFullScreen
            title="Ditto — NewJeans"
          />
        </div>
      }
    </div>);

}

/* ---------- APP ---------- */
function App() {
  const [stage, setStage] = useState(() => {
    // skip the intro for deep links (#projects), repeat visits this session, and reduced-motion users
    let seen = false;
    try { seen = sessionStorage.getItem("seenIntro") === "1"; } catch (e) {}
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return (window.location.hash.length > 1 || seen || reduce) ? "world" : "landing";
  }); // landing | exiting | world

  useEffect(() => {
    if (stage !== "world") return;
    try { sessionStorage.setItem("seenIntro", "1"); } catch (e) {}
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [stage]);
  const t = TWEAK_DEFAULTS;

  useEffect(() => {
    document.documentElement.style.setProperty("--terracotta", t.accentColor);
  }, [t.accentColor]);

  const handleEnter = () => {
    setStage("exiting");
    setTimeout(() => setStage("world"), 350);
  };

  return (
    <>
      {stage !== "world" &&
      <Landing onEnter={handleEnter} exiting={stage === "exiting"} />
      }

      {stage === "world" &&
      <>
          <TopNav />
          <Welcome />
          <About />
          <Experience />
          <Projects />
          <Publications />
          <Skills />
          <Extras />
          <Likes />
          <Contact />
          <footer className="footer">
            <span>© 2026 Kary Zheng</span>
          </footer>
          <Vinyl />
          <Lightbox />

        </>
      }
    </>);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);