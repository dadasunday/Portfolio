import React, { Suspense, lazy, useState, useEffect, useRef, useCallback } from "react";
import emailjs from "@emailjs/browser";
import { projects } from "./data/projects";
import { aboutParagraphs, certifications, contactInvite, contactLinks, heroIntro, person, roles, skillGroups, stats } from "./data/profile";

// The city is a large illustration, so its code loads only when someone opens it.
const DataCity = lazy(() => import("./DataCity"));
const City3D = lazy(() => import("./city3d/City3D")); // falls back to DataCity when 3D cannot run

const NAV_ITEMS = ["About", "Experience", "Projects", "Skills", "Contact", "Data City"];

/* ─────────────────────────────────────────────
   Sunday Dada — Portfolio Website
   Single-file React component with Tailwind CSS
   ───────────────────────────────────────────── */

// ── Google Fonts injection ──
const FontStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=DM+Serif+Display&display=swap');
    :root {
      --primary-dark: #1A365D;
      --primary-light: #FFFFFF;
      --accent: #2E6A86;
      --accent-strong: #245670;
      --accent-on-dark: #8DC0D8;
      --accent-soft: #EAF2F6;
      --surface: #F8F8F7;
      --text-primary: #1A1A1A;
      --text-secondary: #6B6B6B;
      --border: #E4E4E3;
      --card-bg: #FFFFFF;
      --status-success: #3F7A27;
      --status-success-on-dark: #A2D375;
      --status-success-soft: rgba(63,122,39,0.14);
      --status-warning: #965B00;
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { font-family: 'DM Sans', sans-serif; color: var(--text-primary); background: var(--surface); }
    h1, h2, h3, h4, h5, h6 { font-family: 'DM Serif Display', serif; }
    .fade-in-up { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .fade-in-up.visible { opacity: 1; transform: translateY(0); }
    .fade-in-up.delay-1 { transition-delay: 0.1s; }
    .fade-in-up.delay-2 { transition-delay: 0.2s; }
    .fade-in-up.delay-3 { transition-delay: 0.3s; }
    .fade-in-up.delay-4 { transition-delay: 0.4s; }
    .hero-pattern {
      background-image: radial-gradient(circle, rgba(46,106,134,0.14) 1px, transparent 1px);
      background-size: 24px 24px;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 0;
      height: 2px;
      background: var(--accent);
      transition: width 0.3s ease;
    }
    .nav-link:hover::after { width: 100%; }
    .card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(0,0,0,0.12); }
    .card-hover:hover .card-img { transform: scale(1.03); }
    .card-img { transition: transform 0.4s ease; }
    .page-enter { animation: pageIn 0.4s ease forwards; }
    @keyframes pageIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  `}</style>
);

// ── Intersection Observer Hook ──
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); observer.unobserve(el); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Reveal({ className = "", delay = 0, children }) {
  const ref = useReveal();
  return <div ref={ref} className={`fade-in-up ${delay ? `delay-${delay}` : ""} ${className}`}>{children}</div>;
}

// ── Icons (inline SVGs) ──
const Icons = {
  mail: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  phone: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  linkedin: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
  ),
  github: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
  ),
  arrowLeft: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
  ),
  arrowRight: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 5 7 7-7 7"/><path d="M5 12h14"/></svg>
  ),
  menu: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
  ),
  close: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
  ),
  cert: (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
  ),
};

// ── Stat Card ──
function StatCard({ value, label }) {
  return (
    <div className="text-center px-6 py-4">
      <div className="text-3xl md:text-4xl font-bold" style={{ color: "var(--accent)", fontFamily: "'DM Serif Display', serif" }}>{value}</div>
      <div className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{label}</div>
    </div>
  );
}

// ── Placeholder Image ──
function Placeholder({ label, aspect = "16/10", className = "" }) {
  return (
    <div
      className={`bg-gray-200 flex items-center justify-center rounded-lg overflow-hidden card-img ${className}`}
      style={{ aspectRatio: aspect }}
      role="img"
      aria-label={label}
    >
      <span className="text-gray-500 text-sm text-center px-4">{label}</span>
    </div>
  );
}

function ProjectVisual({ file, alt, className = "" }) {
  const isIllustration = file.endsWith(".svg");
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: "16 / 10", background: "var(--primary-dark)" }}
    >
      <img
        src={`${import.meta.env.BASE_URL}${file}`}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full card-img"
        style={{ objectFit: "contain" }}
      />
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider"
        style={{
          background: "rgba(26,54,93,0.88)",
          color: isIllustration ? "var(--accent-on-dark)" : "#FFFFFF",
          border: "1px solid rgba(255,255,255,0.18)"
        }}
      >
        {isIllustration ? "ILLUSTRATION" : "PROJECT CAPTURE"}
      </span>
    </div>
  );
}

// ── Section Divider ──
function Divider() {
  return <div className="w-16 h-0.5 mx-auto my-2" style={{ background: "var(--accent)" }} />;
}

// ══════════════════════════════════════
//  NAVIGATION
// ══════════════════════════════════════
function Navbar({ currentPage, navigate, scrollToSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navAction = (section) => {
    setMenuOpen(false);
    if (currentPage !== "home") {
      navigate("home", section);
    } else {
      scrollToSection(section);
    }
  };

  const isProject = currentPage.startsWith("project");

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(26,54,93,0.92)" : "rgba(26,54,93,1)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-4">
            {isProject && (
              <button
                onClick={() => navigate("home", "projects")}
                className="flex items-center gap-1 text-white/70 hover:text-white text-sm transition-colors"
                aria-label="Back to Projects"
              >
                {Icons.arrowLeft}
                <span className="hidden sm:inline">Back to Projects</span>
              </button>
            )}
            <button
              onClick={() => navigate("home")}
              className="text-sm font-semibold tracking-[0.2em] uppercase"
              style={{ color: "var(--accent-on-dark)" }}
            >
              Sunday Dada
            </button>
          </div>
          {/* Right — desktop */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((s) => (
              <button
                key={s}
                onClick={() => (s === "Data City" ? navigate("city") : navAction(s.toLowerCase()))}
                className="nav-link relative text-sm text-white/80 hover:text-white transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          {/* Hamburger */}
          <button className="md:hidden text-white" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            {Icons.menu}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-8" style={{ background: "var(--primary-dark)" }}>
          <button className="absolute top-5 right-6 text-white" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            {Icons.close}
          </button>
          {NAV_ITEMS.map((s) => (
            <button
              key={s}
              onClick={() => (s === "Data City" ? navigate("city") : navAction(s.toLowerCase()))}
              className="text-2xl text-white hover:text-[var(--accent-on-dark)] transition-colors"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

// ══════════════════════════════════════
//  FOOTER
// ══════════════════════════════════════
function Footer({ navigate, scrollToSection, currentPage }) {
  const navAction = (section) => {
    if (currentPage !== "home") {
      navigate("home", section);
    } else {
      scrollToSection(section);
    }
  };

  return (
    <footer style={{ background: "var(--primary-dark)" }} className="text-white">
      <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        {/* Left */}
        <div>
          <div className="text-sm font-semibold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--accent-on-dark)" }}>Sunday Dada</div>
          <p className="text-white/60 text-sm">{person.title} — turning messy enterprise data into dashboards leaders trust.</p>
        </div>
        {/* Center */}
        <div>
          <h4 className="text-sm font-semibold mb-3 text-white/40 uppercase tracking-wider">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((s) => (
              <button key={s} onClick={() => (s === "Data City" ? navigate("city") : navAction(s.toLowerCase()))} className="text-sm text-white/70 hover:text-white text-left transition-colors">{s}</button>
            ))}
          </div>
        </div>
        {/* Right */}
        <div>
          <h4 className="text-sm font-semibold mb-3 text-white/40 uppercase tracking-wider">Get In Touch</h4>
          <div className="flex flex-col gap-3">
            {contactLinks.map((link) => (
              <a key={link.id} href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                <span style={{ color: "var(--accent-on-dark)" }}>{Icons[link.id === "email" ? "mail" : link.id]}</span> {link.external ? `${link.label} Profile` : link.detail}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center py-4 text-white/40 text-xs">
        &copy; Sunday Dada
      </div>
    </footer>
  );
}

// ══════════════════════════════════════
//  HOME PAGE
// ══════════════════════════════════════
function HomePage({ navigate, scrollToSection, sectionRefs }) {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormStatus("sending");
    emailjs.send("service_u06m3uh", "template_ips86yc", {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    }, "DcnhAc28U43BoVUHo")
      .then(() => {
        setFormStatus("sent");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch(() => {
        setFormStatus("error");
      });
  };

  return (
    <div className="page-enter">
      {/* ── Hero ── */}
      <section className="hero-pattern relative min-h-[92vh] flex items-center" style={{ background: "var(--primary-dark)" }}>
        {/* Decorative SVG */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 hidden lg:block" aria-hidden="true">
          <svg width="420" height="420" viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="60" y="300" width="40" height="80" rx="4" stroke="#8DC0D8" strokeWidth="1.5"/>
            <rect x="120" y="240" width="40" height="140" rx="4" stroke="#8DC0D8" strokeWidth="1.5"/>
            <rect x="180" y="180" width="40" height="200" rx="4" stroke="#8DC0D8" strokeWidth="1.5"/>
            <rect x="240" y="260" width="40" height="120" rx="4" stroke="#8DC0D8" strokeWidth="1.5"/>
            <rect x="300" y="200" width="40" height="180" rx="4" stroke="#8DC0D8" strokeWidth="1.5"/>
            <circle cx="80" cy="140" r="5" fill="#8DC0D8" opacity="0.5"/>
            <circle cx="200" cy="100" r="5" fill="#8DC0D8" opacity="0.5"/>
            <circle cx="320" cy="130" r="5" fill="#8DC0D8" opacity="0.5"/>
            <line x1="80" y1="140" x2="200" y2="100" stroke="#8DC0D8" strokeWidth="1" opacity="0.3"/>
            <line x1="200" y1="100" x2="320" y2="130" stroke="#8DC0D8" strokeWidth="1" opacity="0.3"/>
            <circle cx="140" cy="80" r="3" fill="#FFFFFF" opacity="0.3"/>
            <circle cx="260" cy="60" r="3" fill="#FFFFFF" opacity="0.3"/>
            <line x1="140" y1="80" x2="260" y2="60" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.2"/>
          </svg>
        </div>
        <div className="max-w-6xl mx-auto px-6 py-24 relative z-10">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--accent-on-dark)" }}>
              {person.title}
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white leading-tight max-w-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>
              I turn messy enterprise data into dashboards leaders actually trust.
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-white/70 mt-6 max-w-2xl text-lg leading-relaxed">
              {heroIntro}
            </p>
            <p className="text-white/50 mt-2 text-sm flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              {person.location} — {person.workStatus}
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-7 py-3 rounded font-semibold text-sm transition-all hover:brightness-110"
                style={{ background: "var(--accent)", color: "#FFFFFF" }}
              >
                View My Projects
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-7 py-3 rounded font-semibold text-sm border-2 border-white/30 text-white hover:border-white transition-colors"
              >
                Get In Touch
              </button>
              <button
                onClick={() => navigate("city")}
                className="px-7 py-3 rounded font-semibold text-sm border-2 border-white/30 text-white hover:border-white transition-colors"
              >
                Explore Data City
              </button>
              <a
                href={`${import.meta.env.BASE_URL}${person.resumePdf}`}
                download
                className="px-7 py-3 rounded font-semibold text-sm border-2 transition-colors inline-flex items-center gap-2"
                style={{ borderColor: "var(--accent-on-dark)", color: "var(--accent-on-dark)" }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download Resume
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── About Me ── */}
      <section ref={sectionRefs.about} id="about" className="py-20 px-6" style={{ background: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl text-center mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>About Me</h2>
            <Divider />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-12 mt-12 items-center">
            <Reveal delay={1}>
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index} className={`leading-relaxed${index ? " mt-4" : ""}`} style={{ color: "var(--text-secondary)" }}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
            <Reveal delay={2}>
              <div className="flex justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}${person.photo}`}
                  alt={`Profile image of ${person.name}`}
                  loading="lazy"
                  decoding="async"
                  className="w-64 h-64 md:w-72 md:h-72 rounded-2xl object-cover shadow-lg"
                />
              </div>
            </Reveal>
          </div>
          {/* Stats */}
          <Reveal delay={3}>
            <div className={`mt-14 grid grid-cols-1 ${Object.keys(stats).length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"} bg-white rounded-xl shadow-md divide-y sm:divide-y-0 sm:divide-x`} style={{ borderColor: "var(--border)" }}>
              {Object.values(stats).map((stat) => <StatCard key={stat.label} value={stat.value} label={stat.label} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Experience ── */}
      <section ref={sectionRefs.experience} id="experience" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl text-center mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Experience</h2>
            <Divider />
          </Reveal>
          <ol className="mt-12 space-y-10">
            {[...roles].reverse().map((role) => (
              <li key={role.period} className="grid md:grid-cols-[190px_1fr] gap-x-8 gap-y-2">
                <p className="text-sm font-semibold md:pt-1" style={{ color: "var(--accent)" }}>{role.period}</p>
                <div>
                  <h3 className="text-lg font-semibold">{role.title}</h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{role.company} · {role.location}</p>
                  <ul className="mt-3 space-y-2 list-disc pl-5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {role.bullets.filter((bullet) => bullet.featured).map((bullet) => <li key={bullet.text}>{bullet.text}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section ref={sectionRefs.projects} id="projects" className="py-20 px-6" style={{ background: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl text-center mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Featured Projects</h2>
            <Divider />
            <p className="text-center mt-4 max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              Each project tells a story — click through to see the problem, my process, and the results.
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {projects.map((p, i) => (
              <Reveal key={p.id} delay={i + 1}>
                <div
                  className="card-hover rounded-xl overflow-hidden border cursor-pointer"
                  style={{ background: "var(--card-bg)", borderColor: "var(--border)" }}
                  onClick={() => navigate(`project/${p.id}`)}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && navigate(`project/${p.id}`)}
                  aria-label={`Read case study: ${p.title}`}
                >
                  {p.thumbnail ? (
                    <ProjectVisual
                      file={p.thumbnail}
                      alt={`${p.title} ${p.thumbnail.endsWith(".svg") ? "illustration" : "project capture"}`}
                    />
                  ) : (
                    <Placeholder label="Dashboard Screenshot" aspect="16/10" />
                  )}
                  <div className="p-6">
                    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3" style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}>
                      {p.industry}
                    </span>
                    <h3 className="text-xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>{p.title}</h3>
                    <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{p.hook}</p>
                    <p className="text-xs font-semibold mb-4" style={{ color: "var(--text-primary)" }}>{p.metrics}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold inline-flex items-center gap-1" style={{ color: "var(--accent)" }}>
                        Read Case Study {Icons.arrowRight}
                      </span>
                      {p.powerBiEmbed && (
                        <span className="text-xs font-semibold px-3 py-1 rounded-full inline-flex items-center gap-1.5 animate-pulse" style={{ background: "var(--status-success-soft)", color: "var(--status-success)" }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--status-success)", display: "inline-block" }} />
                          Live Dashboard
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Skills & Certifications ── */}
      <section ref={sectionRefs.skills} id="skills" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl text-center mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Skills & Certifications</h2>
            <Divider />
          </Reveal>
          <div className="grid md:grid-cols-2 gap-12 mt-12">
            {/* Skills */}
            <Reveal delay={1}>
              <div className="space-y-6">
                {skillGroups.map((g) => (
                  <div key={g.category}>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>{g.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {g.skills.map((s) => (
                        <span key={s} className="text-xs px-3 py-1.5 rounded-full border bg-white" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            {/* Certifications */}
            <Reveal delay={2}>
              <div className="space-y-4">
                {certifications.map((c) => {
                  const Wrapper = c.link ? "a" : "div";
                  const wrapperProps = c.link ? { href: c.link, target: "_blank", rel: "noopener noreferrer" } : {};
                  return (
                    <Wrapper key={c.name} {...wrapperProps} className="flex items-center gap-4 p-4 rounded-lg bg-white border transition-colors hover:border-amber-400" style={{ borderColor: "var(--border)", textDecoration: "none" }}>
                      <img src={`${import.meta.env.BASE_URL}${c.badge}`} alt={c.name} className="flex-shrink-0 w-12 h-12 object-contain" />
                      <div>
                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{c.name}</p>
                        {c.link && <p className="text-xs mt-1" style={{ color: "var(--accent)" }}>Verify credential →</p>}
                      </div>
                    </Wrapper>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section ref={sectionRefs.contact} id="contact" className="py-20 px-6" style={{ background: "var(--primary-dark)" }}>
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-3xl md:text-4xl text-center text-white mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Let's Connect</h2>
            <div className="w-16 h-0.5 mx-auto my-2" style={{ background: "var(--accent)" }} />
            <p className="text-center text-white/60 mt-4 max-w-xl mx-auto">
              {contactInvite}
            </p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-12 mt-12">
            {/* Contact Info */}
            <Reveal delay={1}>
              <div className="space-y-6">
                {contactLinks.map((link) => (
                  <a key={link.id} href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-3 text-white/80 hover:text-white transition-colors">
                    <span style={{ color: "var(--accent-on-dark)" }}>{Icons[link.id === "email" ? "mail" : link.id]}</span>
                    <span>{link.detail}</span>
                  </a>
                ))}
              </div>
            </Reveal>
            {/* Form */}
            <Reveal delay={2}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[var(--accent-on-dark)] transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[var(--accent-on-dark)] transition-colors"
                />
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-[var(--accent-on-dark)] transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="w-full py-3 rounded font-semibold text-sm transition-all hover:brightness-90 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: "var(--accent)", color: "#FFFFFF" }}
                >
                  {formStatus === "sending" ? "Sending..." : "Send Message"}
                </button>
                {formStatus === "sent" && <p className="text-green-400 text-sm text-center">Message sent successfully!</p>}
                {formStatus === "error" && <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

// ══════════════════════════════════════
//  PROJECT DETAIL PAGE
// ══════════════════════════════════════
function ProjectPage({ project, navigate }) {
  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <div className="page-enter">
      {/* ── Overview Hero ── */}
      <section className="hero-pattern min-h-[60vh] flex items-center" style={{ background: "var(--primary-dark)" }}>
        <div className="max-w-4xl mx-auto px-6 py-28">
          <Reveal>
            <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4" style={{ background: "rgba(46,106,134,0.2)", color: "var(--accent-on-dark)" }}>
              {project.industry}
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="text-3xl md:text-5xl text-white leading-tight" style={{ fontFamily: "'DM Serif Display', serif" }}>
              {project.title}
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-white/70 mt-6 text-lg leading-relaxed max-w-3xl">{project.overview}</p>
            {project.disclaimer && (
              <p className="mt-3 text-sm italic px-4 py-2 rounded-lg inline-block" style={{ background: "rgba(46,106,134,0.12)", color: "var(--accent-on-dark)", border: "1px solid rgba(141,192,216,0.35)" }}>
                {project.disclaimer}
              </p>
            )}
          </Reveal>
          {project.powerBiEmbed && (
            <Reveal delay={2.5}>
              <a
                href="#live-dashboard"
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:brightness-110"
                style={{ background: "var(--status-success-soft)", color: "var(--status-success-on-dark)", border: "1px solid rgba(70,138,46,0.35)" }}
                onClick={(e) => { e.preventDefault(); document.getElementById("live-dashboard")?.scrollIntoView({ behavior: "smooth" }); }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--status-success-on-dark)", display: "inline-block", animation: "pulse 2s infinite" }} />
                Interactive Dashboard Below — Try It Live
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
              </a>
            </Reveal>
          )}
          <Reveal delay={3}>
            <div className={`grid grid-cols-2 gap-4 mt-10 ${project.metricBoxes.length === 5 ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
              {project.metricBoxes.map((m) => (
                <div key={m.label} className="text-center p-4 rounded-lg" style={{ background: "rgba(46,106,134,0.16)" }}>
                  <div className="text-2xl md:text-3xl font-bold" style={{ color: "var(--accent-on-dark)", fontFamily: "'DM Serif Display', serif" }}>{m.value}</div>
                  <div className="text-white/60 text-xs mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Data & Tools ── */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-2xl md:text-3xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Data & Tools</h2>
            <Divider />
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>Tools Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((t) => (
                  <span key={t} className="text-xs px-3 py-1.5 rounded-full border bg-white" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>Data Context</h3>
              <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>{project.dataContext}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Challenges ── */}
      <section className="py-16 px-6" style={{ background: "var(--surface)" }}>
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-2xl md:text-3xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Challenges & How I Solved Them</h2>
            <Divider />
          </Reveal>
          <div className="mt-10 space-y-8">
            {project.challenges.map((c, i) => (
              <Reveal key={i} delay={i + 1}>
                <div className="pl-5 border-l-2" style={{ borderColor: "var(--accent)" }}>
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>{c.title}</h3>
                  <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}><strong className="text-[var(--text-primary)]">The problem:</strong> {c.problem}</p>
                  <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}><strong className="text-[var(--text-primary)]">The solution:</strong> {c.solution}</p>
                  <p className="text-sm italic" style={{ color: "var(--text-secondary)" }}>{c.learning}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Walkthrough ── */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-2xl md:text-3xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Process Walkthrough</h2>
            <Divider />
          </Reveal>
          <div className="mt-10 space-y-12">
            {project.walkthrough.map((w, i) => (
              <Reveal key={i} delay={(i % 3) + 1}>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className={i % 2 === 1 ? "md:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "var(--accent)", color: "#FFFFFF" }}>
                        {i + 1}
                      </span>
                      <h3 className="text-lg font-bold" style={{ fontFamily: "'DM Serif Display', serif" }}>{w.step}</h3>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{w.desc}</p>
                    {w.download && (
                      <a
                        href={`${import.meta.env.BASE_URL}${w.download.file}`}
                        download
                        className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded text-sm font-semibold transition-all hover:brightness-110"
                        style={{ background: "var(--accent)", color: "#FFFFFF" }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        {w.download.label}
                      </a>
                    )}
                  </div>
                  <div className={i % 2 === 1 ? "md:order-1" : ""}>
                    {w.image ? (
                      <ProjectVisual file={w.image} alt={w.screenshot} className="rounded-lg shadow-md" />
                    ) : (
                      <Placeholder label={`Screenshot: ${w.screenshot}`} aspect="16/10" />
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Key Takeaways ── */}
      <section className="py-16 px-6" style={{ background: "var(--surface)" }}>
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-2xl md:text-3xl mb-2" style={{ fontFamily: "'DM Serif Display', serif" }}>Key Takeaways</h2>
            <Divider />
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {project.takeaways.map((t, i) => (
              <Reveal key={i} delay={i + 1}>
                <div className="p-6 bg-white rounded-lg border h-full" style={{ borderColor: "var(--border)" }}>
                  <h3 className="text-base font-bold mb-2" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--accent)" }}>"{t.title}"</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {project.powerBiEmbed && (
            <Reveal delay={4}>
              <div id="live-dashboard" className="mt-10 scroll-mt-8">
                <h3 className="text-lg font-bold mb-4 text-center" style={{ fontFamily: "'DM Serif Display', serif" }}>Interactive Dashboard — Try It Live</h3>
                <div className="rounded-lg overflow-hidden shadow-md border" style={{ borderColor: "var(--border)" }}>
                  <iframe
                    title="Power BI Report"
                    src={project.powerBiEmbed}
                    width="100%"
                    height="500"
                    className="border-0"
                    allowFullScreen={true}
                  />
                </div>
              </div>
            </Reveal>
          )}
          <Reveal delay={4}>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => navigate("home", "projects")}
                className="flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ color: "var(--text-primary)" }}
              >
                {Icons.arrowLeft} Back to All Projects
              </button>
              <button
                onClick={() => navigate(`project/${nextProject.id}`)}
                className="flex items-center gap-2 text-sm font-semibold hover:underline"
                style={{ color: "var(--accent)" }}
              >
                Next: {nextProject.title} {Icons.arrowRight}
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

// ══════════════════════════════════════
//  MAIN APP
// ══════════════════════════════════════
export default function SundayDadaPortfolio() {
  const readRoute = () => {
    const hash = window.location.hash.replace(/^#\/?/, "");
    // Old or mistyped links open the home page.
    const known = hash === "city" || hash === "city-simple" || projects.some((project) => hash === `project/${project.id}`);
    return known ? hash : "home";
  };
  const [currentPage, setCurrentPage] = useState(readRoute);
  const [pendingScroll, setPendingScroll] = useState(null);

  const sectionRefs = {
    about: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    skills: useRef(null),
    contact: useRef(null),
  };

  const scrollToSection = useCallback((section) => {
    const ref = sectionRefs[section];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const navigate = useCallback((page, scrollTo = null) => {
    setCurrentPage(page);
    window.history.pushState(null, "", page === "home" ? "#/" : `#/${page}`);
    if (scrollTo) {
      setPendingScroll(scrollTo);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const handleHashChange = () => setCurrentPage(readRoute());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Handle pending scroll after page change
  useEffect(() => {
    if (pendingScroll && currentPage === "home") {
      const timer = setTimeout(() => {
        scrollToSection(pendingScroll);
        setPendingScroll(null);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [currentPage, pendingScroll, scrollToSection]);

  // Determine which project to show
  let activeProject = null;
  if (currentPage.startsWith("project/")) {
    const id = parseInt(currentPage.split("/")[1], 10);
    activeProject = projects.find((p) => p.id === id);
  }
  return (
    <>
      <FontStyle />
      {currentPage === "city" || currentPage === "city-simple" ? (
        <Suspense fallback={<p role="status" className="min-h-screen flex items-center justify-center" style={{ background: "var(--primary-dark)", color: "#FFFFFF" }}>Opening Data City…</p>}>
          {currentPage === "city" ? <City3D navigate={navigate} /> : <DataCity navigate={navigate} />}
        </Suspense>
      ) : (
      <div className="min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>
        <Navbar currentPage={currentPage} navigate={navigate} scrollToSection={scrollToSection} />
        <main className="pt-16">
          {currentPage === "home" && (
            <HomePage navigate={navigate} scrollToSection={scrollToSection} sectionRefs={sectionRefs} />
          )}
          {activeProject && (
            <ProjectPage project={activeProject} navigate={navigate} />
          )}
        </main>
        <Footer navigate={navigate} scrollToSection={scrollToSection} currentPage={currentPage} />
      </div>
      )}
    </>
  );
}
