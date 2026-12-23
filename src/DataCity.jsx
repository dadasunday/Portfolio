import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import CityScene, { PlacePostcard, TOWER_FLOOR_COLORS } from "./CityScene";
import LiveCase from "./LiveCase";
import { skillFloors } from "./cityPlaces";
import { dashboardsOnline, projects } from "./data/projects";
import { aboutIntro, certifications, contactInvite, contactLinks, education, person, roleYears, roles, skillGroups, stats } from "./data/profile";
import "./DataCity.css";

const BASE = import.meta.env.BASE_URL;
const RESUME = `${BASE}${person.resumePdf}`;
const START = { x: 594, y: 451 };

// The 60-second tour: the places and floors that show the most in the least time.
export const TOUR = [
  { place: "meridian", floor: "case", title: "Solve a real business question" },
  { place: "hospital", floor: "dashboard", title: dashboardsOnline ? "Try a working Power BI dashboard" : "Watch a Power BI dashboard in use" },
  { place: "contact", floor: "gate", title: "Take my résumé, or say hello" },
];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function firstSentence(text) {
  const match = text.match(/^[\s\S]*?[.!?](?=\s+[A-Z]|\s*$)/);
  return match ? match[0] : text;
}

function floorPlace(floor) {
  if (floor.number === "G") return "Ground floor";
  if (floor.number === "B") return "Basement";
  return `Floor ${floor.number}`;
}

function externalLink(external) {
  return external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

function ProjectLobby({ destination, onOpen }) {
  const isMeridian = destination.id === "meridian";

  return (
    <div className="city-room">
      <svg className="city-room-art" viewBox="0 0 1000 680" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#FBF0E7" /><stop offset="1" stopColor="#E4D7CF" />
          </linearGradient>
          <linearGradient id="room-floor" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#D0B9A8" /><stop offset="1" stopColor="#B89584" />
          </linearGradient>
        </defs>
        <rect width="1000" height="680" fill="#D7C6BB" />
        <path d="M0 0h1000L810 105H190z" fill="#F9EEE2" />
        <path d="M0 0l190 105v383L0 680z" fill="#E8DCD2" />
        <path d="M1000 0L810 105v383l190 192z" fill="#D8C7BC" />
        <path d="M190 105h620v383H190z" fill="url(#room-wall)" />
        <path d="M190 488h620l190 192H0z" fill="url(#room-floor)" />
        <path d="M0 680l190-192m180 192 75-192m185 192-75-192m445 192L810 488M0 613h1000M83 554h834" fill="none" stroke="#AA8D7E" strokeWidth="2" opacity=".55" />
        <path d="M48 124l105 38v224L48 346z" fill={isMeridian ? "#759797" : "#557A87"} stroke="#F7EEE5" strokeWidth="9" />
        <path d="M99 143v221M52 241l97 34" stroke="#F7EEE5" strokeWidth="5" />
        {isMeridian ? (
          <g>
            <path d="M855 173l96-39v219l-96 37z" fill="#E4CDAF" stroke="#F4E6D8" strokeWidth="9" />
            <path d="M871 224l61-24m-61 61 61-24m-61 61 61-24" stroke="#729B94" strokeWidth="3" />
            <circle cx="871" cy="224" r="7" fill="#B56B56" /><circle cx="932" cy="200" r="7" fill="#739C8F" />
            <circle cx="871" cy="261" r="7" fill="#739C8F" /><circle cx="932" cy="237" r="7" fill="#B56B56" />
            <circle cx="871" cy="298" r="7" fill="#B56B56" /><circle cx="932" cy="274" r="7" fill="#739C8F" />
            <path d="M864 345l75-29" stroke="#B89881" strokeWidth="4" />
          </g>
        ) : (
          <g>
            <path d="M855 173l96-39v219l-96 37z" fill="#BDDBD3" stroke="#F4E6D8" strokeWidth="9" />
            <path d="M869 344v-45l15-6v45zm23-9v-73l15-6v73zm23-9v-105l15-6v105z" fill="#628E85" />
            <path d="M868 281l19-24 19 5 25-42" fill="none" stroke="#B56B56" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        <rect x="225" y="126" width="550" height="309" rx="20" fill="#26394C" />
        <rect x="236" y="137" width="528" height="287" rx="12" fill="#F7F1E8" />
        <path d="M255 148h490" stroke="#E1B099" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="506" cy="590" rx="171" ry="38" fill="#8C7268" opacity=".22" />
        <path d="M374 555h257l20 30H354z" fill="#E5CDB8" />
        <path d="M380 585v48m246-48v48" stroke="#806B65" strokeWidth="8" />
        <rect x="455" y="529" width="100" height="21" rx="4" fill="#536F72" />
        <path d="M502 529v-23" stroke="#536F72" strokeWidth="5" />
        <path d="M306 478h388" stroke={isMeridian ? "#73A999" : "#D18B70"} strokeWidth="5" strokeLinecap="round" opacity=".8" />
        <path d="M300 492h400" stroke="#F9EEE2" strokeWidth="2" strokeLinecap="round" />
        <path d="M288 567l-14 40m438-40 14 40" stroke="#C9AC9A" strokeWidth="4" />
        <path d="M858 547h48l-8 39h-32z" fill="#C77A5D" />
        <path d="M882 546v-84m0 41q-31-10-28-35 22 3 28 28m0 1q8-30 30-33 3 26-30 40" fill="#72A48D" stroke="#558673" strokeWidth="3" />
        <circle cx="500" cy="52" r="13" fill="#FFECB8" opacity=".8" />
        <path d="M450 46h100" stroke="#E6D1AE" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <button type="button" className="city-room-screen" onClick={onOpen} aria-label={`Open ${destination.project.title} case study`}>
        <img src={`${BASE}${destination.project.thumbnail}`} alt="" />
        <span>OPEN CASE STUDY ↗</span>
      </button>
      <span className="city-room-caption">ILLUSTRATIVE PROJECT ROOM</span>
    </div>
  );
}

// A small likeness of the portfolio's owner: shaved head, short beard, navy suit and blue tie.
function TravelerAvatar() {
  return (
    <svg className="city-traveler-body" viewBox="0 0 48 76">
      <ellipse cx="24" cy="72.5" rx="14" ry="3" fill="#263F40" opacity=".28" />
      <g className="city-traveler-figure" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">
        <g className="city-traveler-leg"><path d="M17 50h7v19h-7z" fill="#1B2740" /><path d="M14.5 68h9.5v4h-9.5z" fill="#3A2A22" /></g>
        <g className="city-traveler-leg is-right"><path d="M24 50h7v19h-7z" fill="#1B2740" /><path d="M24 68h9.5v4H24z" fill="#3A2A22" /></g>
        <path d="M13 32q-4 1-4.500 6L8 51h5zM35 32q4 1 4.500 6L40 51h-5z" fill="#1D2B47" />
        <circle cx="10.500" cy="52" r="2.600" fill="#7A4B32" /><circle cx="37.500" cy="52" r="2.600" fill="#7A4B32" />
        <path d="M13 32q5-3 11-3t11 3v22H13z" fill="#24365A" />
        <ellipse cx="12.500" cy="17.500" rx="2.400" ry="3.300" fill="#7A4B32" /><ellipse cx="35.500" cy="17.500" rx="2.400" ry="3.300" fill="#7A4B32" />
        <path d="M24 3C16.500 3 12.800 8.500 12.800 15.500 12.800 24 18 30 24 30s11.200-6 11.200-14.500C35.200 8.500 31.500 3 24 3z" fill="#8A573B" />
      </g>
      <g className="city-traveler-figure">
        <path d="M18.500 29.500L24 42l5.500-12.500Q24 27 18.500 29.500z" fill="#EAF2FB" />
        <path d="M22.300 31.500h3.400l-.7 2.500 1.500 8L24 45l-2.500-3 1.500-8z" fill="#6F9BE0" />
        <path d="M18.500 29.500L15.500 34l8.500 13 8.500-13-3-4.500L24 43z" fill="#1B2A48" />
        <path d="M13 17.500c0 7.500 5 13 11 13s11-5.500 11-13c-1.500 3-3 4-5 4-2-1-4-1.300-6-1.300s-4 .3-6 1.300c-2 0-3.500-1-5-4z" fill="#2A1B15" />
        <path d="M20.500 23.800q3.500 2.400 7 0" fill="none" stroke="#F3D9CB" strokeWidth="1.500" strokeLinecap="round" />
        <path d="M17.300 12.300q2-1.300 4 0M26.700 12.300q2-1.300 4 0" fill="none" stroke="#2A1B15" strokeWidth="1.300" strokeLinecap="round" />
        <circle cx="19.500" cy="15.300" r="1.350" fill="#1A1210" /><circle cx="28.500" cy="15.300" r="1.350" fill="#1A1210" />
        <path d="M24 15.500l-1 3.300h2" fill="none" stroke="#643D28" strokeWidth="1" strokeLinecap="round" />
        <path d="M18 7q2.500-2 5-1.800" fill="none" stroke="#B67D5B" strokeWidth="1.600" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function FloorBoard({ kicker, title, aside, children }) {
  return (
    <div className={`tower-board${aside ? " has-aside" : ""}`}>
      <div className="tower-board-main">
        <p className="tower-kicker">{kicker}</p>
        <h3>{title}</h3>
        {children}
      </div>
      {aside}
    </div>
  );
}

function FloorDirectory({ floors, goTo, current }) {
  const entries = floors.map((floor, index) => ({ floor, index })).filter(({ index }) => index !== current).reverse();
  return (
    <ul className="tower-directory">
      {entries.map(({ floor, index }) => (
        <li key={floor.key}>
          <button type="button" onClick={() => goTo(index)}>
            <span className="tower-directory-number" style={floor.color ? { "--floor-color": floor.color } : undefined}>{floor.number}</span>
            <span><strong>{floor.title}</strong><small>{floor.sub}</small></span>
            <span className="tower-directory-arrow" aria-hidden="true">{index > current ? "▲" : "▼"}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Metrics({ items, compact = false }) {
  return (
    <dl className={`tower-metrics${compact ? " is-compact" : ""}`}>
      {items.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
    </dl>
  );
}

function DashboardFloor({ project }) {
  return (
    <>
      <p className="tower-text">{project.disclaimer}</p>
      {project.powerBiEmbed ? (
        <>
          <iframe className="tower-dashboard" title={`${project.title}: live Power BI dashboard`} src={project.powerBiEmbed} loading="lazy" allowFullScreen />
          <a className="tower-cta" href={project.powerBiEmbed} {...externalLink(true)}>Open it full screen <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
        </>
      ) : (
        <>
          <img className="tower-recording" src={`${BASE}${project.thumbnail}`} alt="Recording of the Power BI dashboard being filtered and explored" />
          <p className="case-note">This is a recording of the Power BI dashboard.</p>
        </>
      )}
    </>
  );
}

export function projectFloors(destination, navigate) {
  const { project } = destination;
  const open = () => navigate(`project/${project.id}`);
  const lesson = project.takeaways?.[0];
  const tryIt = [];
  if (destination.id === "meridian") tryIt.push({ key: "case", name: "Live case", sub: "Solve it yourself", title: "Live case", color: "#6FB7C8", tall: true, render: () => <LiveCase openCase={open} />, plain: true });
  if (destination.id === "hospital") tryIt.push({ key: "dashboard", name: dashboardsOnline ? "Live dashboard" : "Dashboard", sub: "Power BI", title: dashboardsOnline ? "Try the dashboard" : "See the dashboard", color: "#6FB7C8", tall: true, render: () => <DashboardFloor project={project} /> });
  const floors = [
    { key: "lobby", name: "Lobby", sub: "Project room", title: "Project room", art: true, render: () => <ProjectLobby destination={destination} onOpen={open} /> },
    ...tryIt,
    {
      key: "problem", name: "The problem", sub: `${project.challenges.length} challenges`, title: "What was getting in the way", color: "#D78972",
      render: () => (
        <ul className="tower-cards">
          {project.challenges.map((challenge) => <li key={challenge.title}><strong>{challenge.title}</strong><span>{firstSentence(challenge.problem)}</span></li>)}
        </ul>
      ),
    },
    {
      key: "process", name: "The process", sub: `${project.walkthrough.length} steps`, title: "How the work was done", color: "#73A78E",
      render: () => (
        <ol className="tower-steps">
          {project.walkthrough.map((step, index) => <li key={step.step}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{step.step}</li>)}
        </ol>
      ),
    },
    {
      key: "outcome", name: "The outcome", sub: "Results & lessons", title: "What it delivered", color: "#E3B65A",
      render: () => (
        <>
          <Metrics items={project.metricBoxes} />
          {lesson && <p className="tower-lesson"><span>Lesson</span>{lesson.title}</p>}
          <button type="button" className="tower-cta" onClick={open}>Read the full case study <span aria-hidden="true">↗</span></button>
        </>
      ),
    },
  ];
  return floors.map((floor, index) => ({ ...floor, number: index ? String(index) : "G" }));
}

export function skillsFloors() {
  const groups = skillGroups.map((group, index) => {
    const info = skillFloors[group.category] || {};
    return {
      key: group.category, number: String(index + 1), name: info.short || group.category, sub: `${group.skills.length} skills`, title: group.category,
      color: TOWER_FLOOR_COLORS[index % TOWER_FLOOR_COLORS.length],
      render: () => (
        <>
          {info.tagline && <p className="tower-text">{info.tagline}</p>}
          <ul className="tower-chips">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </>
      ),
    };
  });

  return [
    {
      key: "lobby", number: "G", name: "Lobby", sub: "Floor directory", title: "Welcome to the Skills Tower",
      render: ({ floors, goTo, current }) => (
        <>
          <p className="tower-text">The tools I use to take data from source systems to the reports leaders read. Each floor holds one skill group, and my Microsoft credentials are on the top floor.</p>
          <FloorDirectory floors={floors} goTo={goTo} current={current} />
        </>
      ),
    },
    ...groups,
    {
      key: "credentials", number: String(skillGroups.length + 1), name: "Credentials", sub: `${certifications.length} from Microsoft`, title: "Microsoft credentials",
      color: TOWER_FLOOR_COLORS[skillGroups.length % TOWER_FLOOR_COLORS.length],
      render: () => (
        <ul className="tower-certs">
          {certifications.map((cert) => (
            <li key={cert.name}>
              <img src={`${BASE}${cert.badge}`} alt="" />
              <span>
                <strong>{cert.name}</strong>
                {cert.link && <a href={cert.link} {...externalLink(true)}>Verify credential <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
              </span>
            </li>
          ))}
        </ul>
      ),
    },
  ];
}

export function careerFloors() {
  return [
    {
      key: "foundations", number: "B", name: "Foundations", sub: "Education", title: `${education.degree}, ${education.field}`,
      render: () => (
        <>
          <p className="tower-place">{education.school}</p>
          <p className="tower-text">{education.note}</p>
        </>
      ),
    },
    {
      key: "lobby", number: "G", name: "Lobby", sub: "About me", title: "Hello, I'm Sunday.",
      aside: <img className="tower-photo" src={`${BASE}${person.photo}`} alt={`Portrait of ${person.name}`} />,
      render: () => (
        <>
          <p className="tower-text">{aboutIntro} Ride up to follow my career, one role per floor.</p>
          <Metrics items={Object.values(stats)} compact />
          <a className="tower-cta" href={RESUME} download>Download résumé <span aria-hidden="true">↓</span></a>
        </>
      ),
    },
    ...roles.map((role, index) => ({
      key: role.title, number: String(index + 1), name: role.short || role.title, sub: roleYears(role), title: role.title, kicker: `Floor ${index + 1} · ${role.period}`,
      render: () => (
        <>
          <p className="tower-place">{role.company} · {role.location}{role.current && <span className="tower-badge">Current role</span>}</p>
          <ul className="tower-list">{role.bullets.filter((bullet) => bullet.featured).map((bullet) => <li key={bullet.text}>{bullet.text}</li>)}</ul>
        </>
      ),
    })),
  ];
}

export function contactFloors(navigate) {
  return [
    {
      key: "gate", number: "G", name: "The gate", title: "Let's connect", kicker: "Contact Gate",
      aside: <div className="tower-gate-art" aria-hidden="true"><PlacePostcard place="contact" id="gate-postcard" /></div>,
      render: () => (
        <>
          <p className="tower-text">{contactInvite}</p>
          <ul className="tower-links">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...externalLink(link.external)}>
                  <strong>{link.label}</strong><small>{link.detail}</small>
                  {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
            <li><a href={RESUME} download><strong>Résumé</strong><small>Download the PDF</small></a></li>
          </ul>
          <button type="button" className="tower-cta" onClick={() => navigate("home", "contact")}>Write me a message <span aria-hidden="true">↗</span></button>
        </>
      ),
    },
  ];
}

function CityTower({ destination, floors, startFloor }) {
  const [target, setTarget] = useState(startFloor);
  const [shown, setShown] = useState(startFloor);
  const tower = useRef(null);
  const content = useRef(null);
  const floorList = useRef(null);
  const lastShown = useRef(startFloor);
  const single = floors.length === 1;
  const moving = target !== shown;
  const floor = floors[shown];
  const direction = target > shown ? "up" : target < shown ? "down" : null;

  useEffect(() => {
    if (target === shown) return;
    const timer = setTimeout(() => setShown(target), 260 + 60 * Math.abs(target - shown));
    return () => clearTimeout(timer);
  }, [target, shown]);

  // On narrow screens the floors form a scrolling strip; keep the requested floor in view.
  useEffect(() => {
    const list = floorList.current;
    const button = list?.querySelector('[aria-pressed="true"]');
    if (!button || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [target]);

  // If the control the visitor used left the page with the old floor, continue from the new floor.
  useEffect(() => {
    if (lastShown.current === shown) return;
    lastShown.current = shown;
    if (!tower.current?.contains(document.activeElement)) content.current?.focus({ preventScroll: true });
  }, [shown]);

  function goTo(index) {
    if (index < 0 || index >= floors.length || index === target) return;
    setTarget(index);
    if (prefersReducedMotion()) setShown(index);
  }

  return (
    <div ref={tower} className={`city-tower${single ? " is-single" : ""}${floor.tall ? " is-tall" : ""}`} style={{ "--tower-accent": destination.accent }}>
      {!single && (
        <div className="city-tower-shaft">
          <p className="city-tower-shaft-title" aria-hidden="true">ELEVATOR</p>
          <div ref={floorList} className="city-tower-floors" role="group" aria-label={`${destination.label} elevator`} style={{ "--floors": floors.length, "--floor": target, "--travel": `${0.25 + 0.06 * Math.abs(target - shown)}s` }}>
            <span className="city-tower-rail" aria-hidden="true" />
            <span className="city-tower-car" aria-hidden="true" />
            {floors.map((item, index) => (
              <button type="button" key={item.key} className="city-tower-floor" aria-pressed={index === target} aria-label={`${floorPlace(item)}: ${item.title}`} onClick={() => goTo(index)}>
                <span className="city-tower-floor-number" style={item.color ? { "--floor-color": item.color } : undefined}>{item.number}</span>
                <span className="city-tower-floor-name">{item.name}{item.sub && <small>{item.sub}</small>}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="city-tower-room">
        {!single && (
          <div className="city-tower-display">
            <span className="city-tower-led" aria-hidden="true"><span>{direction === "up" ? "▲" : direction === "down" ? "▼" : "●"}</span>{floors[target].number}</span>
            <span className="city-tower-display-name" aria-live="polite">{floorPlace(floor)} · {floor.name}</span>
          </div>
        )}
        <div className={`city-tower-stage${moving ? " is-moving" : ""}`} style={{ "--floor-color": floor.color || destination.accent }}>
          <div key={floor.key} ref={content} className={`city-tower-content${floor.art ? " is-art" : ""}`} tabIndex={-1} role="group" aria-label={`${floorPlace(floor)}: ${floor.title}`}>
            {floor.art ? floor.render() : floor.plain ? <div className="tower-board">{floor.render()}</div> : (
              <FloorBoard kicker={floor.kicker || `${floorPlace(floor)} · ${floor.name}`} title={floor.title} aside={floor.aside}>
                {floor.render({ floors, goTo, current: shown })}
              </FloorBoard>
            )}
          </div>
          {!single && (
            <>
              <span className="city-tower-door is-left" aria-hidden="true" />
              <span className="city-tower-door is-right" aria-hidden="true" />
              {moving && <span className="city-tower-transit" aria-hidden="true">{direction === "up" ? "Going up" : "Going down"} to {floors[target].name}…</span>}
            </>
          )}
        </div>
        {!single && (
          <div className="city-tower-footer">
            <button type="button" onClick={() => goTo(target - 1)} disabled={target === 0} aria-label={target > 0 ? `Down to ${floors[target - 1].name}` : "Already on the lowest floor"}>
              <span aria-hidden="true">▼</span> {target > 0 ? floors[target - 1].name : "Lowest floor"}
            </button>
            <button type="button" onClick={() => goTo(target + 1)} disabled={target === floors.length - 1} aria-label={target < floors.length - 1 ? `Up to ${floors[target + 1].name}` : "Already on the top floor"}>
              {target < floors.length - 1 ? floors[target + 1].name : "Top floor"} <span aria-hidden="true">▲</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DataCity({ navigate }) {
  const [selectedId, setSelectedId] = useState("meridian");
  const [inside, setInside] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);
  const [journey, setJourney] = useState(null);
  // One switch: night darkens both the page and the city.
  const [night, setNight] = useState(false);
  const [tourStop, setTourStop] = useState(null);
  const mapViewport = useRef(null);
  const mapContent = useRef(null);
  const traveler = useRef(null);
  const mapHeading = useRef(null);
  const focusOnArrival = useRef(false);
  const displayedZoom = useRef(zoom);
  const previousViewport = useRef(null);
  const drag = useRef(null);
  const skillCount = skillGroups.reduce((total, group) => total + group.skills.length, 0);
  const destinations = [
    { id: "meridian", kind: "project", project: projects.find((project) => project.id === 2), label: "Meridian House", short: "Meridian", number: "01", description: "Fabric & executive reporting", arrival: { x: 316, y: 329 }, accent: "#73A999" },
    { id: "analytics", kind: "project", project: projects.find((project) => project.id === 1), label: "Analytics Studio", short: "Analytics", number: "02", description: "Power BI & semantic modeling", arrival: { x: 876, y: 315 }, accent: "#D18B70" },
    { id: "hospital", kind: "project", project: projects.find((project) => project.id === 3), label: "Hospital", short: "the hospital", number: "03", description: "Power BI dashboard & analysis", arrival: { x: 914, y: 609 }, accent: "#8C86A6" },
    {
      id: "skills", kind: "place", label: "Skills Tower", short: "the tower", number: "04", description: "Skills & credentials", arrival: { x: 606, y: 264 }, accent: "#386F70",
      detail: {
        type: "Skills & credentials", heading: `${skillGroups.length} skill groups, ${skillCount} skills, ${certifications.length} Microsoft credentials`,
        text: "Ride the elevator through the tools I use every day, from semantic models and DAX to Fabric, Power Apps and automation.",
        metaLabel: "THE FLOORS INSIDE", metaValue: "One skill group per floor, credentials on top",
        secondary: { label: "View skills on the main site", page: "home", section: "skills" },
      },
    },
    {
      id: "career", kind: "place", label: "Career Center", short: "the center", number: "05", description: "About me & experience", arrival: { x: 270, y: 602 }, accent: "#D4976B",
      detail: {
        type: "About & experience", heading: `${roles.length} roles since ${roleYears(roles[0]).slice(0, 4)}, from ${roles[0].title} to ${roles[roles.length - 1].title}`,
        text: "Each floor is a step in my career, from ETL work in Lagos to Power BI development in Canada. My education is in the foundations.",
        metaLabel: "THE FLOORS INSIDE", metaValue: "Foundations, lobby & one role per floor",
        secondary: { label: "Read the About section", page: "home", section: "about" },
      },
    },
    {
      id: "contact", kind: "place", label: "Contact Gate", short: "the gate", number: "06", description: "Email, LinkedIn & résumé", arrival: { x: 600, y: 640 }, accent: "#9A432F",
      detail: {
        type: "Get in touch", heading: "Email, LinkedIn, GitHub & résumé",
        text: contactInvite,
        metaLabel: "AT THE GATE", metaValue: "Direct links & a message form",
        secondary: { label: "Send a message", page: "home", section: "contact" },
      },
    },
  ];
  const selected = destinations.find((destination) => destination.id === selectedId);
  const detail = selected.kind === "project"
    ? {
      type: `${selected.project.industry} / Case study`, heading: selected.project.title, text: selected.project.hook,
      metaLabel: "THE FLOORS INSIDE", metaValue: `${({ meridian: "Live case", hospital: "Dashboard" })[selected.id] || "Lobby"}, problem, process & outcome`,
      secondary: { label: "View full case study", page: `project/${selected.project.id}` },
    }
    : selected.detail;

  function floorsFor(destination) {
    if (destination.kind === "project") return projectFloors(destination, navigate);
    if (destination.id === "skills") return skillsFloors();
    if (destination.id === "career") return careerFloors();
    return contactFloors(navigate);
  }

  useLayoutEffect(() => {
    const viewport = mapViewport.current;
    const content = mapContent.current;
    if (!viewport || !content) {
      previousViewport.current = null;
      displayedZoom.current = zoom;
      return;
    }

    if (previousViewport.current !== viewport) {
      previousViewport.current = viewport;
      displayedZoom.current = zoom;
      content.style.width = `${zoom * 100}%`;
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
      return;
    }

    let frame;
    const startZoom = displayedZoom.current;
    const startTime = performance.now();
    const duration = prefersReducedMotion() ? 0 : 240;

    function updateZoom(value) {
      const ratio = value / displayedZoom.current;
      const centerX = (viewport.scrollLeft + viewport.clientWidth / 2) * ratio;
      const centerY = (viewport.scrollTop + viewport.clientHeight / 2) * ratio;
      content.style.width = `${value * 100}%`;
      viewport.scrollLeft = centerX - viewport.clientWidth / 2;
      viewport.scrollTop = centerY - viewport.clientHeight / 2;
      displayedZoom.current = value;
    }

    function animate(now) {
      const progress = duration ? Math.min((now - startTime) / duration, 1) : 1;
      updateZoom(startZoom + (zoom - startZoom) * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    if (duration) frame = requestAnimationFrame(animate);
    else updateZoom(zoom);
    return () => cancelAnimationFrame(frame);
  }, [zoom, inside]);

  useEffect(() => {
    const viewport = mapViewport.current;
    if (!viewport) return;

    let wheelDistance = 0;
    function handleWheel(event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (journey) {
        event.preventDefault();
        return;
      }
      const direction = Math.sign(event.deltaY);
      if ((direction > 0 && zoom === 1) || (direction < 0 && zoom === 2)) {
        wheelDistance = 0;
        return;
      }

      event.preventDefault();
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientHeight : 1;
      if (Math.sign(wheelDistance) !== direction) wheelDistance = 0;
      wheelDistance += event.deltaY * unit;
      const steps = Math.trunc(wheelDistance / 100);
      if (steps !== 0) {
        wheelDistance -= steps * 100;
        setZoom((value) => Math.max(1, Math.min(2, value - steps * 0.25)));
      }
    }

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", handleWheel);
  }, [inside, zoom, journey]);

  useEffect(() => {
    if (!journey) return;
    let frame;
    let startTime;
    let previousTime;
    function walk(now) {
      if (startTime === undefined) startTime = now;
      const elapsed = previousTime === undefined ? 0 : Math.min(now - previousTime, 50);
      previousTime = now;
      const progress = Math.min(Math.max((now - startTime - 100) / 900, 0), 1);
      const x = START.x + (journey.arrival.x - START.x) * progress;
      const y = START.y + (journey.arrival.y - START.y) * progress;
      const viewport = mapViewport.current;
      const content = mapContent.current;
      if (traveler.current && viewport && content) {
        traveler.current.style.left = `${x / 12}%`;
        traveler.current.style.top = `${y / 7.6}%`;
        if (progress > 0) {
          const follow = 1 - Math.exp(-elapsed / 120);
          const targetX = content.clientWidth * x / 1200 - viewport.clientWidth / 2;
          const targetY = content.clientHeight * y / 760 - viewport.clientHeight / 2;
          viewport.scrollLeft += (targetX - viewport.scrollLeft) * follow;
          viewport.scrollTop += (targetY - viewport.scrollTop) * follow;
        }
      }
      if (progress < 1) frame = requestAnimationFrame(walk);
      else {
        setJourney(null);
        setInside(true);
      }
    }
    frame = requestAnimationFrame(walk);
    return () => cancelAnimationFrame(frame);
  }, [journey]);

  useLayoutEffect(() => {
    if (inside && focusOnArrival.current) {
      mapHeading.current?.focus({ preventScroll: true });
      focusOnArrival.current = false;
    }
  }, [inside]);

  function goToTourStop(index) {
    setJourney(null);
    setTourStop(index);
    setSelectedId(TOUR[index].place);
    setInside(true);
    focusOnArrival.current = true;
    if (inside) mapHeading.current?.focus({ preventScroll: true });
    mapHeading.current?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
  }

  function leaveBuilding() {
    setTourStop(null);
    setInside(false);
  }

  function startJourney(destination, revealMap = false) {
    if (journey) return;
    setTourStop(null);
    setSelectedId(destination.id);
    focusOnArrival.current = true;
    if (prefersReducedMotion()) {
      setInside(true);
      return;
    }
    if (revealMap) mapViewport.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setZoom(1.5);
    setJourney({ ...destination, previousZoom: zoom });
  }

  function cancelJourney() {
    if (!journey) return;
    setZoom(journey.previousZoom);
    setJourney(null);
    focusOnArrival.current = false;
    if (traveler.current) {
      traveler.current.style.left = `${START.x / 12}%`;
      traveler.current.style.top = `${START.y / 7.6}%`;
    }
    mapHeading.current?.focus({ preventScroll: true });
  }

  function finishJourney() {
    setJourney(null);
    setInside(true);
  }

  function startDrag(event) {
    if (journey || zoom === 1 || event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("button")) return;
    const viewport = event.currentTarget;
    const bounds = viewport.getBoundingClientRect();
    if (event.clientX >= bounds.left + viewport.clientLeft + viewport.clientWidth || event.clientY >= bounds.top + viewport.clientTop + viewport.clientHeight) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    setDragging(true);
    event.preventDefault();
  }

  function moveDrag(event) {
    if (!drag.current || drag.current.id !== event.pointerId) return;
    event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
    event.currentTarget.scrollTop = drag.current.top - (event.clientY - drag.current.y);
  }

  function endDrag(event) {
    if (!drag.current || drag.current.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  function insideHint() {
    if (selected.kind === "project") return "RIDE THE ELEVATOR, OR SELECT THE SCREEN TO OPEN THE CASE STUDY";
    if (selected.id === "contact") return "CHOOSE A WAY TO GET IN TOUCH";
    return "RIDE THE ELEVATOR TO VISIT EACH FLOOR";
  }

  let insideView = null;
  if (inside) {
    const floors = floorsFor(selected);
    const startKey = tourStop === null ? "lobby" : TOUR[tourStop].floor;
    insideView = <CityTower key={`${selected.id}-${tourStop}`} destination={selected} floors={floors} startFloor={Math.max(0, floors.findIndex((floor) => floor.key === startKey))} />;
  }

  return (
    <div className="data-city" data-theme={night ? "dark" : "light"}>
      <header className="city-header">
        <div className="city-brand">
          <span className="city-brand-mark" aria-hidden="true">SD</span>
          <span><strong>Sunday Dada</strong><small>ANALYTICS PORTFOLIO</small></span>
        </div>
        <div className="city-header-note">A LITTLE WORLD OF DATA <span aria-hidden="true">✦</span></div>
        <nav className="city-actions" aria-label="Portfolio navigation">
          <button type="button" className="city-nav-button" onClick={() => navigate("home", "projects")}>Project list <span aria-hidden="true">↗</span></button>
          <button type="button" className="city-theme-button" onClick={() => setNight((value) => !value)} aria-label={`Switch to ${night ? "day" : "night"}`}>
            <span aria-hidden="true">{night ? "☼" : "☾"}</span> {night ? "Day" : "Night"}
          </button>
        </nav>
      </header>

      <main className="city-main">
        <div className="city-intro">
          <div>
            <p className="city-eyebrow"><span aria-hidden="true">✦</span> WELCOME TO MY WORLD OF DATA</p>
            <h1>Come explore <em>Data City.</em></h1>
            <p className="city-lede">Every building has a story. Pick a place to see how I turn data into decisions.</p>
            {!inside && <button type="button" className="city-tour-start" onClick={() => goToTourStop(0)}><span aria-hidden="true">▶</span> Short on time? Take the 60-second tour</button>}
          </div>
          <div className="city-intro-note"><span>THE ANALYTICS DISTRICT</span><strong>{destinations.length} places to explore</strong></div>
        </div>

        <div className="city-layout">
          <section className="city-map-panel" aria-labelledby="city-map-heading">
            <div className="city-panel-header">
              <div><p className="city-kicker">{inside ? "YOU'VE ARRIVED" : "EXPLORE THE DISTRICT"}</p><h2 ref={mapHeading} tabIndex={-1} id="city-map-heading">{inside ? selected.label : "A city built around real work"}</h2></div>
              {inside ? (
                <button type="button" className="city-back-button" onClick={leaveBuilding}>← Back to the city</button>
              ) : <span className="city-map-tag">SELECT A PLACE <span aria-hidden="true">↘</span></span>}
            </div>
            {inside && tourStop !== null && (
              <div className="city-tour" role="group" aria-label="60-second tour">
                <span role="status"><small>Stop {tourStop + 1} of {TOUR.length}</small><strong>{TOUR[tourStop].title}</strong></span>
                {tourStop > 0 && <button type="button" onClick={() => goToTourStop(tourStop - 1)}>Back</button>}
                {tourStop < TOUR.length - 1
                  ? <button type="button" className="is-main" onClick={() => goToTourStop(tourStop + 1)}>Next stop <span aria-hidden="true">→</span></button>
                  : <a className="is-main" href={RESUME} download>Download résumé <span aria-hidden="true">↓</span></a>}
                <button type="button" onClick={leaveBuilding}>End tour</button>
              </div>
            )}
            {inside ? insideView : (
              <>
                <div className="city-map">
                  <div
                    ref={mapViewport}
                    className={`city-map-viewport${zoom > 1 ? " is-zoomed" : ""}${dragging ? " is-dragging" : ""}`}
                    tabIndex={0}
                    role="region"
                    aria-label="City map. Use the mouse wheel to zoom, or use the controls. When zoomed, drag the map or use the scrollbars or arrow keys to explore."
                    onPointerDown={startDrag}
                    onPointerMove={moveDrag}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onLostPointerCapture={endDrag}
                  >
                    <div ref={mapContent} className="city-map-content">
                      <CityScene night={night} />
                      {journey && (
                        <svg className="city-route" viewBox="0 0 1200 760" preserveAspectRatio="none" aria-hidden="true">
                          <path d={`M${START.x} ${START.y} L${journey.arrival.x} ${journey.arrival.y}`} />
                        </svg>
                      )}
                      <div ref={traveler} className={`city-traveler${journey ? " is-walking" : ""}`} style={{ left: `${START.x / 12}%`, top: `${START.y / 7.6}%` }} aria-hidden="true">
                        <span className="city-traveler-label">YOU</span>
                        <TravelerAvatar />
                      </div>
                      {destinations.map((destination) => (
                        <button
                          type="button"
                          key={destination.id}
                          className={`city-landmark city-landmark-${destination.id}${selectedId === destination.id ? " is-selected" : ""}`}
                          onClick={() => startJourney(destination)}
                          aria-disabled={Boolean(journey)}
                          aria-label={`Visit ${destination.label}: ${destination.kind === "project" ? destination.project.title : destination.description}`}
                        >
                          <span className="city-landmark-number">{destination.number}</span>
                          <span>{destination.label}<small>VISIT THIS PLACE</small></span>
                          <span className="city-landmark-arrow" aria-hidden="true">↗</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  {journey && (
                    <div className="city-journey-notice">
                      <span role="status">On the way to {journey.label}…</span>
                      <button type="button" onClick={finishJourney}>Skip</button>
                      <button type="button" onClick={cancelJourney}>Cancel</button>
                    </div>
                  )}
                  <div className="city-map-controls" role="group" aria-label="City map controls">
                    <button type="button" onClick={() => setZoom((value) => Math.min(2, value + 0.25))} disabled={Boolean(journey) || zoom === 2} aria-label="Zoom in">+</button>
                    <span aria-live="polite" aria-atomic="true">{Math.round(zoom * 100)}%</span>
                    <button type="button" onClick={() => setZoom((value) => Math.max(1, value - 0.25))} disabled={Boolean(journey) || zoom === 1} aria-label="Zoom out">−</button>
                    <button type="button" onClick={() => setZoom(1)} disabled={Boolean(journey) || zoom === 1} aria-label="Show the whole city">Fit</button>
                  </div>
                </div>
                <div className="city-directory" aria-label="Select a destination">
                  {destinations.map((destination) => (
                    <button type="button" key={destination.id} onClick={() => startJourney(destination, true)} aria-disabled={Boolean(journey)} className={selectedId === destination.id ? "is-selected" : ""}>
                      <span className="city-directory-number">{destination.number}</span><span><strong>{destination.label}</strong><small>{destination.description}</small></span><span className="city-directory-arrow" aria-hidden="true">↗</span>
                    </button>
                  ))}
                </div>
              </>
            )}
            <div className="city-map-footer">
              <span><span className="city-dot" aria-hidden="true" /> {inside ? insideHint() : journey ? `FOLLOW THE PATH TO ${journey.label.toUpperCase()}` : zoom > 1 ? "DRAG OR SWIPE TO EXPLORE" : "SCROLL TO ZOOM OR CHOOSE A PLACE"}</span>
            </div>
          </section>

          <aside className="city-detail" aria-live="polite" aria-atomic="true">
            <div className="city-detail-top">
              <p className="city-kicker">DESTINATION / {selected.number}</p>
              <span>✦</span>
            </div>
            <div className="city-image">
              {selected.kind === "project"
                ? <img src={`${BASE}${selected.project.thumbnail}`} alt="" />
                : <PlacePostcard place={selected.id} night={night} />}
              <span>{selected.id === "hospital" ? "PRACTICE PROJECT" : "ILLUSTRATION"}</span>
            </div>
            <div className="city-detail-body">
              <p className="city-detail-type">{detail.type}</p>
              <h2>{selected.label}</h2>
              <p className="city-project-title">{detail.heading}</p>
              <p>{detail.text}</p>
              <div className="city-detail-rule" />
              <div className="city-detail-meta"><span>{detail.metaLabel}</span><strong>{detail.metaValue}</strong></div>
              {!inside && (journey
                ? <button type="button" className="city-primary-button" onClick={finishJourney}>Skip journey <span aria-hidden="true">↗</span></button>
                : <button type="button" className="city-primary-button" onClick={() => startJourney(selected, true)}>Visit {selected.short} <span aria-hidden="true">↗</span></button>)}
              <button type="button" className="city-secondary-button" onClick={() => navigate(detail.secondary.page, detail.secondary.section)}>
                {detail.secondary.label} <span aria-hidden="true">↗</span>
              </button>
            </div>
          </aside>
        </div>

        <div className="city-bottom">
          <p><strong>A portfolio with a sense of place.</strong> Prefer a plain page? The case studies are on the main site too.</p>
          <button type="button" onClick={() => navigate("city")}>Open the 3D city <span aria-hidden="true">↗</span></button>
          <button type="button" onClick={() => navigate("home")}>View the main portfolio <span aria-hidden="true">↗</span></button>
        </div>
      </main>
    </div>
  );
}
