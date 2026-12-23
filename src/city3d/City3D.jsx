import React, { useEffect, useMemo, useRef, useState } from "react";
import LiveCase from "../LiveCase";
import { TOWER_FLOOR_COLORS } from "../CityScene";
import { certifications, contactInvite, person, roles, skillGroups } from "../data/profile";
import { liveCase } from "../data/liveCase";
import { projects } from "../data/projects";
import { createCity } from "./scene";
import "../DataCity.css";
import "./City3D.css";

const LINES = liveCase.views.find((view) => view.id === "line").rows;
const project = (id) => projects.find((item) => item.id === id);
const skillCount = skillGroups.reduce((total, group) => total + group.skills.length, 0);

const PLACES = [
  { id: "meridian", label: "Meridian House", kicker: "Live case", page: "project/2", button: "Read the full case study" },
  { id: "analytics", label: "Analytics Studio", kicker: "Case study", title: project(1).title, text: project(1).hook, note: project(1).disclaimer, page: "project/1", button: "Open the case study" },
  { id: "hospital", label: "Hospital", kicker: "Practice project", title: project(3).title, text: project(3).hook, note: project(3).disclaimer, page: "project/3", button: "Open the case study" },
  { id: "skills", label: "Skills Tower", kicker: "Skills & credentials", title: `${skillGroups.length} skill groups, ${skillCount} skills, ${certifications.length} Microsoft credentials`, list: skillGroups.map((group) => group.category), text: "Each coloured level of the tower is one skill group. My Microsoft credentials are at the top.", page: "home", section: "skills", button: "See all my skills" },
  { id: "career", label: "Career Center", kicker: "Experience", title: `${roles.length} roles, one step at a time`, text: "Each block of the building is a role, climbing from ETL work in Lagos to Power BI development in Canada.", list: roles.map((role) => `${role.title}, ${role.company}`), page: "home", section: "about", button: "Read about me" },
  { id: "contact", label: "Contact Gate", kicker: "Get in touch", title: "Let's connect", text: contactInvite, page: "home", section: "contact", button: "Send me a message" },
];

const points = (line) => (line.now - line.before) * 100;
const change = (line) => (Math.abs(points(line)) < 0.05 ? "No change" : `${points(line) > 0 ? "▲" : "▼"} ${Math.abs(points(line)).toFixed(1)} pts`);

export default function City3D({ navigate }) {
  const canvas = useRef(null);
  const city = useRef(null);
  const labels = useRef({});
  const panel = useRef(null);
  const [place, setPlace] = useState(null);
  const [caseOpen, setCaseOpen] = useState(false);
  const [night, setNight] = useState(false);
  const [failed, setFailed] = useState(false);
  const selected = useMemo(() => PLACES.find((item) => item.id === place), [place]);

  useEffect(() => {
    // Labels are ordinary HTML, moved over the drawing on every frame.
    function move(key, point) {
      const element = labels.current[key];
      if (!element) return;
      element.style.transform = `translate(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px) translate(-50%, -100%)`;
      element.style.visibility = point.visible ? "visible" : "hidden";
    }
    try {
      city.current = createCity(canvas.current, {
        lines: LINES, skillColors: TOWER_FLOOR_COLORS.slice(0, skillGroups.length), roleCount: roles.length,
        onPick: (id) => { setCaseOpen(false); setPlace(id); },
        onFrame({ places, bars, host }) {
          Object.entries(places).forEach(([id, point]) => move(id, point));
          Object.entries(bars).forEach(([name, point]) => move(`bar-${name}`, point));
          move("host", host);
        },
      });
    } catch (error) {
      console.warn("The 3D city could not start.", error);
      setFailed(true);
    }
    return () => { city.current?.dispose(); city.current = null; };
  }, []);

  useEffect(() => { city.current?.flyTo(place); if (place) panel.current?.focus({ preventScroll: true }); }, [place]);
  useEffect(() => { city.current?.setNight(night); }, [night]);
  useEffect(() => {
    const close = (event) => { if (event.key === "Escape") setPlace(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => { if (import.meta.env.DEV || window.location.search.includes("stats")) window.cityStats = () => city.current?.stats(); }, []);

  const open = (id) => { setCaseOpen(false); setPlace(id); };

  return (
    <div className={`data-city city3d${night ? " is-night" : ""}${place ? " is-near" : ""}`} data-theme={night ? "dark" : "light"}>
      <div className="city3d-night" aria-hidden="true" />
      <canvas ref={canvas} className="city3d-canvas" aria-hidden="true" />

      <header className="city3d-top">
        <div className="city3d-title">
          <p>{person.name} · {person.title}</p>
          <h1>Data City</h1>
        </div>
        <nav aria-label="Data City">
          <button type="button" className="city-nav-button" onClick={() => navigate("city")}>Current city</button>
          <button type="button" className="city-theme-button" onClick={() => setNight((value) => !value)} aria-label={`Switch to ${night ? "day" : "night"}`}><span aria-hidden="true">{night ? "☼" : "☾"}</span> {night ? "Day" : "Night"}</button>
        </nav>
      </header>

      {failed ? (
        <div className="city3d-failed" role="alert"><p>Your browser can't show the 3D city.</p><button type="button" className="tower-cta" onClick={() => navigate("city")}>Open the drawn city</button></div>
      ) : (
        <div className="city3d-labels">
          <span ref={(element) => { labels.current.host = element; }} className="city3d-host" aria-hidden="true">Hi, I'm Sunday</span>
          {PLACES.map((item) => <button type="button" key={item.id} ref={(element) => { labels.current[item.id] = element; }} className={`city3d-label${place === item.id ? " is-current" : ""}`} onClick={() => open(item.id)}>{item.label}</button>)}
          {LINES.map((line) => (
            <span key={line.name} ref={(element) => { labels.current[`bar-${line.name}`] = element; }} className={`city3d-bar${line.name === "Tours" ? " is-alert" : ""}${place === "meridian" ? " is-shown" : ""}`} aria-hidden="true"><strong>{line.name}</strong>{change(line)}</span>
          ))}
        </div>
      )}

      {!place && !failed && (
        <div className="city3d-hint">
          <p><strong>Something is wrong with the red tower.</strong> Sales are up {Math.round(liveCase.sales.growth * 100)}%, but margin is up only {Math.round(liveCase.margin.growth * 100)}%.</p>
          <button type="button" onClick={() => open("meridian")}>Find out why <span aria-hidden="true">→</span></button>
          <small>Drag to turn the city. Scroll or pinch to zoom.</small>
        </div>
      )}

      {selected && (
        <aside key={selected.id} ref={panel} tabIndex={-1} className={`city3d-panel${caseOpen ? " is-case" : ""}`} aria-label={selected.label}>
          <div className="city3d-panel-top"><p>{selected.kicker}</p><button type="button" onClick={() => setPlace(null)}>← Back to the city</button></div>
          <h2>{selected.label}</h2>
          {selected.id === "meridian" ? (caseOpen ? <LiveCase openCase={() => navigate(selected.page)} /> : (
            <>
              <p className="city3d-lead">Each tower is one business line of Meridian, a made-up travel company.</p>
              <dl className="city3d-key">
                <div><dt>Height</dt><dd>Sales, January to June 2026. One floor is $250K.</dd></div>
                <div><dt><i className="is-down" /><i className="is-same" /><i className="is-up" /><span className="sr-only">Colour</span></dt><dd>Red means the margin rate fell since 2025. Green means it rose. Sand means it hardly moved.</dd></div>
              </dl>
              <p className="city3d-ask">Tours sells the most, but its margin rate fell the most too. Why?</p>
              <button type="button" className="tower-cta" onClick={() => setCaseOpen(true)}>Solve the case <span aria-hidden="true">→</span></button>
              <p className="city3d-note">{project(2).disclaimer}</p>
            </>
          )) : (
            <>
              <p className="city3d-lead">{selected.title}</p>
              <p>{selected.text}</p>
              {selected.list && <ul>{selected.list.map((item, index) => <li key={item}><i style={selected.id === "skills" ? { background: TOWER_FLOOR_COLORS[index] } : undefined} />{item}</li>)}</ul>}
              <button type="button" className="tower-cta" onClick={() => navigate(selected.page, selected.section)}>{selected.button} <span aria-hidden="true">↗</span></button>
              {selected.note && <p className="city3d-note">{selected.note}</p>}
            </>
          )}
        </aside>
      )}
    </div>
  );
}
