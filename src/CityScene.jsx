import React from "react";

const PLAZA = [596, 451];
const DESTINATIONS = { meridian: [316, 329], analytics: [876, 315], west: [270, 602], east: [914, 609], north: [606, 241], south: [600, 640] };
const LAMPS = [[426, 367], [728, 375], [443, 526], [751, 526], [540, 570], [662, 570]];
const WARM = "#FFD98F";

// Ledge colours of the Skills Tower floors, bottom to top; the tower's interior reuses them.
export const TOWER_FLOOR_COLORS = ["#D78972", "#73A78E", "#B59ACB", "#F0C46E", "#6FB7C8"];

const WALKERS = [
  { dest: "meridian", t: [0.18, 0.78], side: 9, duration: 16, delay: 3, color: "#C87961" },
  { dest: "meridian", t: [0.8, 0.3], side: -9, duration: 19, delay: 9, color: "#7B8D71", hair: "#2F2A2A" },
  { dest: "analytics", t: [0.25, 0.78], side: 9, duration: 17, delay: 6, color: "#527F8D" },
  { dest: "analytics", t: [0.78, 0.2], side: -9, duration: 21, delay: 1, color: "#B78470", hair: "#6B4A36" },
  { dest: "west", t: [0.2, 0.72], side: -8, duration: 15, delay: 4, color: "#9B7FA6" },
  { dest: "west", t: [0.7, 0.28], side: 8, duration: 20, delay: 12, color: "#D2A15C", hair: "#2F2A2A" },
  { dest: "east", t: [0.2, 0.72], side: 8, duration: 18, delay: 7, color: "#5F9A8B" },
  { dest: "east", t: [0.72, 0.25], side: -8, duration: 14, delay: 2, color: "#C97E8F", hair: "#6B4A36" },
  { dest: "north", t: [0.25, 0.8], side: 8, duration: 17, delay: 5, color: "#6F86B5" },
  { dest: "north", t: [0.75, 0.3], side: -8, duration: 15, delay: 10, color: "#D2A15C", hair: "#6B4A36" },
  { dest: "south", t: [0.25, 0.78], side: -8, duration: 13, delay: 8, color: "#8D9BC0", hair: "#2F2A2A" },
];

// Packets carry data out from the plaza; letters arrive from the Contact Gate.
const PACKETS = [
  { dest: "meridian", duration: 5.5, delay: 0 }, { dest: "analytics", duration: 6, delay: 1.5 },
  { dest: "west", duration: 5, delay: 3 }, { dest: "east", duration: 6.5, delay: 4.5 }, { dest: "north", duration: 5.5, delay: 2.2 },
  { dest: "south", duration: 4.8, delay: 1, letter: true },
];

const CLOUDS = [
  { x: 180, y: 70, scale: 1, duration: 150, delay: 40 }, { x: 640, y: 46, scale: 0.75, duration: 190, delay: 120 },
  { x: 930, y: 128, scale: 0.9, duration: 170, delay: 15 },
];

// Tops of the raised skyline blocks as [left, right, top].
const TOWERS = [[35, 70, 188], [70, 105, 154], [137, 175, 177], [207, 238, 144], [275, 316, 177], [360, 385, 148], [416, 467, 191], [507, 537, 154], [567, 611, 187], [654, 684, 138], [714, 759, 182], [801, 832, 157], [875, 909, 175], [943, 982, 149], [1015, 1065, 191]];

// Foreground buildings as [left, top, right] bands. Night lights are drawn above every
// building, so skyline windows and stars behind these shapes must be left out.
const SILHOUETTES = [
  [140, 184, 390], [339, 166, 361],
  [782, 120, 966], [771, 161, 978], [754, 185, 994],
  [577, 56, 635], [566, 108, 646],
];
const behindBuilding = (x, y, size = 4) => SILHOUETTES.some(([left, top, right]) => x + size >= left && x - size <= right && y + size >= top);

const SKYLINE_WINDOWS = TOWERS.flatMap(([left, right, top]) => {
  const windows = [];
  for (let x = left + 6, column = 0; x < right - 6; x += 9, column += 1) {
    for (let y = top + 9, row = 0; y < 226; y += 12, row += 1) {
      if ((column * 7 + row * 13 + left) % 5 < 2 && !behindBuilding(x + 2, y + 2.5)) windows.push([x, y]);
    }
  }
  return windows;
});

const STARS = Array.from({ length: 34 }, (_, index) => {
  const seed = (index * 9301 + 49297) % 233280;
  const other = (seed * 9301 + 49297) % 233280;
  return { x: 20 + (seed / 233280) * 1160, y: 12 + (other / 233280) * 108, r: 0.9 + (index % 3) * 0.45, delay: (index % 7) * 0.6 };
}).filter((star) => Math.hypot(star.x - 1020, star.y - 100) > 70 && !behindBuilding(star.x, star.y, 6));

const TOWER_FLOOR_TOPS = [212, 188, 164, 140, 116];
const TOWER_WINDOWS = TOWER_FLOOR_TOPS.flatMap((top) => [578, 588, 617, 627].map((x) => [x, top + 6]));
const CAREER_FLOOR_TOPS = [515, 490, 465, 440];
const CAREER_WINDOWS = CAREER_FLOOR_TOPS.flatMap((top) => [252, 282, 354, 384].map((x) => [x, top + 6]));

const STRING_LIGHTS = [
  { from: [426, 333], control: [577, 400], to: [728, 341] },
  { from: [443, 492], control: [597, 545], to: [751, 492] },
].map(({ from, control, to }) => ({
  path: `M${from[0]} ${from[1]}Q${control[0]} ${control[1]} ${to[0]} ${to[1]}`,
  bulbs: Array.from({ length: 9 }, (_, index) => {
    const t = (index + 1) / 10;
    return [
      Math.round(((1 - t) ** 2 * from[0] + 2 * (1 - t) * t * control[0] + t ** 2 * to[0]) * 10) / 10,
      Math.round(((1 - t) ** 2 * from[1] + 2 * (1 - t) * t * control[1] + t ** 2 * to[1]) * 10) / 10,
    ];
  }),
}));

const FIREFLIES = [[96, 410], [150, 520], [468, 262], [690, 290], [1090, 330], [1060, 600], [84, 590], [480, 640], [720, 610], [350, 650]];

// Points along a plaza path, offset sideways so walkers do not overlap the centre line.
function along(dest, t, side = 0) {
  const [dx, dy] = [DESTINATIONS[dest][0] - PLAZA[0], DESTINATIONS[dest][1] - PLAZA[1]];
  const length = Math.hypot(dx, dy);
  return [Math.round((PLAZA[0] + dx * t - (dy / length) * side) * 10) / 10, Math.round((PLAZA[1] + dy * t + (dx / length) * side) * 10) / 10];
}

function moveStyle(from, to, duration, delay) {
  return { "--x0": `${from[0]}px`, "--y0": `${from[1]}px`, "--x1": `${to[0]}px`, "--y1": `${to[1]}px`, animationDuration: `${duration}s`, animationDelay: `${-delay}s` };
}

function Tree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="27" rx="26" ry="7" fill="#495B54" opacity=".18" />
      <path d="M0 25V-5" stroke="#70544A" strokeWidth="5" strokeLinecap="round" />
      <g className="city-sway" style={{ animationDelay: `${-((x * 7 + y) % 50) / 10}s` }}>
        <circle cx="-11" cy="-13" r="15" fill="#598F7C" />
        <circle cx="7" cy="-18" r="19" fill="#75AB92" />
        <circle cx="15" cy="-5" r="14" fill="#4F8979" />
        <circle cx="1" cy="-11" r="15" fill="#86B79D" />
      </g>
    </g>
  );
}

function StreetLamp({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="3" rx="9" ry="3" fill="#52615A" opacity=".2" />
      <path d="M0 0v-29m-4 0h8" stroke="#56677A" strokeWidth="3" strokeLinecap="round" />
      <circle cy="-34" r="6" fill="#FFF2C8" stroke="#B38C63" strokeWidth="2" />
    </g>
  );
}

function Person({ x, y, color, skin = "#D3A787", hair = "#4A3B35" }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="city-idle">
        <ellipse cx="0" cy="12" rx="8" ry="3" fill="#62766E" opacity=".22" />
        <path d="M-3 5v6m6-6v6" stroke="#526575" strokeWidth="2" strokeLinecap="round" />
        <rect x="-5" y="-7" width="10" height="14" rx="5" fill={color} />
        <circle cy="-11" r="4" fill={skin} />
        <path d="M-4 -12a4 4 0 0 1 8 0q-4-3-8 0z" fill={hair} />
      </g>
    </g>
  );
}

function Walker({ dest, t, side, duration, delay, color, hair = "#4A3B35" }) {
  return (
    <g className="city-walker" style={moveStyle(along(dest, t[0], side), along(dest, t[1], side), duration, delay)}>
      <ellipse cx="0" cy="13" rx="8" ry="3" fill="#62766E" opacity=".25" />
      <g className="city-bob">
        <path className="city-leg city-leg-a" d="M-2.5 5v8" stroke="#44586A" strokeWidth="2.4" strokeLinecap="round" />
        <path className="city-leg city-leg-b" d="M2.5 5v8" stroke="#526575" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="-5" y="-7" width="10" height="14" rx="5" fill={color} />
        <circle cy="-11" r="4" fill="#D3A787" />
        <path d="M-4 -12a4 4 0 0 1 8 0q-4-3-8 0z" fill={hair} />
      </g>
    </g>
  );
}

function Packet({ dest, duration, delay, letter = false }) {
  const [from, to] = letter ? [DESTINATIONS[dest], PLAZA] : [PLAZA, DESTINATIONS[dest]];
  return (
    <g className="city-packet" style={moveStyle(from, to, duration, delay)}>
      {letter ? (
        <>
          <circle r="9" fill="#FFD3C2" opacity=".4" />
          <rect x="-5.5" y="-4" width="11" height="8" rx="1.2" fill="#FFFFFF" stroke="#A95842" strokeWidth="1.2" />
          <path d="M-5 -3.4l5 3.6 5-3.6" fill="none" stroke="#A95842" strokeWidth="1.1" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle r="8" fill="#6FD6C4" opacity=".28" />
          <circle r="3.6" fill="#2E9F8F" />
        </>
      )}
    </g>
  );
}

// An elevator car that rides between floors. --step is one floor's height, --top the highest floor.
function ElevatorCar({ x, y, width, height, step, top, fill, stroke }) {
  return (
    <rect className="city-elevator-car" x={x} y={y} width={width} height={height} rx="1.5" fill={fill} stroke={stroke} strokeWidth={stroke ? 1 : 0} style={{ "--step": `${step}px`, "--top": top }} />
  );
}

export function SkillsTowerArt() {
  return (
    <g>
      <ellipse cx="606" cy="272" rx="68" ry="12" fill="#465B55" opacity=".2" />
      <path d="M560 262h92v10h-92z" fill="#E5D2C0" />
      <path d="M572 116h68v148h-68z" fill="#F8EBDB" stroke="#C9B6A9" strokeWidth="2.5" />
      <path d="M631 118h8v145h-8z" fill="#EEDDCD" />
      <g fill="#8DBDB8">
        {TOWER_WINDOWS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="7" height="12" rx="1.5" />)}
      </g>
      {TOWER_FLOOR_TOPS.map((top, index) => <path key={top} d={`M568 ${top + 24}h76`} stroke={TOWER_FLOOR_COLORS[index]} strokeWidth="3" strokeLinecap="round" />)}
      <path d="M600 118h12v118h-12z" fill="#2C5968" />
      <path d="M606 119v116" stroke="#6E9AA0" strokeWidth="1" />
      <ElevatorCar x={601.5} y={219} width={9} height={14} step={24} top={4} fill="#F6E4B8" stroke="#B88A55" />
      <path d="M576 246h14v11h-14zM622 246h14v11h-14z" fill="#8DBDB8" stroke="#E4D2C4" strokeWidth="1.5" />
      <path d="M596 264v-12a10 10 0 0 1 20 0v12z" fill="#32596A" />
      <path d="M606 246v18" stroke="#B7D5CC" strokeWidth="1.5" />
      <path d="M588 237h36l3 5h-42z" fill="#386F70" />
      <path d="M566 116l8-8h64l8 8z" fill="#386F70" />
      <path d="M582 96h48v12h-48z" fill="#F5D7BD" />
      <path d="M588 100h8v5h-8zM602 100h8v5h-8zM616 100h8v5h-8z" fill="#73A78E" />
      <path d="M577 96l29-18 29 18z" fill="#76A99B" />
      <path d="M606 79V62" stroke="#6E5A52" strokeWidth="2.4" strokeLinecap="round" />
      <circle className="city-tower-beacon" cx="606" cy="59" r="3.6" fill="#E5AD68" />
    </g>
  );
}

export function SkillsTowerLights({ glow = "district-glow" }) {
  return (
    <g>
      <g fill={WARM} opacity=".92">
        {TOWER_WINDOWS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="7" height="12" rx="1.5" />)}
        <path d="M576 246h14v11h-14zM622 246h14v11h-14z" />
      </g>
      <path d="M600 118h12v118h-12z" fill="#9BF3E3" opacity=".3" />
      <ElevatorCar x={601.5} y={219} width={9} height={14} step={24} top={4} fill="#FFF6D6" />
      <path d="M596 264v-12a10 10 0 0 1 20 0v12z" fill={WARM} opacity=".6" />
      <ellipse cx="606" cy="262" rx="40" ry="12" fill={`url(#${glow})`} opacity=".7" />
      <circle cx="606" cy="59" r="18" fill={`url(#${glow})`} />
      <circle className="city-tower-beacon" cx="606" cy="59" r="3.6" fill="#FFF6D6" />
    </g>
  );
}

function ClockHands() {
  return (
    <g stroke="#5B4A44" strokeWidth="1.3" strokeLinecap="round">
      <path className="city-clock-hand" d="M327 422v-4.6" />
      <path d="M327 422h3" />
    </g>
  );
}

export function CareerCenterArt() {
  return (
    <g>
      <ellipse cx="327" cy="612" rx="137" ry="35" fill="#5C7366" opacity=".2" />
      <path d="M220 570h214v39H220z" fill="#CEB9AA" />
      <path d="M238 440h178v133H238z" fill="#F8EBDB" stroke="#D4BAAA" strokeWidth="3" />
      <path d="M406 442h8v129h-8z" fill="#EFDFD0" />
      <path d="M239 465h176M239 490h176M239 515h176M239 540h176" stroke="#E5D2C0" strokeWidth="3" />
      <g fill="#A9CFCA" stroke="#E8D6C7" strokeWidth="2">
        {CAREER_WINDOWS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="18" height="13" rx="2" />)}
      </g>
      <path d="M318 444h18v94h-18z" fill="#4F7F86" />
      <ElevatorCar x={320} y={522} width={14} height={13} step={25} top={3} fill="#F6E4B8" stroke="#B88A55" />
      <path d="M250 547h46v18h-46zM358 547h46v18h-46z" fill="#A9CFCA" stroke="#E8D6C7" strokeWidth="3" />
      <path d="M313 573v-18a14 14 0 0 1 28 0v18z" fill="#475F6E" />
      <path d="M221 573h212v10H221z" fill="#EBD9C8" />
      <path d="M232 434h190v6H232z" fill="#D4976B" />
      <path d="M236 430h182v4H236z" fill="#E8AE79" />
      <path d="M285 430l42-22 42 22z" fill="#E8AE79" stroke="#D4976B" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="327" cy="422" r="6.5" fill="#FFF6E8" stroke="#A96F5B" strokeWidth="1.5" />
      <ClockHands />
      <rect x="390" y="412" width="11" height="18" fill="#C58A74" /><rect x="387" y="408" width="17" height="6" rx="2" fill="#A96F5B" />
      <g fill="#FFFFFF"><circle className="city-smoke" cx="395" cy="402" r="5" /><circle className="city-smoke city-smoke-b" cx="395" cy="402" r="5" /></g>
    </g>
  );
}

export function CareerCenterLights({ glow = "district-glow" }) {
  return (
    <g>
      <g fill={WARM} opacity=".92">
        {CAREER_WINDOWS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="18" height="13" rx="2" />)}
        <path d="M250 547h46v18h-46zM358 547h46v18h-46z" />
      </g>
      <path d="M318 444h18v94h-18z" fill="#9BF3E3" opacity=".28" />
      <ElevatorCar x={320} y={522} width={14} height={13} step={25} top={3} fill="#FFF6D6" />
      <path d="M313 573v-18a14 14 0 0 1 28 0v18z" fill={WARM} opacity=".6" />
      <ellipse cx="327" cy="570" rx="62" ry="15" fill={`url(#${glow})`} opacity=".5" />
      <circle cx="327" cy="422" r="17" fill={`url(#${glow})`} />
      <circle cx="327" cy="422" r="6.5" fill="#FFF6D6" />
      <ClockHands />
    </g>
  );
}

function GateSign() {
  return (
    <g>
      <rect x="591" y="573.5" width="18" height="11" rx="1.5" fill="#FFFFFF" stroke="#A95842" strokeWidth="1.6" />
      <path d="M591.5 574.5l8.5 6 8.5-6" fill="none" stroke="#A95842" strokeWidth="1.6" strokeLinejoin="round" />
    </g>
  );
}

export function ContactGateArt() {
  return (
    <g>
      <ellipse cx="600" cy="646" rx="72" ry="10" fill="#465B55" opacity=".18" />
      <g stroke="#B8A595" strokeWidth="2" strokeLinecap="round">
        <path d="M516 628h44M516 638h44M640 628h44M640 638h44" />
        <path d="M521 622v20m8-20v20m8-20v20m8-20v20m8-20v20M647 622v20m8-20v20m8-20v20m8-20v20m8-20v20" />
      </g>
      <path d="M505.5 628v15" stroke="#6E5A52" strokeWidth="3" />
      <rect x="498" y="605" width="15" height="24" rx="6" fill="#C4553F" />
      <path d="M501 613h9" stroke="#7E2F22" strokeWidth="2" strokeLinecap="round" />
      <path d="M561 571h13v73h-13zM626 571h13v73h-13z" fill="#E5D2C0" stroke="#C9B6A9" strokeWidth="2" />
      <path d="M558 565h19v7h-19zM623 565h19v7h-19z" fill="#386F70" />
      <path d="M552 557q48-24 96 0z" fill="#76A99B" />
      <path d="M552 556h96v9h-96z" fill="#386F70" />
      <path d="M590 565v4m20-4v4M555 565v5m90-5v5" stroke="#6E5A52" strokeWidth="1.5" />
      <rect x="584" y="569" width="32" height="20" rx="3" fill="#F8E9D7" stroke="#C9B6A9" strokeWidth="1.5" />
      <GateSign />
      <rect x="552" y="570" width="6" height="8" rx="2" fill="#FFF2C8" stroke="#B38C63" strokeWidth="1.2" />
      <rect x="642" y="570" width="6" height="8" rx="2" fill="#FFF2C8" stroke="#B38C63" strokeWidth="1.2" />
    </g>
  );
}

export function ContactGateLights({ glow = "district-glow" }) {
  return (
    <g>
      <circle cx="555" cy="574" r="17" fill={`url(#${glow})`} /><circle cx="645" cy="574" r="17" fill={`url(#${glow})`} />
      <rect x="552" y="570" width="6" height="8" rx="2" fill="#FFF6D6" /><rect x="642" y="570" width="6" height="8" rx="2" fill="#FFF6D6" />
      <ellipse cx="600" cy="579" rx="34" ry="16" fill={`url(#${glow})`} opacity=".75" />
      <rect x="584" y="569" width="32" height="20" rx="3" fill="#FFE9B8" />
      <GateSign />
      <rect x="498" y="605" width="15" height="24" rx="6" fill="#E07A62" opacity=".35" />
    </g>
  );
}

// Small views of the non-project places, framed like the map, for the destination card.
const POSTCARDS = {
  skills: { box: [430, 46, 352, 220], ground: 266, Art: SkillsTowerArt, Lights: SkillsTowerLights, trees: [[520, 268, 0.72], [694, 270, 0.8]] },
  career: { box: [135, 384, 384, 240], ground: 596, Art: CareerCenterArt, Lights: CareerCenterLights, trees: [[180, 596, 0.85], [474, 600, 0.8]] },
  contact: { box: [470, 520, 260, 162], ground: 632, Art: ContactGateArt, Lights: ContactGateLights, trees: [[474, 630, 0.6], [726, 630, 0.65]] },
};

export function PlacePostcard({ place, night = false, id = "postcard" }) {
  const card = POSTCARDS[place];
  if (!card) return null;
  const [x, y, width, height] = card.box;
  const { Art, Lights } = card;
  return (
    <svg className={`city-art city-postcard${night ? " is-night" : ""}`} viewBox={card.box.join(" ")} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F4E4DC" /><stop offset="1" stopColor="#D8E9E1" />
        </linearGradient>
        <linearGradient id={`${id}-night-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3C4A8C" /><stop offset=".6" stopColor="#6A6AA6" /><stop offset="1" stopColor="#B08AA8" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop stopColor="#FFE7A6" stopOpacity=".95" /><stop offset=".45" stopColor="#FFD98F" stopOpacity=".35" /><stop offset="1" stopColor="#FFD98F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={x} y={y} width={width} height={height} fill={`url(#${id}-sky)`} />
      <rect className="night-only" x={x} y={y} width={width} height={height} fill={`url(#${id}-night-sky)`} />
      <rect x={x} y={card.ground} width={width} height={y + height - card.ground} fill="#D7E2D2" />
      {card.trees.map(([treeX, treeY, scale]) => <Tree key={treeX} x={treeX} y={treeY} scale={scale} />)}
      <Art />
      <rect className="city-tint" x={x} y={y} width={width} height={height} fill="#26356E" />
      <g className="night-only"><Lights glow={`${id}-glow`} /></g>
    </svg>
  );
}

function Cloud({ x, y, scale, duration, delay }) {
  return (
    <g className="city-cloud" style={{ "--cx": `${x}px`, animationDuration: `${duration}s`, animationDelay: `${-delay}s` }}>
      <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#FFF8F0" opacity=".82">
        <ellipse cx="0" cy="0" rx="46" ry="13" />
        <circle cx="-14" cy="-10" r="16" />
        <circle cx="12" cy="-14" r="20" />
        <circle cx="30" cy="-4" r="12" />
      </g>
    </g>
  );
}

function Bird({ x, y, duration, delay }) {
  return (
    <g className="city-bird" style={{ "--cx": `${x}px`, animationDuration: `${duration}s`, animationDelay: `${-delay}s` }}>
      <g transform={`translate(${x} ${y})`}>
        <path className="city-flap" d="M-7 0q3.5-5 7 0q3.5-5 7 0" fill="none" stroke="#5F7370" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Bush({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="8" rx="22" ry="5" fill="#495B54" opacity=".16" />
      <circle cx="-10" cy="0" r="9" fill="#5E9783" /><circle cx="3" cy="-4" r="11" fill="#79AE96" /><circle cx="14" cy="2" r="8" fill="#4F8979" />
    </g>
  );
}

function Flowers({ x, y, palette }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[[-10, 0], [-3, -5], [5, 1], [12, -4], [0, 4], [-8, 6]].map(([dx, dy], index) => (
        <g key={index} className="city-sway-small" style={{ animationDelay: `${-index * 0.6}s` }}>
          <path d={`M${dx} ${dy}v7`} stroke="#5E9783" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx={dx} cy={dy} r="3.2" fill={palette[index % palette.length]} />
          <circle cx={dx} cy={dy} r="1.1" fill="#FFF2C8" />
        </g>
      ))}
    </g>
  );
}

function Boat({ x, y, color, delay }) {
  return (
    <g className="city-boat" style={{ animationDelay: `${-delay}s` }}>
      <g transform={`translate(${x} ${y})`}>
        <path d="M-16 0h32l-6 8h-20z" fill="#C9805F" />
        <path d="M0 0v-22l12 18z" fill={color} />
        <path d="M-1 0v-24" stroke="#6E5A52" strokeWidth="2" />
      </g>
    </g>
  );
}

const CityScene = React.memo(function CityScene({ night = false }) {
  return (
    <svg className={`city-art${night ? " is-night" : ""}`} viewBox="0 0 1200 760" aria-hidden="true">
      <defs>
        <linearGradient id="district-night-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3C4A8C" /><stop offset=".6" stopColor="#6A6AA6" /><stop offset="1" stopColor="#B08AA8" />
        </linearGradient>
        <radialGradient id="district-glow">
          <stop stopColor="#FFE7A6" stopOpacity=".95" /><stop offset=".45" stopColor="#FFD98F" stopOpacity=".35" /><stop offset="1" stopColor="#FFD98F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="district-plaza-glow">
          <stop stopColor="#9BF3E3" stopOpacity=".7" /><stop offset="1" stopColor="#9BF3E3" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="district-moon-glow">
          <stop stopColor="#FFF4D2" stopOpacity=".5" /><stop offset="1" stopColor="#FFF4D2" stopOpacity="0" />
        </radialGradient>
        <pattern id="district-windows-lit" width="25" height="27" patternUnits="userSpaceOnUse">
          <rect x="5" y="5" width="13" height="15" rx="2" fill="#FFD98F" opacity=".95" />
        </pattern>
        <linearGradient id="district-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F4E4DC" /><stop offset="1" stopColor="#D8E9E1" />
        </linearGradient>
        <linearGradient id="district-glass" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#648D9A" /><stop offset="1" stopColor="#315C70" />
        </linearGradient>
        <linearGradient id="district-canal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ABD4C7" /><stop offset="1" stopColor="#78B8B3" />
        </linearGradient>
        <pattern id="district-windows" width="25" height="27" patternUnits="userSpaceOnUse">
          <rect x="5" y="5" width="13" height="15" rx="2" fill="#D3E5DF" opacity=".9" />
        </pattern>
        <pattern id="district-streets" width="25" height="25" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#6C8F7D" opacity=".19" />
        </pattern>
        <filter id="district-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect width="1200" height="760" fill="url(#district-sky)" />
      <rect className="night-only" width="1200" height="760" fill="url(#district-night-sky)" />
      <circle className="day-only city-sun" cx="1020" cy="100" r="54" fill="#FFDCAA" opacity=".6" />
      {CLOUDS.map((cloud) => <Cloud key={cloud.x} {...cloud} />)}
      <g className="day-only">
        <Bird x={300} y={96} duration={46} delay={8} /><Bird x={330} y={112} duration={46} delay={7} /><Bird x={820} y={64} duration={62} delay={30} />
      </g>
      <path d="M0 246q100-60 197-12 75-87 170-28 78-74 170 0 95-84 190-15 80-74 178 1 124-50 295 30v135H0Z" fill="#C5D8CF" />
      <g fill="#AFC9C0" opacity=".75">
        <path d="M35 236v-48h35v-34h35v82h32v-59h38v59h32v-92h31v92h37v-59h41v59h44v-88h25v88h31v-45h51v45h40v-82h30v82h30v-49h44v49h43v-98h30v98h30v-54h45v54h42v-79h31v79h43v-61h34v61h34v-87h39v87h33v-45h50v45h50v82H35Z" />
      </g>
      <path d="M0 299Q166 238 326 277q131-61 289-21 153-46 294 11 155-27 291 27v466H0Z" fill="#D7E2D2" />
      <path d="M0 299Q166 238 326 277q131-61 289-21 153-46 294 11 155-27 291 27v466H0Z" fill="url(#district-streets)" />
      <path d="M0 678q116-72 226-28t183 110H0ZM929 760q94-100 271-69v69Z" fill="url(#district-canal)" />
      <path d="M-20 720q144-110 287-25M944 726q111-54 284-22" fill="none" stroke="#E4F0E7" strokeWidth="7" opacity=".8" />
      <path d="M0 642q118-63 249-10m743 33q95-40 208-30" fill="none" stroke="#F6F1DF" strokeWidth="4" />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M596 460L316 338M596 460L876 324M596 460L270 611M596 460L914 618M596 460L606 250M596 460L600 649" stroke="#BEA99A" strokeWidth="49" opacity=".3" />
        <path d="M596 451L316 329M596 451L876 315M596 451L270 602M596 451L914 609M596 451L606 241M596 451L600 640" stroke="#F8EBDA" strokeWidth="43" />
        <path d="M596 451L316 329M596 451L876 315M596 451L270 602M596 451L914 609M596 451L606 241M596 451L600 640" stroke="#D8C6B9" strokeWidth="2" strokeDasharray="3 12" />
        <path className="city-flow" d="M560 437L339 340M632 435l209-102M558 470L300 591M634 470l251 125M599 612l-2-110M602 401l3-116" stroke="#6CA89B" strokeWidth="2.5" strokeDasharray="1 9" opacity=".8" />
      </g>
      <ellipse cx="594" cy="463" rx="123" ry="54" fill="#A9BFAF" opacity=".5" />
      <ellipse cx="594" cy="451" rx="114" ry="49" fill="#F7EBDD" stroke="#DFCEC0" strokeWidth="3" />
      <ellipse cx="594" cy="451" rx="75" ry="32" fill="#C6DCD2" />
      <ellipse cx="594" cy="445" rx="58" ry="24" fill="#7DBCB0" />
      <ellipse cx="594" cy="442" rx="47" ry="18" fill="#BCE4D7" />
      <ellipse className="city-ripple" cx="594" cy="444" rx="44" ry="16" fill="none" stroke="#F2FFFB" strokeWidth="2" />
      <ellipse className="city-ripple city-ripple-b" cx="594" cy="444" rx="44" ry="16" fill="none" stroke="#F2FFFB" strokeWidth="2" />
      <g fill="#E6FFFA">
        <circle className="city-drop" cx="580" cy="408" r="2.2" /><circle className="city-drop city-drop-b" cx="594" cy="404" r="2.2" /><circle className="city-drop city-drop-c" cx="608" cy="408" r="2.2" />
      </g>
      <path d="M594 437v-56m-19 18 19-17 19 17m-36 13 17 10 17-10" fill="none" stroke="#297C75" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="594" cy="381" r="6" fill="#C66F59" />
      <ellipse className="city-beacon" cx="594" cy="400" rx="41" ry="17" fill="none" stroke="#4F9B8F" strokeWidth="2" strokeDasharray="5 6" />
      <path d="M559 398l7-12m56 23 7-12M575 383l7-5m25 38 7-5" stroke="#4F9B8F" strokeWidth="2" strokeLinecap="round" />
      <g fill="#D5B98B"><circle cx="510" cy="448" r="4" /><circle cx="680" cy="448" r="4" /><circle cx="594" cy="421" r="4" /><circle cx="594" cy="479" r="4" /></g>
      {PACKETS.map((packet) => <Packet key={packet.dest} {...packet} />)}

      <SkillsTowerArt />

      <ellipse cx="262" cy="379" rx="173" ry="43" fill="#465B55" opacity=".2" filter="url(#district-shadow)" />
      <g>
        <path d="M125 351h276v38H125z" fill="#B8AA9C" />
        <path d="M137 218h252v138H137z" fill="#FAEEE0" stroke="#C9B6A9" strokeWidth="3" />
        <path d="M119 218l31-34h226l30 34z" fill="#386F70" />
        <path d="M151 191h224l18 20H133z" fill="#76A99B" />
        <path d="M164 181h198v9H164z" fill="#F5D7BD" />
        <path d="M176 180q16-14 32 0m18 0q16-14 32 0m18 0q16-14 32 0m18 0q16-14 32 0" fill="#73A78E" />
        <path d="M137 225h252v17H137z" fill="#D5B3A1" />
        <path d="M152 254h73v60h-73zM301 254h73v60h-73z" fill="#8DBDB8" stroke="#E4D2C4" strokeWidth="5" />
        <path d="M176 256v55m25-55v55m125-55v55m24-55v55M154 283h69m80 0h69" stroke="#EDF1E5" strokeWidth="3" />
        <rect x="231" y="249" width="64" height="107" rx="30" fill="#32596A" />
        <path d="M263 252v104m-25-49h50" stroke="#B7D5CC" strokeWidth="3" />
        <path d="M144 331h78m82 0h78" stroke="#78AA99" strokeWidth="7" strokeLinecap="round" />
        <path d="M148 320q9-10 18 0m7 0q9-10 18 0m7 0q9-10 18 0m93 0q9-10 18 0m7 0q9-10 18 0m7 0q9-10 18 0" fill="#7FAF94" />
        <path d="M128 355h270v12H128zM147 369h233v9H147z" fill="#E5D2C0" />
        <rect x="220" y="207" width="86" height="24" rx="8" fill="#F8E9D7" />
        <path d="M240 219h46" stroke="#A95842" strokeWidth="3" strokeLinecap="round" />
        <circle cx="263" cy="169" r="7" fill="#E9B36F" />
        <rect x="342" y="170" width="16" height="26" fill="#C58A74" /><rect x="339" y="166" width="22" height="6" rx="2" fill="#A96F5B" />
        <path d="M168 184V150" stroke="#6E5A52" strokeWidth="2.4" strokeLinecap="round" />
        <path className="city-flag" d="M169 151h24l-6 7 6 7h-24z" fill="#D78972" />
      </g>

      <ellipse cx="874" cy="367" rx="169" ry="43" fill="#465B55" opacity=".2" filter="url(#district-shadow)" />
      <g>
        <path d="M739 340h272v38H739z" fill="#B7AAA0" />
        <path d="M754 185h240v158H754z" fill="#F8E7D7" stroke="#C8B2A7" strokeWidth="3" />
        <path d="M782 168v-45h184v45" fill="#C5DED7" stroke="#F7EBDD" strokeWidth="6" />
        <path d="M802 130v31m38-31v31m38-31v31m38-31v31m38-31v31" stroke="#F6EEE3" strokeWidth="4" />
        <path d="M739 185l32-24h207l33 24z" fill="#BD735F" />
        <path d="M757 179l19-13h197l20 13z" fill="#E0A080" />
        <path d="M769 205h211v107H769z" fill="url(#district-glass)" />
        <path d="M769 205h211v107H769z" fill="url(#district-windows)" />
        <path d="M804 205v107m35-107v107m36-107v107m35-107v107m35-107v107M769 258h211" stroke="#F4E3D8" strokeWidth="3" />
        <path d="M768 203h213" stroke="#E7D7C6" strokeWidth="7" />
        <path d="M789 317h46m80 0h46" stroke="#84B9A5" strokeWidth="6" strokeLinecap="round" />
        <path d="M844 343v-42h62v42z" fill="#2C5968" />
        <path d="M853 306v37m44-37v37" stroke="#D8EBDE" strokeWidth="2" />
        <path d="M747 343h256v12H747zM769 356h212v10H769z" fill="#E7D1C0" />
        <rect x="822" y="176" width="106" height="22" rx="5" fill="#264F5B" />
        <path d="M842 187h11m7 0h12m7 0h11m7 0h11" stroke="#E6DDBA" strokeWidth="3" strokeLinecap="round" />
        <path d="M875 119V91m-14 0h28" stroke="#678A87" strokeWidth="3" />
        <circle cx="875" cy="86" r="5" fill="#E5AD68" />
      </g>

      <CareerCenterArt />
      <ellipse cx="917" cy="612" rx="141" ry="35" fill="#5C7366" opacity=".2" />
      <g>
        <path d="M804 568h225v39H804z" fill="#C7B5A9" />
        <path d="M816 478h202v93H816z" fill="#F9EEE2" stroke="#D2BDAD" strokeWidth="3" />
        <path d="M804 478l113-46 113 46z" fill="#716D87" />
        <path d="M820 476l97-37 97 37z" fill="#908AA4" />
        <path d="M832 495h52v46h-52zM948 495h52v46h-52z" fill="#A9CFCB" stroke="#E9D7C8" strokeWidth="4" />
        <path d="M900 571v-39a17 17 0 0 1 34 0v39z" fill="#465A6B" />
        <path d="M805 571h224v10H805z" fill="#EBD9C8" />
        <circle cx="917" cy="461" r="12" fill="#FFFFFF" stroke="#D2BDAD" strokeWidth="2" /><path d="M917 454v14m-7-7h14" stroke="#C4553F" strokeWidth="5" />
        <rect x="844" y="438" width="12" height="26" fill="#C58A74" /><rect x="841" y="434" width="18" height="6" rx="2" fill="#A96F5B" />
        <g fill="#FFFFFF"><circle className="city-smoke" cx="850" cy="428" r="5" /><circle className="city-smoke city-smoke-b" cx="850" cy="428" r="5" /></g>
      </g>
      <ContactGateArt />

      <g>
        <Tree x={76} y={370} scale={1.05} /><Tree x={434} y={250} scale={.8} /><Tree x={499} y={296} scale={.66} />
        <Tree x={690} y={274} scale={.8} /><Tree x={1092} y={356} scale={1.1} />
        <Tree x={84} y={568} scale={1.05} /><Tree x={462} y={629} scale={.9} /><Tree x={719} y={599} scale={.8} />
        <Tree x={1102} y={587} scale={.95} /><Tree x={1028} y={690} scale={.7} />
        {LAMPS.map(([x, y]) => <StreetLamp key={`${x}-${y}`} x={x} y={y} />)}
      </g>
      <g>
        <Bush x={116} y={388} /><Bush x={410} y={391} scale={.9} /><Bush x={730} y={384} scale={.9} /><Bush x={1018} y={380} />
        <Bush x={212} y={606} scale={.9} /><Bush x={440} y={608} scale={.8} /><Bush x={796} y={606} scale={.85} /><Bush x={1040} y={606} scale={.9} />
        <Flowers x={176} y={398} palette={["#D78972", "#F0C46E", "#B59ACB"]} /><Flowers x={350} y={606} palette={["#F0C46E", "#D78972", "#FFF2C8"]} />
        <Flowers x={960} y={392} palette={["#B59ACB", "#F0C46E", "#D78972"]} /><Flowers x={1000} y={606} palette={["#D78972", "#FFF2C8", "#F0C46E"]} />
        <Flowers x={548} y={300} palette={["#F0C46E", "#D78972", "#B59ACB"]} /><Flowers x={660} y={304} palette={["#D78972", "#FFF2C8", "#B59ACB"]} />
      </g>
      <g fill="#F6E9D6" stroke="#A7BBA9" strokeWidth="2">
        <rect x="107" y="498" width="50" height="11" rx="5" /><rect x="1045" y="493" width="50" height="11" rx="5" />
      </g>
      <g fill="#D78972"><circle cx="95" cy="448" r="4" /><circle cx="108" cy="459" r="4" /><circle cx="1104" cy="478" r="4" /><circle cx="1115" cy="468" r="4" /></g>
      <Person x={486} y={632} color="#C87961" /><Person x={700} y={638} color="#527F8D" hair="#2F2A2A" /><Person x={132} y={490} color="#B78470" hair="#6B4A36" />
      {WALKERS.map((walker) => <Walker key={`${walker.dest}-${walker.delay}`} {...walker} />)}
      <Boat x={118} y={716} color="#F4E4DC" delay={0} /><Boat x={1082} y={734} color="#FBD6B8" delay={1.6} />
      {STRING_LIGHTS.map(({ path, bulbs }) => (
        <g key={path}>
          <path d={path} fill="none" stroke="#7D6A5C" strokeWidth="1.6" />
          {bulbs.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" fill="#F6E4B8" stroke="#B38C63" strokeWidth="1" />)}
        </g>
      ))}

      <rect className="city-tint" width="1200" height="760" fill="#26356E" />

      <g className="city-holo">
        <path d="M875 91V84" stroke="#7BE0CE" strokeWidth="1.5" strokeDasharray="2 3" />
        <g transform="translate(836 36)"><g className="city-float">
          <rect width="78" height="46" rx="6" fill="#0E2A3A" opacity=".78" stroke="#7BE0CE" strokeWidth="1.5" />
          <g fill="#7BE0CE">
            <rect className="city-holo-bar" x="10" y="24" width="9" height="14" rx="1.5" />
            <rect className="city-holo-bar city-holo-bar-b" x="25" y="17" width="9" height="21" rx="1.5" />
            <rect className="city-holo-bar city-holo-bar-c" x="40" y="21" width="9" height="17" rx="1.5" />
            <rect className="city-holo-bar city-holo-bar-d" x="55" y="10" width="9" height="28" rx="1.5" fill="#FFBEA4" />
          </g>
          <path d="M8 6h26" stroke="#FFBEA4" strokeWidth="2" strokeLinecap="round" />
        </g></g>
        <path d="M263 162V148" stroke="#7BE0CE" strokeWidth="1.5" strokeDasharray="2 3" />
        <g transform="translate(224 98)"><g className="city-float">
          <rect width="78" height="50" rx="6" fill="#0E2A3A" opacity=".78" stroke="#7BE0CE" strokeWidth="1.5" />
          <path d="M12 14l27 12m-27 12l27-12m0 0h27" stroke="#7BE0CE" strokeWidth="1.5" />
          <circle className="city-pulse" cx="12" cy="14" r="4.5" fill="#FFBEA4" /><circle className="city-pulse city-pulse-b" cx="12" cy="38" r="4.5" fill="#FFBEA4" />
          <circle className="city-pulse city-pulse-c" cx="39" cy="26" r="5" fill="#7BE0CE" /><circle className="city-pulse" cx="66" cy="26" r="5.5" fill="#FFF2C8" />
        </g></g>
      </g>

      <g className="night-only city-lights">
        <circle cx="1020" cy="100" r="95" fill="url(#district-moon-glow)" />
        <circle cx="1020" cy="100" r="31" fill="#FFF6D8" />
        <g fill="#E7D9B4" opacity=".7"><circle cx="1010" cy="92" r="6" /><circle cx="1032" cy="108" r="4.5" /><circle cx="1019" cy="116" r="3" /></g>
        {STARS.map((star, index) => <circle key={index} className="city-star" cx={star.x.toFixed(1)} cy={star.y.toFixed(1)} r={star.r} fill="#FFF8E5" style={{ animationDelay: `${-star.delay}s` }} />)}
        <g fill={WARM} opacity=".85">
          {SKYLINE_WINDOWS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="4" height="5" rx=".8" />)}
        </g>

        <ellipse cx="594" cy="446" rx="170" ry="70" fill="url(#district-plaza-glow)" opacity=".55" />
        {LAMPS.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <ellipse cx={x} cy={y + 4} rx="46" ry="16" fill="url(#district-glow)" opacity=".55" />
            <circle cx={x} cy={y - 34} r="34" fill="url(#district-glow)" />
            <circle cx={x} cy={y - 34} r="6" fill="#FFF6D6" />
          </g>
        ))}
        {STRING_LIGHTS.flatMap(({ bulbs }) => bulbs).map(([x, y]) => (
          <g key={`${x}-${y}`}><circle cx={x} cy={y} r="13" fill="url(#district-glow)" /><circle cx={x} cy={y} r="3.4" fill="#FFF6D6" /></g>
        ))}

        <g fill={WARM} opacity=".92">
          <rect x="152" y="254" width="73" height="60" /><rect x="301" y="254" width="73" height="60" />
          <rect x="832" y="495" width="52" height="46" /><rect x="948" y="495" width="52" height="46" />
        </g>
        <path d="M176 256v55m25-55v55m125-55v55m24-55v55M154 283h69m80 0h69M858 495v46m116-46v46" stroke="#B88A55" strokeWidth="3" />
        <rect x="231" y="249" width="64" height="107" rx="30" fill={WARM} opacity=".55" />
        <path d="M263 252v104m-25-49h50" stroke="#B88A55" strokeWidth="3" opacity=".7" />
        <path d="M900 571v-39a17 17 0 0 1 34 0v39z" fill={WARM} opacity=".6" />
        <SkillsTowerLights />
        <CareerCenterLights />
        <ContactGateLights />
        <path d="M844 343v-42h62v42z" fill={WARM} opacity=".6" />
        <rect x="769" y="205" width="211" height="107" fill="url(#district-windows-lit)" />
        <ellipse cx="263" cy="219" rx="70" ry="22" fill="url(#district-glow)" opacity=".8" />
        <ellipse cx="875" cy="187" rx="92" ry="26" fill="url(#district-glow)" opacity=".75" />
        <path d="M842 187h11m7 0h12m7 0h11m7 0h11" stroke="#FFF2B8" strokeWidth="3.4" strokeLinecap="round" />

        {FIREFLIES.map(([x, y], index) => (
          <g key={index} className="city-firefly" style={{ animationDelay: `${-index * 0.9}s`, animationDuration: `${5 + (index % 4)}s` }}>
            <circle cx={x} cy={y} r="9" fill="url(#district-glow)" /><circle cx={x} cy={y} r="1.8" fill="#FFF6C4" />
          </g>
        ))}
      </g>

      <path d="M520 734h160" stroke="#A0B7A7" strokeWidth="2" strokeLinecap="round" />
      <text className="city-district-label" x="600" y="753" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fontWeight="700" letterSpacing="3">THE ANALYTICS DISTRICT</text>
    </svg>
  );
});

export default CityScene;
