import React, { useEffect, useMemo, useRef, useState } from "react";
import DataCity, { TOUR, careerFloors, contactFloors, projectFloors, skillsFloors } from "../DataCity";
import LiveCase from "../LiveCase";
import { TOWER_FLOOR_COLORS } from "../CityScene";
import { certifications, person, roles, skillGroups } from "../data/profile";
import { liveCase } from "../data/liveCase";
import { projects } from "../data/projects";
import { createCity } from "./scene";
import "../DataCity.css";
import "./City3D.css";

const LINES = liveCase.views.find((view) => view.id === "line").rows;
const project = (id) => projects.find((item) => item.id === id);
const skillCount = skillGroups.reduce((total, group) => total + group.skills.length, 0);

const PLACES = [
  { id: "meridian", project: 2, label: "Meridian House", kicker: "Live case", page: "project/2", button: "Read the full case study" },
  { id: "analytics", project: 1, label: "Analytics Studio", kicker: "Case study", title: project(1).title, text: project(1).hook, page: "project/1", button: "Open the case study" },
  { id: "hospital", project: 3, label: "Hospital", kicker: "Practice project", title: project(3).title, text: project(3).hook, page: "project/3", button: "Open the case study" },
  { id: "skills", label: "Skills Tower", kicker: "Skills & credentials", title: `${skillGroups.length} skill groups, ${skillCount} skills, ${certifications.length} Microsoft credentials`, list: skillGroups.map((group) => group.category), text: "Each coloured level of the tower is one skill group. My Microsoft credentials are at the top.", page: "home", section: "skills", button: "See all my skills" },
  { id: "career", label: "Career Center", kicker: "Experience", title: `${roles.length} roles, one step at a time`, text: "Each block of the building is a role, climbing from ETL work in Lagos to Power BI development in Canada.", list: roles.map((role) => `${role.title}, ${role.company}`) },
  { id: "contact", label: "Contact Gate", kicker: "Get in touch" },
];

const RESUME = `${import.meta.env.BASE_URL}${person.resumePdf}`;

// The rooms inside a building, shared with the drawn city. The lobby is replaced by the overview.
function roomsFor(place, navigate) {
  const floors = place.project ? projectFloors({ id: place.id, project: project(place.project) }, navigate)
    : place.id === "skills" ? skillsFloors() : place.id === "career" ? careerFloors() : contactFloors(navigate);
  return floors.filter((floor) => floor.key !== "lobby");
}

const points = (line) => (line.now - line.before) * 100;
const change = (line) => (Math.abs(points(line)) < 0.05 ? "No change" : `${points(line) > 0 ? "▲" : "▼"} ${Math.abs(points(line)).toFixed(1)} pts`);

export default function City3D({ navigate }) {
  const canvas = useRef(null);
  const city = useRef(null);
  const labels = useRef({});
  const panel = useRef(null);
  const [place, setPlace] = useState(null);
  const [room, setRoom] = useState(null); // null is the overview
  const [tourStop, setTourStop] = useState(null);
  const [night, setNight] = useState(false);
  const [failed, setFailed] = useState(false);
  const selected = useMemo(() => PLACES.find((item) => item.id === place), [place]);
  const rooms = selected ? roomsFor(selected, navigate) : [];
  const current = selected?.id === "contact" ? rooms[0] : rooms.find((item) => item.key === room);

  // The scene is created once, so it reads the latest values through these.
  const placeRef = useRef(null);
  placeRef.current = place;
  const open = (id) => { setTourStop(null); setRoom(null); setPlace(id); };
  const openRef = useRef(open);
  openRef.current = open;
  function goToStop(index) {
    setTourStop(index);
    setRoom(TOUR[index].floor);
    setPlace(TOUR[index].place);
  }

  useEffect(() => {
    // Labels are ordinary HTML, moved over the drawing on every frame. Where two would
    // overlap, the one earlier in the list stays and the other fades out.
    const sizes = new Map();
    function layout(points) {
      const kept = [];
      points.forEach(([key, point]) => {
        const element = labels.current[key];
        if (!element) return;
        if (!sizes.has(key) || !sizes.get(key).w) sizes.set(key, { w: element.offsetWidth, h: element.offsetHeight });
        const { w, h } = sizes.get(key);
        const box = [point.x - w / 2 - 2, point.y - h - 1, point.x + w / 2 + 2, point.y + 1];
        const clear = point.visible && kept.every((other) => box[0] > other[2] || box[2] < other[0] || box[1] > other[3] || box[3] < other[1]);
        if (clear) kept.push(box);
        element.style.transform = `translate(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px) translate(-50%, -100%)`;
        element.classList.toggle("is-covered", !clear);
      });
    }
    const byChange = [...LINES].sort((a, b) => Math.abs(points(b)) - Math.abs(points(a)));
    try {
      city.current = createCity(canvas.current, {
        lines: LINES, skillColors: TOWER_FLOOR_COLORS.slice(0, skillGroups.length), roleCount: roles.length,
        onPick: (id) => openRef.current(id),
        onFrame({ places, bars, host }) {
          const near = placeRef.current;
          layout(near
            ? near === "meridian" ? byChange.map((line) => [`bar-${line.name}`, bars[line.name]]) : []
            : [["bar-Tours", bars.Tours], ...Object.entries(places), ["host", host]]);
        },
      });
    } catch (error) {
      console.warn("The 3D city could not start.", error);
      setFailed(true);
    }
    return () => { city.current?.dispose(); city.current = null; };
  }, []);

  useEffect(() => { city.current?.flyTo(place); if (place) panel.current?.focus({ preventScroll: true }); }, [place]);
  useEffect(() => { if (panel.current) panel.current.scrollTop = 0; }, [room]);
  useEffect(() => { city.current?.setNight(night); }, [night]);
  useEffect(() => {
    const close = (event) => { if (event.key === "Escape") openRef.current(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  useEffect(() => { if (import.meta.env.DEV || window.location.search.includes("stats")) window.cityStats = () => city.current?.stats(); }, []);


  if (failed) return <DataCity navigate={navigate} />;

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
          <button type="button" className="city-nav-button" onClick={() => navigate("home")}>Main site</button>
          <button type="button" className="city-theme-button" onClick={() => setNight((value) => !value)} aria-label={`Switch to ${night ? "day" : "night"}`}><span aria-hidden="true">{night ? "☼" : "☾"}</span> {night ? "Day" : "Night"}</button>
        </nav>
      </header>

      <div className="city3d-labels">
        <span ref={(element) => { labels.current.host = element; }} className="city3d-host" aria-hidden="true">Hi, I'm Sunday</span>
        {PLACES.map((item) => <button type="button" key={item.id} ref={(element) => { labels.current[item.id] = element; }} className={`city3d-label${place === item.id ? " is-current" : ""}`} tabIndex={place ? -1 : 0} onClick={() => open(item.id)}>{item.label}</button>)}
        {LINES.map((line) => (
          <span key={line.name} ref={(element) => { labels.current[`bar-${line.name}`] = element; }} className={`city3d-bar${line.name === "Tours" ? " is-alert" : ""}${place === "meridian" ? " is-shown" : ""}`} aria-hidden="true"><strong>{line.name}</strong>{change(line)}</span>
        ))}
      </div>

      {!place && (
        <div className="city3d-hint">
          <p><strong>Something is wrong with the red tower.</strong> Sales are up {Math.round(liveCase.sales.growth * 100)}%, but margin is up only {Math.round(liveCase.margin.growth * 100)}%.</p>
          <div>
            <button type="button" onClick={() => open("meridian")}>Find out why <span aria-hidden="true">→</span></button>
            <button type="button" className="is-quiet" onClick={() => goToStop(0)}><span aria-hidden="true">▶</span> 60-second tour</button>
          </div>
          <small>Drag to turn the city. Scroll or pinch to zoom. <button type="button" onClick={() => navigate("city-simple")}>Use the simple version</button></small>
        </div>
      )}

      {selected && (
        <aside key={selected.id} ref={panel} tabIndex={-1} className={`city3d-panel${current?.tall ? " is-case" : ""}`} aria-label={selected.label}>
          {tourStop !== null && (
            <div className="city-tour" role="group" aria-label="60-second tour">
              <span role="status"><small>Stop {tourStop + 1} of {TOUR.length}</small><strong>{TOUR[tourStop].title}</strong></span>
              {tourStop > 0 && <button type="button" onClick={() => goToStop(tourStop - 1)}>Back</button>}
              {tourStop < TOUR.length - 1
                ? <button type="button" className="is-main" onClick={() => goToStop(tourStop + 1)}>Next stop <span aria-hidden="true">→</span></button>
                : <a className="is-main" href={RESUME} download>Download résumé <span aria-hidden="true">↓</span></a>}
            </div>
          )}
          <div className="city3d-panel-top"><p>{selected.kicker}</p><button type="button" onClick={() => open(null)}>{tourStop === null ? "← Back to the city" : "End tour"}</button></div>
          <h2>{selected.label}</h2>
          {rooms.length > 1 && (
            <div className="city3d-rooms" role="group" aria-label={`Inside ${selected.label}`}>
              {[{ key: null, name: "Overview" }, ...rooms].map((item) => <button type="button" key={item.key ?? "overview"} aria-pressed={item.key === (current?.key ?? null)} onClick={() => setRoom(item.key)}>{item.name}</button>)}
            </div>
          )}
          {current ? (
            <div key={current.key} className="city3d-room" style={{ "--floor-color": current.color || "#9A432F" }}>
              {current.key === "case" ? <LiveCase openCase={() => navigate(selected.page)} /> : (
                <>
                  <h3>{current.title}</h3>
                  {current.render({ floors: rooms, goTo: (index) => setRoom(rooms[index].key), current: rooms.indexOf(current) })}
                </>
              )}
            </div>
          ) : selected.id === "meridian" ? (
            <>
              <p className="city3d-lead">Each tower is one business line of Meridian, a made-up travel company.</p>
              <dl className="city3d-key">
                <div><dt>Height</dt><dd>Sales, January to June 2026. One floor is $250K.</dd></div>
                <div><dt><i className="is-down" /><i className="is-same" /><i className="is-up" /><span className="sr-only">Colour</span></dt><dd>Red means the margin rate fell since 2025. Green means it rose. Sand means it hardly moved.</dd></div>
              </dl>
              <p className="city3d-ask">Tours sells the most, but its margin rate fell the most too. Why?</p>
              <button type="button" className="tower-cta" onClick={() => setRoom("case")}>Solve the case <span aria-hidden="true">→</span></button>
            </>
          ) : (
            <>
              <p className="city3d-lead">{selected.title}</p>
              <p>{selected.text}</p>
              {selected.list && <ul className="city3d-list">{selected.list.map((item, index) => <li key={item}><i style={selected.id === "skills" ? { background: TOWER_FLOOR_COLORS[index] } : undefined} />{item}</li>)}</ul>}
              {selected.id === "career"
                ? <a className="tower-cta" href={RESUME} download>Download résumé <span aria-hidden="true">↓</span></a>
                : <button type="button" className="tower-cta" onClick={() => navigate(selected.page, selected.section)}>{selected.button} <span aria-hidden="true">↗</span></button>}
            </>
          )}
          {selected.project && current?.key !== "dashboard" && <p className="city3d-note">{project(selected.project).disclaimer}</p>}
        </aside>
      )}
    </div>
  );
}
