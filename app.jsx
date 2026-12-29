/* ============================================================
   Kary's World: full app
   Terminal landing → animated welcome → portfolio sections
   ============================================================ */

const { useState, useEffect, useRef } = React;

/* ---------- TERMINAL LANDING (full screen) ---------- */
function Landing({ onEnter, exiting }) {
  const script = [
  { type: "cmd", prompt: "kary@world", path: "~", text: "whoami" },
  { type: "out", text: "kary zheng, software engineer" },
  { type: "blank" },
  { type: "cmd", prompt: "kary@world", path: "~", text: "echo \"hello world\"" },
  { type: "out", text: "hello world", accent: true },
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

  // once typing finishes, walk in automatically (the button still works instantly)
  useEffect(() => {
    if (!doneTyping) return;
    const t = setTimeout(onEnter, 1400);
    return () => clearTimeout(t);
  }, [doneTyping]);

  useEffect(() => {
    if (lineIdx >= script.length) {setDoneTyping(true);return;}
    const line = script[lineIdx];
    const target = line.text || "";

    // for non-typed lines (blank, output), pause briefly then advance
    if (line.type === "blank" || line.type === "out") {
      const t = setTimeout(() => {setLineIdx(lineIdx + 1);setCharIdx(0);}, line.type === "out" ? 380 : 200);
      return () => clearTimeout(t);
    }

    if (charIdx < target.length) {
      const delay = 38 + Math.random() * 50;
      const t = setTimeout(() => setCharIdx(charIdx + 1), delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {setLineIdx(lineIdx + 1);setCharIdx(0);}, 420);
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
          <span className="title">kary: zsh</span>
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

      <div className={"landing-cta" + (doneTyping ? " show" : "")}>
        <span className="hint">taking you in…</span>
        <button className="btn" onClick={onEnter}>
          Enter Kary's World <span style={{ opacity: 0.7 }}>↗</span>
        </button>
      </div>
    </div>);

}

/* ---------- WELCOME (animated splash) ---------- */
// one set of profile buttons for the hero and the contact section;
// contact leads with the email address, the hero with the résumé
function ProfileLinks({ contact }) {
  const email =
    <a className={"hero-link" + (contact ? " primary" : "")} href="mailto:zhengj29@uci.edu">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      {contact ? "zhengj29@uci.edu" : "Email"}
    </a>;
  return (
    <div className="hero-links">
      {contact && email}
      <a className={"hero-link" + (contact ? "" : " primary")} href="resume.pdf" target="_blank" rel="noreferrer">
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
      <a className="hero-link" href="https://x.com/kary_builds" target="_blank" rel="noreferrer" aria-label="X, dev journal">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>
        X
      </a>
      {!contact && email}
    </div>);

}

function Welcome() {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 50);
    return () => clearTimeout(t);
  }, []);
  return (
    <section className="welcome" id="welcome">
      <div className="intro-grid">
        <h1 className={revealed ? "in" : ""} aria-label="Welcome to Kary's World!">
          <span className="word">Welcome</span>
          <span className="word">to</span><br />
          <span className="word">Kary's</span>
          <span className="word accent">World!</span>
        </h1>
        <div className="intro-room">
          <IsoRoom />
          <p className="room-caption">a quiet corner of my own.</p>
        </div>
        <div className="intro-text" id="about">
          <p>
            I study computer science and psychology at UC Irvine. One is
            about building things that work, the other is about how people
            think, learn, and make decisions. I like projects that need both.
          </p>
          <p>
            Right now I'm an open-source engineer at Apache Texera. I'm open
            to SWE internships and full-time roles.
          </p>
          <ProfileLinks />
          <p className="intro-facts">B.S. Computer Science, B.A. Psychological Science. ICS Honors, <span className="nowrap">GPA 3.95.</span> <span className="nowrap">Graduating June 2027.</span></p>
        </div>
      </div>
    </section>);

}

/* ---------- ISOMETRIC ROOM ---------- */
function IsoRoom() {
  return (
    <img src="public/assets/bedroom.webp" alt="isometric illustration of a small bedroom with desk, bed, plants, and a window" width="640" height="640" />
  );
}


/* ---------- TOP NAV ---------- */
function TopNav() {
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
        <a href="#experience">experience</a>
        <a href="#projects">projects</a>
        <a href="#publications" aria-label="publications"><span className="nav-long">publications</span><span className="nav-short">papers</span></a>
        <a href="#extras">fun</a>
        <a href="#skills">skills</a>
        <a href="#contact">contact</a>
      </nav>
    </header>);

}

/* ---------- PROJECTS ---------- */
const PROJECTS = [
  {
    num: "02",
    title: "Fabflix",
    year: "Jan – Mar 2026",
    summary: "A movie store website with search, login, a shopping cart, and checkout.",
    tags: ["Java", "MySQL", "REST APIs", "Docker", "Kubernetes", "AWS"],
    highlights: [
      "Wrote the REST APIs with Java Servlets, Tomcat, and MySQL.",
      "Added login, sessions, and separate access for customers and employees.",
      "Cut query time by about 40% by tuning MySQL queries and full-text search.",
      "Split the backend into Docker microservices and ran them load-balanced on Kubernetes and AWS."
    ],
    href: null,
    image: "public/assets/shots/fabflix.webp",
    imageAlt: "Fabflix movie list: Comedy titles sorted by rating, with sort and page-size controls and add-to-cart buttons",
    imagePos: "left top"
  },
  {
    num: "03",
    title: "Edugen",
    year: "2025",
    summary: "Type in a learning objective and get lesson slides and a narrated video, based on real educational sources.",
    tags: ["Python", "LLMs", "RAG", "Full-Stack"],
    highlights: [
      "Built the retrieval (RAG) pipeline that finds and ranks source material matching the curriculum.",
      "Gave every lesson the same shape: hook, concept, examples, assessment, recap.",
      "Generated the slides and video automatically, with citations and output you can edit."
    ],
    href: "https://github.com/kz930/Edugen",
    linkLabel: "view on GitHub ↗",
    image: "public/assets/shots/edugen-lesson.webp",
    imagePos: "left top",
    imageAlt: "An Edugen lesson slide teaching breadth-first search: animated graph on the left, step 4 of 7 with the queue state on the right"
  },
  {
    num: "01",
    title: "Scalable Search Engine",
    year: "Jan – Mar 2026",
    summary: "A search engine built from scratch: crawler, on-disk index, and ranking. It covers 50K+ web pages and answers queries in under 300ms.",
    tags: ["Python", "Information Retrieval", "Data Structures"],
    highlights: [
      "Wrote a crawler that stays on allowed domains, avoids traps, and limits how often it hits a site.",
      "Built the inverted index in parts and merged them on disk, so it never has to fit in memory.",
      "Ranked results with TF-IDF, plus extra weight for HTML tags and for terms that appear close together."
    ],
    href: null
  }
];

const EXTRAS = [
  { num: "a", title: "Iron Women", desc: "A fitness and food coach for women, in iMessage. Text \"20 min at home\" and it sends a workout that fits your body, equipment, and cycle.", year: "Dec 2026", tags: ["Node.js", "LLMs", "iMessage", "Webhooks"], href: "https://iron-women-production.up.railway.app", linkLabel: "try it live ↗",
    image: "public/assets/shots/iron-women.webp", imageAlt: "Iron Women home page: a phone showing an iMessage chat where the coach plans a 30-minute home workout that is easy on the knees",
    bullets: [
      "Tested rules decide the workouts, logs, and reminders. An open model only works out what people mean when they text casually.",
      "It logs meals from a photo and suggests dinners from what's in the fridge. The server checks the model's answers and has a fallback if the model fails.",
      "Connected to iMessage through Linq webhooks. Phone numbers are stored only as hashes."
    ]
  },
  { num: "b", title: "LifeLink", desc: "A CPR app that talks you through it, tracks your compressions live, and calls for help.", year: "Apr 2026", tags: ["React", "TypeScript", "Web Serial"], href: "https://www.lifelinkfor.us/", linkLabel: "visit project ↗",
    image: "public/assets/shots/lifelink.webp", imageFit: "phone", imageAlt: "LifeLink live CPR session: compression depth meter, breathing prompt, voice coaching and responder map",
    bullets: [
      "Built the voice coach with ElevenLabs and a React/TypeScript frontend.",
      "Read compressions from an Arduino sensor over Web Serial and showed the feedback live.",
      "Linked the SOS button to AED directions, volunteer alerts, and patient handoff."
    ]
  },
  { num: "c", title: "Rising Stars!", desc: "I designed the game's interface, from the menus to the in-game HUD. There's a playable demo on itch.io.", year: "Jan – Jun 2025", tags: ["Game Design", "UX/UI"], href: "https://vvilder.itch.io/rising-stars-demo", linkLabel: "play the demo ↗",
    image: "public/assets/shots/rising-stars.webp", imageAlt: "Rising Stars battle screen with the Main Attack, Skills, Act and Items menu",
    bullets: []
  },
  { num: "d", title: "PhoenixConnect", desc: "A hackathon web app that maps live wildfire data, shelters, and reports from people nearby.", year: "Jan 2025", tags: ["Flask", "MongoDB", "REST APIs"], links: [{ label: "GitHub ↗", href: "https://github.com/atomar1/phoenixconnect" }, { label: "Devpost ↗", href: "https://devpost.com/software/phoenixconnect" }],
    bullets: [
      "Mapped wildfires and shelters using the NASA and Google Maps APIs.",
      "Wrote the Flask and MongoDB backend for user reports."
    ]
  },
  { num: "e", title: "Lingualize", desc: "A writing assistant that edits your text and shows how the emotional tone changes.", year: "Sep 2024 – Sep 2025", tags: ["Python", "Streamlit", "LLMs", "Emotion Analysis"], href: "https://github.com/Jerry4232/Lingualize", linkLabel: "view on GitHub ↗",
    bullets: [
      "Connected the emotion analysis and text generation APIs.",
      "Built the Streamlit interface.",
      "Measured how LLM edits shift the tone of a text."
    ]
  },
  { num: "f", title: "Starlight Supermarket", desc: "A supermarket management game. I led the design of the gameplay, economy, and progression.", year: "Apr 2025", tags: ["Game Design", "Systems Design", "Economy Balancing"], href: null,
    bullets: [
      "Planned the big picture: economy balance, pacing, and what unlocks when.",
      "Worked out the details too: product prices, customer behavior, and inventory.",
      "Wrote the design docs the artists and programmers worked from."
    ]
  }
];

/* click a screenshot to see it full size */
function openLightbox(e, src, alt) {
  e.preventDefault();
  e.stopPropagation();
  window.dispatchEvent(new CustomEvent("lightbox", { detail: { src, alt } }));
}

function CardVisual({ item }) {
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

function ProjectCard({ p, featured }) {
  // no real screenshot -> text-only card, same rule as experience
  const compact = !p.image;
  return (
    <article className={"project-card" + (featured ? " featured" : "") + (compact ? " compact" : "")}>
      <div className="project-card-text">
        <p className="project-card-year">{p.year}</p>
        <h3>{p.title}</h3>
        <p className="project-card-summary">{p.summary}</p>
        <Bullets items={p.highlights} />
        <p className="card-tags">{p.tags.join("\u00a0· ")}</p>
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
      </div>
      <div className="project-list">
        {PROJECTS.map((p, i) => <ProjectCard key={p.num} p={p} featured={i < 2} />)}
      </div>
    </section>);

}

/* ---------- EXTRAS (fun projects) ---------- */
const FUN_COLORS = [
  { from: "#d6e6ef", to: "#a8c8dc", ink: "#2c4a63" },  // light blue
  { from: "#dee9c5", to: "#bcd098", ink: "#3d4a1f" },  // matcha
  { from: "#dce0e9", to: "#bec5d4", ink: "#39425a" },  // lilac
  { from: "#fde4b8", to: "#f5c87a", ink: "#6b4910" },  // honey
  { from: "#f3dcd8", to: "#e3b9b3", ink: "#6b3a3a" },  // rose
  { from: "#d5e6e0", to: "#a9cbc0", ink: "#24493f" }   // sage
];

function FunCard({ p, index }) {
  const c = FUN_COLORS[index % FUN_COLORS.length];
  const [open, setOpen] = useState(false);
  const hasDetails = p.bullets.length > 0;
  // only the buttons link out, so reading or opening details never leaves the page
  const links = p.links || (p.href ? [{ label: p.linkLabel || "visit ↗", href: p.href }] : []);
  return (
    <article className="fun-card" style={{ "--fun-from": c.from, "--fun-to": c.to, "--fun-ink": c.ink }}>
      {p.image &&
        <button type="button" className={"fun-image" + (p.imageFit === "phone" ? " phone" : "")} aria-label={"Enlarge image: " + p.imageAlt} onClick={(e) => openLightbox(e, p.image, p.imageAlt)}>
          <img src={p.image} alt={p.imageAlt} loading="lazy" />
        </button>
      }
      <p className="fun-date">{p.year}</p>
      <h3>{p.title}</h3>
      <p>{p.desc}</p>
      <p className="fun-tags">{p.tags.join("\u00a0· ")}</p>
      <div className="fun-actions">
        {links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
        {hasDetails &&
          <button type="button" aria-expanded={open} aria-label={(open ? "Hide details: " : "Details: ") + p.title} onClick={() => setOpen(!open)}>
            {open ? "hide details ↑" : "details ↓"}
          </button>
        }
      </div>
      {open &&
        <div className="fun-detail">
          <ul>
            {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </div>
      }
    </article>);

}

function Extras() {
  const card = (p) => <FunCard key={p.num} p={p} index={EXTRAS.indexOf(p)} />;
  return (
    <section className="container extras-section" id="extras">
      <div className="section-head">
        <h2>Fun projects.</h2>
      </div>
      <div className="fun-grid">{EXTRAS.filter((p) => p.image).map(card)}</div>
      <div className="fun-grid">{EXTRAS.filter((p) => !p.image).map(card)}</div>
    </section>);

}

/* ---------- EXPERIENCE ---------- */
const EXPERIENCE = [
  {
    num: "01",
    role: "Open-Source Software Engineering Intern",
    where: "Apache Texera · UC Irvine",
    whereHref: "https://texera.io",
    when: "May 2026 – Present",
    summary: "Texera is an open-source tool for building data science workflows. I work on exporting workflows as Python code and on viewing results from several operators at once.",
    tags: ["Python", "Scala", "TypeScript", "Angular", "GitHub Actions", "CI/CD"],
    highlights: [
      "Wrote Python export code for Texera's workflow operators, so exported workflows run without the Scala/JVM engine.",
      "Built tests that run each operator in Texera and in the exported Python, then compare the results. 149 operators match, and the tests found six bugs in Texera itself.",
      "Cut the full test run from about 13 minutes to 1 by reusing Python processes instead of starting a new one for every check.",
      "Built the results viewer: hover to preview, pin windows to compare, and switch output ports by tab. Angular in front, Scala pagination behind.",
      "Wrote the user guides and recorded the tutorial videos for both."
    ],
    href: "https://github.com/apache/texera",
    linkLabel: "view on GitHub ↗",
    videos: [
      { title: "Export a workflow as Python", href: "https://www.youtube.com/watch?v=Y4CjftuzfRQ", thumb: "public/assets/shots/video-export-python.webp" },
      { title: "View the results of several operators", href: "https://www.youtube.com/watch?v=IzYz9H6Go7o", thumb: "public/assets/shots/video-operator-results.webp" }
    ],
    image: "public/assets/shots/texera.webp",
    imageAlt: "Texera's Workflow as Python Script dialog showing generated pandas code, from my pull request",
    imagePos: "center center"
  },
  {
    num: "02",
    role: "Research Assistant",
    where: "Cognitive Anteater Robotics Lab · UC Irvine",
    whereHref: "https://sites.socsci.uci.edu/~jkrichma/CARL/",
    when: "Sep 2024 – Jun 2026",
    summary: "I simulated how cuttlefish remember past meals and wait for better food, using reinforcement learning. Co-authored two peer-reviewed papers.",
    tags: ["Python", "Machine Learning"],
    highlights: [
      "Designed Q-learning simulations for 4 experimental conditions. They converge reliably with delays up to 130 seconds.",
      "Raised decision accuracy by about 20 to 30% by tuning rewards, modeling punishment, and testing across environments."
    ],
    href: "#publications",
    linkLabel: "see publications ↓",
    image: "public/assets/shots/carl-learning.webp",
    imageAlt: "Training learning curves by state over 30 runs from my Q-learning simulation",
    imageFit: "contain"
  },
  {
    num: "03",
    role: "Intern",
    where: "Mucci Assessment · Remote",
    when: "Sep 2024 – Sep 2025",
    summary: "Built client websites in a consulting internship led by Prof. James A. Mucci.",
    result: "Synced website content from Google Sheets, so nobody had to update pages by hand."
  },
  {
    num: "04",
    role: "Learning Assistant",
    where: "ICS 32 · UC Irvine",
    when: "Apr – Jun 2025",
    summary: "Helped teach the Python programming labs.",
    result: "Led weekly labs for 30+ students."
  },
  {
    num: "05",
    role: "Volunteer",
    where: "WISE PAC · UC Irvine",
    when: "Oct 2024",
    summary: "A student organization that supports students who feel stressed or depressed.",
    result: "Wrote the weekly newsletter on mental health and campus resources."
  }
];

function ExperienceCard({ e, featured }) {
  // smaller roles with no real screenshot render as a lighter, text-only card
  const compact = !e.image && !e.videos;
  return (
    <article className={"project-card" + (featured ? " featured" : "") + (compact ? " compact" : "")}>
      <div className="project-card-text">
        <p className="project-card-year">{e.when}</p>
        <h3>{e.role}</h3>
        <div className="exp-where">
          {e.whereHref ?
            <a href={e.whereHref} target="_blank" rel="noreferrer">{e.where} ↗</a> :
            e.where}
        </div>
        <p className="project-card-summary">{e.summary}</p>
        <Bullets items={e.highlights} />
        <p className="card-tags">{e.tags.join("\u00a0· ")}</p>
        <div className="card-links">
          {e.href &&
            <a className="project-card-link" href={e.href} {...(e.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}>
              {e.linkLabel || "learn more ↗"}
            </a>
          }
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
      </div>
      <div className="project-list">
        {EXPERIENCE.slice(0, 2).map((e, i) => <ExperienceCard key={e.num} e={e} featured={i === 0} />)}
      </div>
      <div className="role-grid">
        {EXPERIENCE.slice(2).map((e) =>
          <article className="role-card" key={e.num}>
            <p className="project-card-year">{e.when}</p>
            <h3>{e.role}</h3>
            <p className="exp-where">{e.where}</p>
            <p>{e.summary} {e.result}</p>
          </article>
        )}
      </div>
    </section>);

}

/* ---------- PUBLICATIONS ---------- */
const PUBLICATIONS = [
  {
    num: "01",
    title: "Episodic-like memory in a simulation of cuttlefish behavior",
    venue: "Scientific Reports",
    year: "2025",
    authors: "Kandimalla, S., Wong, Q. Y., Zheng, K., Krichmar, J. L.",
    summary: "A Q-learning model of how cuttlefish use memories of past meals to decide where and when to look for food.",
    tags: ["Python", "Q-learning", "NumPy", "Cognitive Modeling"],
    highlights: [
      "Ran simulations across four delay and reward conditions, with delays up to 130 seconds.",
      "Worked on the figures, statistics, and Python simulation code."
    ],
    href: "https://www.nature.com/articles/s41598-025-31950-x",
    linkLabel: "read on Nature ↗",
    image: "public/assets/shots/nature-paper.webp",
    imageAlt: "Scientific Reports article header: Episodic-like memory in a simulation of cuttlefish behavior, by Kandimalla, Wong, Zheng and Krichmar",
    imageFit: "contain"
  },
  {
    num: "02",
    title: "Delayed Gratification in a Robotic Model of Cuttlefish Behavior",
    venue: "From Animals to Animats 18 (SAB 2026) · Springer",
    year: "2026",
    authors: "Wong, Q. Y., Zheng, K., Chao, S., Chhabra, V., Hai, N., Yuan, A., Zhu, Y., Krichmar, J. L., Espino, H.",
    summary: "Cuttlefish will skip food now to get better food later. We modeled that choice in simulation and on a robot.",
    tags: ["Python", "Reinforcement Learning", "Robotics", "Cognitive Modeling"],
    highlights: [
      "Modeled the waiting behavior by tuning rewards and punishments across conditions."
    ],
    href: "https://doi.org/10.1007/978-3-032-39953-3_13",
    linkLabel: "read on Springer ↗",
    pdf: "https://sites.socsci.uci.edu/~jkrichma/Wong-DelayedGratification-SAB2026.pdf",
    image: "public/assets/shots/carl-delay.webp",
    imageAlt: "Plot of percent choosing the better option versus delay: experimental agent waits until about 60 seconds, control stays flat",
    imageFit: "contain"
  }
];

function PublicationCard({ p, featured }) {
  return (
    <article className={"project-card" + (featured ? " featured" : "")}>
      <div className="project-card-text">
        <p className="project-card-year">{p.year}</p>
        <h3>{p.title}</h3>
        {/* keep each surname on the same line as its initials */}
        <div className="pub-authors">{p.authors.replace(/ (?=[A-Z]\.)/g, "\u00a0")}</div>
        <div className="pub-venue">{p.venue}</div>
        <p className="project-card-summary">{p.summary}</p>
        <Bullets items={p.highlights} />
        <p className="card-tags">{p.tags.join("\u00a0· ")}</p>
        <div className="card-links">
          <a className="project-card-link" href={p.href} target="_blank" rel="noreferrer">{p.linkLabel}</a>
          {p.pdf && <a className="project-card-link" href={p.pdf} target="_blank" rel="noreferrer">PDF ↗</a>}
        </div>
      </div>
      <div className="project-card-visual">
        <CardVisual item={p} />
      </div>
    </article>);

}

function Publications() {
  return (
    <section className="container" id="publications">
      <div className="section-head">
        <h2><em>Publications.</em></h2>
      </div>
      <div className="project-list">
        {PUBLICATIONS.map((p, i) => <PublicationCard key={p.num} p={p} featured={i === 0} />)}
      </div>
    </section>);

}

/* ---------- SKILLS ---------- */
const SKILLS = [
  { group: "Languages", items: ["Python", "Java", "Scala", "C++", "JavaScript", "TypeScript", "SQL"] },
  { group: "Web & data", items: ["React", "Flask", "Java Servlets", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"] },
  { group: "Tools", items: ["Docker", "Kubernetes", "AWS", "Git", "GitHub Actions", "CI/CD"] },
  { group: "ML & CS", items: ["Machine Learning", "Reinforcement Learning", "Information Retrieval", "Data Mining", "Pandas", "Data Structures & Algorithms"] }
];

function Skills() {
  return (
    <section className="container" id="skills">
      <div className="section-head">
        <h2>Skills.</h2>
      </div>
      <div className="skills-grid">
        {SKILLS.map((g) =>
        <div className="skill-group" key={g.group}>
            <h4>{g.group}</h4>
            <ul>
              {g.items.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
        )}
      </div>
    </section>);

}

/* ---------- THINGS I LIKE ---------- */
const LIKES = [
  { title: "matcha", img: "public/assets/stickers/matcha.webp" },
  { title: "k-pop", img: "public/assets/stickers/kpop.webp" },
  { title: "ping pong", img: "public/assets/stickers/pingpong.webp" },
  { title: "badminton", img: "public/assets/stickers/badminton.webp" },
  { title: "books", img: "public/assets/stickers/books.webp" },
  { title: "coding", img: "public/assets/stickers/laptop.webp" },
  { title: "cuttlefish", img: "public/assets/stickers/cuttlefish.webp" },
  { title: "research", img: "public/assets/stickers/research.webp" }
];

function Likes() {
  return (
    <section className="likes" id="likes">
      <div className="container">
        <div className="section-head">
          <h2>Things I <em>like.</em></h2>
        </div>
        <div className="likes-grid">
          {LIKES.map((l, i) =>
          <div className="like-card" key={i}>
              <div className="like-photo">
                <img src={l.img} alt={l.title} loading="lazy" />
              </div>
              <span className="title">{l.title}</span>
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
      <h2>Say hello.</h2>
      <p>
        I'm open to software engineering internships, full-time roles, and
        AI/ML research. Email is the best way to reach me.
      </p>
      <ProfileLinks contact />
    </section>);

}

/* ---------- LIGHTBOX (click a screenshot to see it full size) ---------- */
function Lightbox() {
  const [img, setImg] = useState(null);
  const from = useRef(null);
  useEffect(() => {
    if (!img && from.current) { from.current.focus({ preventScroll: true }); from.current = null; }
  }, [img]);
  useEffect(() => {
    const open = (e) => { from.current = document.activeElement; setImg(e.detail); };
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
        aria-label={open ? "Hide music player" : "Show music player: Ditto, NewJeans"}
        onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); setOpen((o) => !o); } }}
        title={open ? "hide player" : "show player"}>
        <div className="disk"></div>
        <div className="vinyl-info">
          <span className="now">music</span>
          <span>{`${track.t}, ${track.a}`}</span>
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
            title="Ditto, NewJeans"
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
  const handleEnter = () => {
    setStage("exiting");
    setTimeout(() => setStage("world"), 700);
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
          <Experience />
          <Projects />
          <Publications />
          <Extras />
          <Skills />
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