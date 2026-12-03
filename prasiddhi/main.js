/* ==========================================================
   Prasiddhi · portfolio prototype
   Animations powered by Motion (motion.dev, formerly Framer Motion).
   ========================================================== */
import { animate, stagger, inView } from "https://cdn.jsdelivr.net/npm/motion@14.14.0/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (min, max) => min + Math.random() * (max - min);
let uidCounter = 0;
const uid = () => `u${++uidCounter}`;

/* ----------------------------------------------------------
   CONTENT
   Swap placeholders for real work by adding `image: "assets/your-file.jpg"`
   to any item. Items without an image get a generated placeholder painting.
   ---------------------------------------------------------- */
const WORLDS = {
  animation: {
    num: "01",
    name: "2D Animation",
    intro: "Hand-drawn loops, timing studies and little moments in motion. Every thumbnail here is a live loop.",
    items: [
      { title: "Bouncing ball, timing study", meta: "Frame by frame · 24 fps", desc: "The classic first exercise: weight, spacing and the ease into each bounce." },
      { title: "Wind through the meadow", meta: "Effects loop · 12 fps", desc: "Overlapping grass blades, each with its own timing so the wind feels alive." },
      { title: "Lantern night", meta: "Lighting & FX test", desc: "A gentle bob, flickering glow and fireflies drifting in the dark." },
      { title: "Autumn leaf fall", meta: "Arcs & path study", desc: "Following a leaf along a soft S-curve, rotating with the path." },
      { title: "Blink and breathe", meta: "Character idle loop", desc: "Subtle breathing and a blink: the smallest acting that makes a character feel awake." },
      { title: "Rain on the window", meta: "FX loop", desc: "Falling streaks and ripples, timed in different layers." },
    ],
  },
  character: {
    num: "02",
    name: "Character Design",
    intro: "The people, spirits and creatures who live in these worlds: turnarounds, expressions and line-ups.",
    items: [
      { title: "Sprout, the forest guardian", meta: "Turnaround · front / side / back", desc: "A shy little guardian with a leaf that gives away every mood." },
      { title: "Expression sheet", meta: "Acting range", desc: "Happy, surprised, sleepy and grumpy, keeping the design consistent across emotions." },
      { title: "Mori, the lantern keeper", meta: "Colour key", desc: "Warm palette for a character who only comes out at dusk." },
      { title: "Cast line-up", meta: "Size comparison", desc: "Checking silhouettes and heights side by side." },
      { title: "The tall traveller", meta: "Silhouette exploration", desc: "Long shapes and a big scarf for a wanderer who never stays." },
      { title: "Puff, the cloud cat", meta: "Creature design", desc: "Round, soft and floaty: shape language for a friendly sidekick." },
    ],
  },
  storyboard: {
    num: "03",
    name: "Storyboards",
    intro: "Planning the camera: shot by shot, from the wide establishing view to the tiny close-up.",
    items: [
      { title: "The Lost Umbrella", meta: "SC 01 · SH 01 · Wide: the village at dawn", desc: "Establishing shot. Slow push in." },
      { title: "The Lost Umbrella", meta: "SC 01 · SH 02 · Medium: she spots it", desc: "Hold, then she turns her head." },
      { title: "The Lost Umbrella", meta: "SC 01 · SH 03 · Close-up: a gasp", desc: "Quick cut in for the reaction." },
      { title: "The Lost Umbrella", meta: "SC 02 · SH 01 · Over the shoulder", desc: "The path ahead, the umbrella drifting away." },
      { title: "The Lost Umbrella", meta: "SC 02 · SH 02 · Low angle: the giant tree", desc: "Tilt up to reveal scale." },
      { title: "The Lost Umbrella", meta: "SC 02 · SH 03 · Pan right with the wind", desc: "Camera follows the umbrella across the field." },
    ],
  },
  environment: {
    num: "04",
    name: "Environment Design",
    intro: "Backgrounds and mood paintings: light, weather and the feeling of a place before anyone walks in.",
    items: [
      { title: "Meadow at noon", meta: "Background painting", desc: "Big sky, soft clouds and layered hills fading into the distance." },
      { title: "Sunset over the valley", meta: "Colour script frame", desc: "Warm light wrapping around the hills at the end of the day." },
      { title: "Night of the lanterns", meta: "Mood painting", desc: "Cool night tones with a sky full of stars." },
      { title: "Misty forest path", meta: "Atmosphere study", desc: "Depth through fog: each layer lighter and bluer than the last." },
      { title: "Seaside town", meta: "Location design", desc: "Sea air, reflections on the water and hills rolling into the coast." },
      { title: "Dawn in the rice fields", meta: "Background painting", desc: "Pale pink sky and calm water before the day begins." },
    ],
  },
  asset: {
    num: "05",
    name: "Asset Design",
    intro: "Props and treasures with their own stories, designed to be picked up, used and animated.",
    items: [
      { title: "Spirit lantern", meta: "Prop design", desc: "Brass frame, paper panels and a flame that never quite goes out." },
      { title: "Moon potion", meta: "Prop design", desc: "A bottled bit of night sky." },
      { title: "Old brass key", meta: "Prop design", desc: "Worn smooth from years of opening the same door." },
      { title: "Mushroom cottage", meta: "Set piece", desc: "A home small enough for a forest spirit." },
      { title: "Grandma's teapot", meta: "Prop design", desc: "Chipped, patched and much loved." },
      { title: "Book of small spells", meta: "Prop design", desc: "Bookmarked with leaves, pressed flowers and notes." },
    ],
  },
};
const ORDER = ["animation", "character", "storyboard", "environment", "asset"];

/* ----------------------------------------------------------
   PLACEHOLDER ARTWORK (inline SVG, a few are animated loops)
   ---------------------------------------------------------- */
const svg = (vb, body) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
const vgrad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;

function artAnimation(i) {
  const id = uid();
  const skies = [["#fbd3a5", "#f6e7cf"], ["#a9d6ec", "#eaf4ef"], ["#1f2a48", "#4b4775"], ["#f3c1b0", "#fbe8d8"], ["#cfe3d4", "#f4f1e4"], ["#46506e", "#8f9bb8"]];
  const [a, b] = skies[i % skies.length];
  const bg = `<defs>${vgrad("g" + id, a, b)}<radialGradient id="glow${id}"><stop offset="0" stop-color="#ffd77a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient></defs><rect width="320" height="200" fill="url(#g${id})"/>`;
  const loop = (attr, values, dur, extra = "") => `<animate attributeName="${attr}" values="${values}" dur="${dur}s" repeatCount="indefinite" ${extra}/>`;
  const scenes = [
    // bouncing ball
    () => `<path d="M30 172h260" stroke="#2b2a33" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="160" cy="173" rx="22" ry="5" fill="#2b2a33" opacity=".22">${loop("rx", "8;24;8", 1, 'keyTimes="0;.5;1"')}</ellipse>
      <g><animateTransform attributeName="transform" type="translate" values="0 -90;0 0;0 -90" keyTimes="0;.5;1" calcMode="spline" keySplines=".5 0 1 .6;0 .4 .5 1" dur="1s" repeatCount="indefinite"/>
      <circle cx="160" cy="149" r="22" fill="#e76f51" stroke="#2b2a33" stroke-width="3"/><circle cx="152" cy="141" r="5" fill="#fff" opacity=".6"/></g>`,
    // wind through the meadow
    () => `<ellipse cx="90" cy="50" rx="46" ry="14" fill="#fff" opacity=".9"/><ellipse cx="230" cy="34" rx="36" ry="11" fill="#fff" opacity=".8"/>
      <path d="M0 140 C 80 112 170 132 320 108 V200 H0Z" fill="#94b9a8"/>` +
      Array.from({ length: 20 }, (_, k) => {
        const x = 6 + k * 16.4, h = 46 + ((k * 37) % 34);
        return `<path d="M${x} 204 q 5 ${-h / 2} 10 ${-h}" stroke="${k % 2 ? "#3f7a4f" : "#5f8f6c"}" stroke-width="6" fill="none" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 ${x} 204;${-9 - (k % 3) * 4} ${x} 204;0 ${x} 204" dur="${(2 + (k % 4) * 0.35).toFixed(2)}s" repeatCount="indefinite"/></path>`;
      }).join(""),
    // lantern night
    () => `<path d="M0 170 C 90 150 200 175 320 155 V200 H0Z" fill="#141b33"/>` +
      Array.from({ length: 7 }, (_, k) => `<circle cx="${30 + k * 44}" cy="${60 + ((k * 53) % 90)}" r="2.5" fill="#fff3a6">${loop("opacity", "0;1;0", (1.6 + k * 0.3).toFixed(1))}${loop("cy", `${60 + ((k * 53) % 90)};${44 + ((k * 53) % 90)};${60 + ((k * 53) % 90)}`, (3 + k * 0.4).toFixed(1))}</circle>`).join("") +
      `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -10;0 0" dur="3s" repeatCount="indefinite"/>
      <circle cx="160" cy="100" r="60" fill="url(#glow${id})">${loop("r", "54;64;54", 0.6)}</circle>
      <path d="M150 62 q10 -14 20 0" stroke="#6d4f2b" stroke-width="4" fill="none"/>
      <rect x="138" y="66" width="44" height="58" rx="12" fill="#ffe3a3" stroke="#6d4f2b" stroke-width="4"/>
      <ellipse cx="160" cy="100" rx="7" ry="11" fill="#f0743e">${loop("ry", "11;8;11", 0.3)}</ellipse></g>`,
    // autumn leaf fall
    () => `<circle cx="250" cy="50" r="26" fill="#fff6dc" opacity=".8"/><path d="M0 165 C 90 150 210 172 320 150 V200 H0Z" fill="#e3b58f"/>
      <path id="p${id}" d="M40 -20 C 150 30 40 80 160 110 S 230 170 300 230" fill="none"/>
      <path d="M-12 0 q 12 -12 24 0 q -12 12 -24 0z" fill="#e9874a" stroke="#a8502b" stroke-width="1.5"><animateMotion dur="4s" repeatCount="indefinite" rotate="auto"><mpath href="#p${id}"/></animateMotion></path>
      <path d="M-10 0 q 10 -10 20 0 q -10 10 -20 0z" fill="#d9a441"><animateMotion dur="5.5s" begin="-2s" repeatCount="indefinite" rotate="auto"><mpath href="#p${id}"/></animateMotion></path>`,
    // blink and breathe
    () => `<ellipse cx="160" cy="186" rx="64" ry="9" fill="#2b2a33" opacity=".15"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="2.6s" repeatCount="indefinite"/>
      <rect x="104" y="70" width="112" height="116" rx="54" fill="#fffaf2" stroke="#2b2a33" stroke-width="3"/>
      <path d="M160 72 q 6 -24 30 -26 q -6 22 -30 26z" fill="#4d8159"/>
      <ellipse cx="140" cy="120" rx="6" ry="9" fill="#2b2a33">${loop("ry", "9;9;1;9", 3.2, 'keyTimes="0;.9;.95;1"')}</ellipse>
      <ellipse cx="180" cy="120" rx="6" ry="9" fill="#2b2a33">${loop("ry", "9;9;1;9", 3.2, 'keyTimes="0;.9;.95;1"')}</ellipse>
      <ellipse cx="128" cy="138" rx="9" ry="5" fill="#f0918a" opacity=".7"/><ellipse cx="192" cy="138" rx="9" ry="5" fill="#f0918a" opacity=".7"/>
      <path d="M152 140 q8 7 16 0" stroke="#2b2a33" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
    // rain on the window
    () => `<rect x="20" y="16" width="280" height="168" rx="10" fill="none" stroke="#2c3350" stroke-width="10"/><path d="M160 16v168M20 100h280" stroke="#2c3350" stroke-width="6"/>` +
      Array.from({ length: 16 }, (_, k) => `<path d="M${30 + k * 17} -20 l -6 26" stroke="#d9e4ff" stroke-width="2" stroke-linecap="round" opacity=".8"><animateTransform attributeName="transform" type="translate" values="0 0;-30 240" dur="${(0.7 + (k % 5) * 0.12).toFixed(2)}s" begin="-${(k * 0.17).toFixed(2)}s" repeatCount="indefinite"/></path>`).join("") +
      `<ellipse cx="110" cy="176" rx="4" ry="1.5" fill="none" stroke="#d9e4ff">${loop("rx", "2;26", 1.4)}${loop("opacity", "1;0", 1.4)}</ellipse>`,
  ];
  return svg("0 0 320 200", bg + scenes[i % scenes.length]());
}

function figure(cx, base, s, p, view = "front") {
  const w = 96 * s, h = 120 * s, x = cx - w / 2, y = base - h;
  const eyeY = y + h * 0.42, dx = view === "side" ? 14 * s : 0;
  const eyes = view === "back" ? "" : view === "side"
    ? `<ellipse cx="${cx + 22 * s}" cy="${eyeY}" rx="${5 * s}" ry="${8 * s}" fill="#2b2a33"/>`
    : `<ellipse cx="${cx - 17 * s}" cy="${eyeY}" rx="${5 * s}" ry="${8 * s}" fill="#2b2a33"/><ellipse cx="${cx + 17 * s}" cy="${eyeY}" rx="${5 * s}" ry="${8 * s}" fill="#2b2a33"/>`;
  const blush = view === "back" ? "" : `<ellipse cx="${cx - 26 * s + dx}" cy="${eyeY + 16 * s}" rx="${8 * s}" ry="${4 * s}" fill="#f0918a" opacity=".7"/>` + (view === "front" ? `<ellipse cx="${cx + 26 * s}" cy="${eyeY + 16 * s}" rx="${8 * s}" ry="${4 * s}" fill="#f0918a" opacity=".7"/>` : "");
  const mouth = view === "back" ? "" : p.mouth ? p.mouth(cx + dx, eyeY + 18 * s, s) : `<path d="M${cx - 6 * s + dx} ${eyeY + 16 * s} q ${6 * s} ${6 * s} ${12 * s} 0" stroke="#2b2a33" stroke-width="${2.5 * s}" fill="none" stroke-linecap="round"/>`;
  const acc = {
    leaf: `<path d="M${cx} ${y + 4 * s} q ${8 * s} ${-30 * s} ${36 * s} ${-30 * s} q ${-6 * s} ${26 * s} ${-36 * s} ${30 * s}z" fill="#4d8159"/>`,
    ears: `<path d="M${x + 12 * s} ${y + 26 * s} l ${8 * s} ${-34 * s} l ${20 * s} ${24 * s}z M${x + w - 12 * s} ${y + 26 * s} l ${-8 * s} ${-34 * s} l ${-20 * s} ${24 * s}z" fill="${p.body}" stroke="#2b2a33" stroke-width="${2.5 * s}" stroke-linejoin="round"/>`,
    hat: `<path d="M${x - 10 * s} ${y + 20 * s} h ${w + 20 * s} l ${-w / 2 - 10 * s} ${-44 * s}z" fill="#c8553d" stroke="#2b2a33" stroke-width="${2.5 * s}" stroke-linejoin="round"/>`,
    scarf: `<rect x="${x - 4 * s}" y="${y + h * 0.66}" width="${w + 8 * s}" height="${14 * s}" rx="${7 * s}" fill="#e76f51"/><rect x="${cx + 10 * s}" y="${y + h * 0.7}" width="${14 * s}" height="${36 * s}" rx="${6 * s}" fill="#e76f51"/>`,
    none: "",
  }[p.acc || "none"];
  const body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${p.round ? w / 2 : 30 * s}" fill="${p.body}" stroke="#2b2a33" stroke-width="${2.5 * s}"/>`;
  const front = p.acc === "hat" || p.acc === "scarf";
  return `<ellipse cx="${cx}" cy="${base + 3 * s}" rx="${w * 0.55}" ry="${8 * s}" fill="#2b2a33" opacity=".14"/>` + (front ? body + acc : acc + body) + eyes + blush + mouth;
}

function artCharacter(i) {
  const id = uid();
  const bgs = [["#f8d9d6", "#fdf1ec"], ["#fbe1c6", "#fff5ea"], ["#2f3b63", "#6a5a8c"], ["#dfe9d6", "#f6f6ec"], ["#d7e6f1", "#f3f6f5"], ["#e6def3", "#f8f4fc"]];
  const [a, b] = bgs[i % bgs.length];
  const bg = `<defs>${vgrad("c" + id, a, b)}</defs><rect width="240" height="320" fill="url(#c${id})"/>`;
  const sprout = { body: "#fffaf2", acc: "leaf", round: true };
  const mouths = [
    (x, y, s) => `<path d="M${x - 9 * s} ${y - 2 * s} q ${9 * s} ${12 * s} ${18 * s} 0z" fill="#2b2a33"/>`,
    (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${6 * s}" ry="${8 * s}" fill="#2b2a33"/>`,
    (x, y, s) => `<path d="M${x - 7 * s} ${y} h ${14 * s}" stroke="#2b2a33" stroke-width="${2.5 * s}" stroke-linecap="round"/>`,
    (x, y, s) => `<path d="M${x - 8 * s} ${y + 4 * s} q ${8 * s} ${-8 * s} ${16 * s} 0" stroke="#2b2a33" stroke-width="${2.5 * s}" fill="none" stroke-linecap="round"/>`,
  ];
  const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="Caveat, cursive" font-size="18" fill="#5b5866" text-anchor="middle">${t}</text>`;
  const scenes = [
    () => figure(48, 250, 0.62, sprout, "front") + figure(120, 250, 0.62, sprout, "side") + figure(192, 250, 0.62, sprout, "back") + label(48, 290, "front") + label(120, 290, "side") + label(192, 290, "back"),
    () => [0, 1, 2, 3].map((k) => figure(70 + (k % 2) * 100, 140 + Math.floor(k / 2) * 140, 0.6, { ...sprout, mouth: mouths[k] })).join(""),
    () => `<circle cx="120" cy="170" r="110" fill="#ffd77a" opacity=".18"/>` + figure(120, 270, 1.35, { body: "#f6c89f", acc: "hat" }),
    () => figure(40, 270, 0.55, { body: "#fffaf2", acc: "leaf", round: true }) + figure(100, 270, 0.85, { body: "#f6c89f", acc: "hat" }) + figure(170, 270, 1.05, { body: "#cbd9ea", acc: "scarf" }) + `<path d="M10 271h220" stroke="#5b5866" stroke-dasharray="4 6"/>`,
    () => figure(120, 285, 1.1, { body: "#cbd9ea", acc: "scarf" }) + `<path d="M190 60 l 8 16 l 16 8 l -16 8 l -8 16 l -8 -16 l -16 -8 l 16 -8z" fill="#fff" opacity=".7"/>`,
    () => `<ellipse cx="120" cy="250" rx="90" ry="34" fill="#fff" opacity=".85"/><ellipse cx="80" cy="236" rx="40" ry="26" fill="#fff" opacity=".85"/>` + figure(120, 240, 1.25, { body: "#fbfaff", acc: "ears", round: true }),
  ];
  return svg("0 0 240 320", bg + scenes[i % scenes.length]());
}

function artStoryboard(i) {
  const st = `stroke="#3a3a44" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="sketch"`;
  const blue = `stroke="#4a6fa5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" class="sketch"`;
  const p = (d, a = st) => `<path d="${d}" ${a}/>`;
  const head = (x, y, r) => p(`M${x - r} ${y} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0`);
  const scenes = [
    () => p("M0 120 C 70 104 140 116 200 108 S 290 100 320 110") + p("M30 120 l 20 -30 l 20 30 M230 108 l 14 -22 l 14 22") + head(255, 46, 14) + p("M150 112 v -14") + head(150, 92, 4) + p("M120 150 h 80 M190 142 l 10 8 l -10 8", blue),
    () => p("M0 140 C 100 130 220 140 320 132") + p("M40 140 v -70 M20 80 q 20 -40 40 0 q -20 -10 -40 0") + head(170, 70, 20) + p("M150 140 q 20 -50 40 0 M160 100 l -20 24") + p("M240 40 l -30 18", blue),
    () => head(160, 90, 56) + p("M104 70 q 56 -60 112 0") + p("M136 92 v 6 M184 92 v 6") + p("M150 124 a 10 12 0 1 0 20 0 a 10 12 0 1 0 -20 0") + p("M60 30 l 22 18 M260 30 l -22 18 M50 150 l 24 -10", blue),
    () => p("M0 180 C 20 90 90 70 120 180") + head(80, 70, 30) + p("M150 120 C 200 116 260 120 320 116") + head(230, 96, 6) + p("M230 102 v 14") + p("M270 60 c 10 -10 26 -10 30 4 h -30", blue),
    () => p("M40 180 L 120 20 M280 180 L 200 20") + p("M120 20 C 80 -10 240 -10 200 20") + p("M140 180 v -70") + head(140, 102, 8) + p("M290 160 v -120 M282 52 l 8 -12 l 8 12", blue),
    () => p("M0 130 C 80 120 220 134 320 124") + p("M200 60 q 20 -30 40 0 z M220 60 v 34") + p("M60 110 l 10 -20 l 10 20") + p("M40 40 h 200 M226 30 l 14 10 l -14 10", blue) + p("M20 20 h 120 v 80 h -120 z", `stroke="#4a6fa5" stroke-width="2" stroke-dasharray="6 6" fill="none"`),
  ];
  return svg("0 0 320 180", `<rect width="320" height="180" fill="#fbfaf6"/>` + scenes[i % scenes.length]());
}

function ridge(y, amp, seed, w = 420, step = 52) {
  const pts = [];
  for (let x = -step; x <= w + step; x += step) pts.push([x, y + Math.sin(x * 0.013 * seed + seed) * amp + Math.sin(x * 0.031 + seed * 2) * amp * 0.4]);
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`;
  for (let k = 1; k < pts.length - 1; k++) {
    const [x1, y1] = pts[k], [x2, y2] = pts[k + 1];
    d += ` Q ${x1} ${y1.toFixed(1)} ${(x1 + x2) / 2} ${((y1 + y2) / 2).toFixed(1)}`;
  }
  return `${d} L ${w + step} 220 L ${-step} 220 Z`;
}

function artEnvironment(i) {
  const id = uid();
  const P = [
    { sky: ["#8ec5e8", "#e6f3ef"], sun: "#fff6dc", sunY: 52, layers: ["#a9c9bd", "#7fae8f", "#4d8159"], extra: "clouds" },
    { sky: ["#f3a77b", "#fde2b8"], sun: "#ffe7a8", sunY: 120, layers: ["#c98b7a", "#a3667a", "#5e4466"], extra: "birds" },
    { sky: ["#141b38", "#3c3f72"], sun: "#f6f1d4", sunY: 46, layers: ["#3b4b7a", "#2b365e", "#1a2142"], extra: "stars" },
    { sky: ["#c9d8d6", "#eef2ea"], sun: "#ffffff", sunY: 60, layers: ["#a7bfb6", "#7a9c8c", "#3f6a55"], extra: "trees" },
    { sky: ["#9fd0ea", "#f2f1e3"], sun: "#fff6dc", sunY: 44, layers: ["#9bbbc0", "#6c9b77", "#4d8159"], extra: "sea" },
    { sky: ["#f2c6c8", "#fbeede"], sun: "#fff2e4", sunY: 96, layers: ["#d7b4b9", "#b29aa6", "#8f8a7a"], extra: "water" },
  ][i % 6];
  let s = `<defs>${vgrad("s" + id, P.sky[0], P.sky[1])}<radialGradient id="sg${id}"><stop offset="0" stop-color="${P.sun}"/><stop offset=".35" stop-color="${P.sun}" stop-opacity=".9"/><stop offset="1" stop-color="${P.sun}" stop-opacity="0"/></radialGradient>
    <linearGradient id="mist${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></linearGradient></defs>
    <rect width="420" height="200" fill="url(#s${id})"/><circle cx="300" cy="${P.sunY}" r="60" fill="url(#sg${id})"/><circle cx="300" cy="${P.sunY}" r="16" fill="${P.sun}"/>`;
  if (P.extra === "stars") s += Array.from({ length: 40 }, (_, k) => `<circle cx="${(k * 97) % 420}" cy="${(k * 53) % 110}" r="${k % 3 ? 0.8 : 1.5}" fill="#fff" opacity="${0.4 + (k % 4) * 0.15}"/>`).join("");
  if (P.extra === "clouds" || P.extra === "sea") s += `<g fill="#fff" opacity=".9"><ellipse cx="90" cy="54" rx="50" ry="14"/><ellipse cx="116" cy="44" rx="30" ry="14"/><ellipse cx="200" cy="80" rx="34" ry="9"/></g>`;
  if (P.extra === "birds") s += `<path d="M120 60 q6 -6 12 0 q6 -6 12 0 M150 74 q5 -5 10 0 q5 -5 10 0 M100 80 q4 -4 8 0 q4 -4 8 0" stroke="#5e4466" stroke-width="2" fill="none"/>`;
  P.layers.forEach((c, k) => {
    s += `<path d="${ridge(110 + k * 28, 18 - k * 4, 1.3 + k * 0.9 + i * 0.2)}" fill="${c}"/>`;
    if (k < 2) s += `<rect y="${90 + k * 28}" width="420" height="${110 - k * 28}" fill="url(#mist${id})" opacity="${0.6 - k * 0.2}"/>`;
  });
  if (P.extra === "trees") s += Array.from({ length: 14 }, (_, k) => { const x = 10 + k * 30, h = 36 + ((k * 17) % 28); return `<path d="M${x} 200 l 12 ${-h} l 12 ${h}z" fill="#2f5240"/>`; }).join("") + `<rect width="420" height="200" fill="url(#mist${id})" opacity=".5"/>`;
  if (P.extra === "sea" || P.extra === "water") s += `<rect y="${P.extra === "sea" ? 160 : 150}" width="420" height="60" fill="${P.extra === "sea" ? "#6fa6c4" : "#e9c9c6"}"/>` + Array.from({ length: 8 }, (_, k) => `<path d="M${(k * 61) % 400} ${168 + (k % 4) * 8} h ${20 + (k % 3) * 10}" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>`).join("");
  if (P.extra === "sea") s += `<g fill="#f3e3c3"><rect x="60" y="138" width="16" height="22"/><rect x="80" y="132" width="20" height="28"/><rect x="104" y="140" width="14" height="20"/></g><g fill="#c8553d"><path d="M58 138 l10 -10 l10 10z M78 132 l12 -12 l12 12z M102 140 l9 -9 l9 9z"/></g>`;
  if (P.extra === "stars") s += Array.from({ length: 5 }, (_, k) => `<circle cx="${70 + k * 70}" cy="${120 - (k % 2) * 20}" r="3" fill="#ffd77a"><animate attributeName="cy" values="${120 - (k % 2) * 20};${100 - (k % 2) * 20};${120 - (k % 2) * 20}" dur="${4 + k}s" repeatCount="indefinite"/></circle>`).join("");
  return svg("0 0 420 200", s);
}

function artAsset(i) {
  const id = uid();
  const tints = ["#f6d6b8", "#d6d8f3", "#f1e2b8", "#f3d3d3", "#d8ead6", "#e6def3"];
  const o = `stroke="#2b2a33" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const items = [
    () => `<radialGradient id="lg${id}"><stop offset="0" stop-color="#ffd77a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient><circle cx="100" cy="108" r="70" fill="url(#lg${id})"/>
      <path d="M86 52 q14 -22 28 0" fill="none" ${o}/><rect x="70" y="56" width="60" height="16" rx="4" fill="#c9a24b" ${o}/><rect x="74" y="72" width="52" height="68" rx="10" fill="#ffe3a3" ${o}/><path d="M92 72v68M108 72v68" stroke="#c9a24b" stroke-width="3"/><rect x="70" y="140" width="60" height="14" rx="4" fill="#c9a24b" ${o}/><ellipse cx="100" cy="108" rx="7" ry="12" fill="#f0743e"/>`,
    () => `<path d="M88 40 h24 v30 q34 14 34 54 q0 40 -46 40 q-46 0 -46 -40 q0 -40 34 -54z" fill="#e9eef8" ${o}/><path d="M58 122 q42 -16 84 0 q0 38 -42 38 q-42 0 -42 -38z" fill="#5b6fd1"/><circle cx="86" cy="134" r="4" fill="#fff"/><circle cx="112" cy="124" r="2.5" fill="#fff"/><path d="M110 140 a10 10 0 1 1 -6 -18 a8 8 0 1 0 6 18z" fill="#fff6c8"/><rect x="84" y="30" width="32" height="12" rx="4" fill="#a8743f" ${o}/>`,
    () => `<circle cx="72" cy="100" r="28" fill="#e0b154" ${o}/><circle cx="72" cy="100" r="11" fill="#f1e2b8" ${o}/><rect x="98" y="92" width="72" height="16" rx="6" fill="#e0b154" ${o}/><path d="M140 108 v18 h10 v-18 M156 108 v12 h8 v-12" fill="#e0b154" ${o}/>`,
    () => `<rect x="82" y="104" width="36" height="54" rx="10" fill="#fff6e8" ${o}/><rect x="93" y="126" width="14" height="32" rx="7" fill="#a8743f" ${o}/><path d="M40 110 q60 -110 120 0 q-60 14 -120 0z" fill="#d9534f" ${o}/><g fill="#fff"><circle cx="78" cy="80" r="8"/><circle cx="112" cy="66" r="6"/><circle cx="130" cy="92" r="7"/><circle cx="96" cy="98" r="4"/></g>`,
    () => `<path d="M58 96 q42 -12 84 0 q8 52 -42 60 q-50 -8 -42 -60z" fill="#f5f1e8" ${o}/><path d="M142 104 q26 -2 20 24 q-6 14 -24 12" fill="none" ${o}/><path d="M60 110 q-26 -10 -26 20" fill="none" ${o}/><path d="M90 92 q10 -16 20 0" fill="#7fae8f" ${o}/><path d="M66 124 q34 10 68 0" stroke="#6fa6c4" stroke-width="5" fill="none"/>`,
    () => `<path d="M48 64 q26 -10 52 4 q26 -14 52 -4 v86 q-26 -10 -52 4 q-26 -14 -52 -4z" fill="#7b5ea7" ${o}/><path d="M100 68 v86" ${o}/><path d="M56 70 q20 -6 40 4 v74 q-20 -8 -40 -4z M104 74 q20 -10 40 -4 v74 q-20 -4 -40 4z" fill="#fbf6ea"/><path d="M128 56 q8 18 0 34 q-8 -16 0 -34z" fill="#4d8159"/><path d="M64 92 h24 M64 104 h20 M112 92 h24 M112 104 h18" stroke="#b9a3dc" stroke-width="3" stroke-linecap="round"/>`,
  ];
  return svg("0 0 200 200", `<rect width="200" height="200" fill="#fcfaff"/><circle cx="100" cy="104" r="78" fill="${tints[i % tints.length]}"/><ellipse cx="100" cy="174" rx="44" ry="6" fill="#2b2a33" opacity=".12"/>${items[i % items.length]()}`);
}

const ART = { animation: artAnimation, character: artCharacter, storyboard: artStoryboard, environment: artEnvironment, asset: artAsset };
const artFor = (key, item, i) => item.image ? `<img src="${item.image}" alt="${item.title}" loading="lazy" />` : ART[key](i);

/* ----------------------------------------------------------
   CATEGORY TRANSITIONS
   Each world has cover() (fills the screen) and reveal() (clears it).
   `o` is the click point, so effects grow from where you pressed.
   ---------------------------------------------------------- */
const curtain = document.querySelector(".curtain");
const el = (cls, parent = curtain, tag = "div") => { const n = document.createElement(tag); n.className = cls; parent.appendChild(n); return n; };
const vw = () => window.innerWidth, vh = () => window.innerHeight;
const wait = (s) => new Promise((r) => setTimeout(r, s * 1000));

const TRANSITIONS = {
  /* 01 · A flipbook: pages slap down one after another, and the ball
     drawn on them bounces as they flip. */
  animation: {
    cover() {
      curtain.style.perspective = "2000px";
      const N = 8;
      this.pages = Array.from({ length: N }, (_, k) => {
        const page = el("cur-page");
        const t = k / (N - 1);
        const hop = Math.abs(Math.sin(t * Math.PI * 2));
        const ball = el("fb-ball", page);
        ball.style.left = `${10 + t * 72}%`;
        ball.style.bottom = `calc(18% + 4px + ${hop * 42}vh)`;
        if (hop < 0.12) ball.style.transform = "scale(1.35, .7)";
        else if (hop < 0.5) ball.style.transform = "scale(.88, 1.14)";
        el("fb-ground", page);
        el("fb-num", page).textContent = String(k + 1).padStart(2, "0");
        page.style.transform = "rotateY(-100deg)";
        return page;
      });
      return animate(this.pages, { rotateY: [-100, 0] }, { duration: 0.5, delay: stagger(0.085), ease: [0.25, 0.8, 0.25, 1] }).finished;
    },
    reveal() {
      return animate(this.pages, { y: ["0%", "-110%"], rotate: [0, -4] }, { duration: 0.75, delay: stagger(0.045, { from: "last" }), ease: [0.7, 0, 0.2, 1] }).finished;
    },
  },

  /* 02 · Ink bloom: three wobbly blots of colour spread from the click. */
  character: {
    cover(o) {
      const W = vw() * 1.1, H = vh() * 1.1;
      const x = o.x + vw() * 0.05, y = o.y + vh() * 0.05;
      this.at = `${x}px ${y}px`;
      this.R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 120;
      this.fills = ["#e8a0a0", "#c8553d", "#f7e2dc"].map((c) => {
        const wrap = el("cur-ink");
        const fill = el("ink-fill", wrap);
        Object.assign(fill.style, { position: "absolute", inset: "0", background: c, clipPath: `circle(0px at ${this.at})` });
        return fill;
      });
      return Promise.all(this.fills.map((f, k) =>
        animate(f, { clipPath: [`circle(0px at ${this.at})`, `circle(${this.R}px at ${this.at})`] }, { duration: 0.85, delay: k * 0.14, ease: [0.65, 0, 0.35, 1] }).finished));
    },
    reveal() {
      const end = `circle(0px at ${vw() * 0.55}px ${vh() * 1.15}px)`;
      return Promise.all([...this.fills].reverse().map((f, k) =>
        animate(f, { clipPath: [`circle(${this.R * 1.3}px at ${vw() * 0.55}px ${vh() * 1.15}px)`, end] }, { duration: 0.8, delay: k * 0.12, ease: [0.65, 0, 0.35, 1] }).finished));
    },
  },

  /* 03 · Storyboard: the screen fills with panels in reading order,
     and a quick sketch draws itself inside each one. */
  storyboard: {
    cover() {
      const cols = vw() > 1000 ? 4 : vw() > 600 ? 3 : 2;
      const rows = vh() > 700 ? 3 : 2;
      const board = (this.board = el("cur-board"));
      board.style.setProperty("--cols", cols);
      board.style.setProperty("--rows", rows);
      const doodles = [
        "M10 70 C 40 60 70 66 110 58 M70 58 v-18 M64 30 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0",
        "M60 50 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0 M50 46 v4 M70 46 v4 M54 62 q6 5 12 0",
        "M10 60 h100 M96 50 l14 10 l-14 10",
        "M20 80 L 50 10 L 80 80 M30 56 h40",
        "M10 74 C 30 30 60 30 80 74 M90 30 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0",
      ];
      this.panels = Array.from({ length: cols * rows }, (_, k) => {
        const panel = el("bp", board);
        panel.dataset.shot = `${Math.floor(k / cols) + 1}${"ABCD"[k % cols]}`;
        panel.innerHTML = `<svg viewBox="0 0 120 90" aria-hidden="true"><path d="${doodles[k % doodles.length]}" pathLength="1" stroke="#3a3a44" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray:1;stroke-dashoffset:1"/></svg>`;
        panel.style.opacity = "0";
        return panel;
      });
      animate(board, { opacity: [0, 1] }, { duration: 0.25 });
      animate(board.querySelectorAll("path"), { strokeDashoffset: [1, 0] }, { duration: 0.6, delay: stagger(0.06, { startDelay: 0.25 }) });
      return Promise.all(this.panels.map((p, k) =>
        animate(p, { opacity: [0, 1], scale: [0.6, 1], rotate: [rand(-8, 8), 0] }, { duration: 0.45, delay: k * 0.06, ease: [0.34, 1.56, 0.64, 1] }).finished)).then(() => wait(0.25));
    },
    async reveal() {
      const n = this.panels.length;
      await Promise.all(this.panels.map((p, k) =>
        animate(p, { opacity: [1, 0], y: [0, 40], rotate: [0, rand(-10, 10)] }, { duration: 0.35, delay: (n - 1 - k) * 0.035, ease: "easeIn" }).finished));
      return animate(this.board, { opacity: [1, 0] }, { duration: 0.25 }).finished;
    },
  },

  /* 04 · Environment: the sky rolls in and big painted clouds close
     like curtains, then part to reveal the place. */
  environment: {
    cover() {
      this.sky = el("cur-sky");
      this.sky.style.opacity = "0";
      this.clouds = [];
      const sides = [-1, 1];
      for (const side of sides) {
        for (let k = 0; k < 5; k++) {
          const c = el("cur-cloud");
          c.style.setProperty("--y", `${-25 + k * 24 + rand(-6, 6)}%`);
          c.style.left = side < 0 ? `${-20 + rand(-8, 6)}vw` : `${45 + rand(-6, 8)}vw`;
          c.style.width = `${rand(60, 85)}vmax`;
          c.dataset.side = side;
          this.clouds.push(c);
        }
      }
      animate(this.sky, { opacity: [0, 1] }, { duration: 0.6, delay: 0.3 });
      return Promise.all(this.clouds.map((c, k) => {
        const side = Number(c.dataset.side);
        return animate(c, { x: [`${side * 110}vw`, "0vw"], scale: [0.9, 1] }, { duration: 1.1, delay: (k % 5) * 0.06, ease: [0.16, 1, 0.3, 1] }).finished;
      }));
    },
    reveal() {
      animate(this.sky, { opacity: [1, 0] }, { duration: 0.8, delay: 0.15 });
      return Promise.all(this.clouds.map((c, k) => {
        const side = Number(c.dataset.side);
        return animate(c, { x: ["0vw", `${side * 120}vw`], y: [0, rand(-40, 40)] }, { duration: 1.2, delay: (k % 5) * 0.05, ease: [0.7, 0, 0.3, 1] }).finished;
      }));
    },
  },

  /* 05 · Assets: a mosaic of tiles flips in, rippling out from the click,
     with little sparkles on some of them. */
  asset: {
    cover(o) {
      const size = Math.max(70, Math.min(vw(), vh()) / 5.5);
      const cols = Math.ceil(vw() / size), rows = Math.ceil(vh() / size);
      const colors = ["#7b5ea7", "#8d70ba", "#a58bd0", "#6a4f95"];
      const maxD = Math.hypot(vw(), vh());
      this.tiles = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const t = el("cur-tile");
          Object.assign(t.style, { left: `${c * size - 1}px`, top: `${r * size - 1}px`, width: `${size + 2}px`, height: `${size + 2}px`, background: colors[(r + c * 3) % colors.length], transform: "scale(0)" });
          if ((r * 7 + c * 3) % 5 === 0) el("spark", t, "span");
          const d = Math.hypot(c * size + size / 2 - o.x, r * size + size / 2 - o.y) / maxD;
          t.dataset.d = d;
          this.tiles.push(t);
        }
      }
      return Promise.all(this.tiles.map((t) =>
        animate(t, { scale: [0, 1], rotate: [90, 0], borderRadius: ["50%", "0%"] }, { duration: 0.5, delay: Number(t.dataset.d) * 0.65, ease: [0.34, 1.4, 0.64, 1] }).finished));
    },
    reveal() {
      const cx = vw() / 2, cy = vh() / 2, maxD = Math.hypot(cx, cy);
      return Promise.all(this.tiles.map((t) => {
        const r = t.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy) / maxD;
        return animate(t, { scale: [1, 0], rotate: [0, -90], borderRadius: ["0%", "50%"] }, { duration: 0.45, delay: d * 0.5, ease: [0.5, 0, 0.75, 0] }).finished;
      }));
    },
  },
};

/* Reduced motion: a plain cross-fade for every world. */
const FADE = {
  cover() { this.f = el("cur-sky"); return animate(this.f, { opacity: [0, 1] }, { duration: 0.2 }).finished; },
  reveal() { return animate(this.f, { opacity: [1, 0] }, { duration: 0.2 }).finished; },
};

/* ----------------------------------------------------------
   WORLD VIEW
   ---------------------------------------------------------- */
const view = document.getElementById("world-view");
const gallery = view.querySelector(".wv-gallery");
const tabs = view.querySelector(".wv-tabs");
const titleEl = view.querySelector(".wv-title");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const splitChars = (text) => [...text].map((ch) => `<span class="ch">${ch === " " ? " " : esc(ch)}</span>`).join("");

tabs.innerHTML = ORDER.map((k) => `<button type="button" data-world="${k}">${WORLDS[k].name}</button>`).join("");

function renderWorld(key) {
  const w = WORLDS[key];
  view.dataset.world = key;
  view.querySelector(".wv-num").textContent = `${w.num} / 05`;
  titleEl.innerHTML = splitChars(w.name);
  titleEl.setAttribute("aria-label", w.name);
  view.querySelector(".wv-intro").textContent = w.intro;
  tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-current", String(b.dataset.world === key)));
  gallery.innerHTML = w.items.map((item, i) => `
    <button class="piece" type="button" data-index="${i}" style="--float-d:${(-i * 0.7).toFixed(1)}s">
      ${item.image ? "" : '<span class="placeholder-tag">Placeholder</span>'}
      <span class="piece-art">${artFor(key, item, i)}</span>
      <span class="piece-cap"><strong>${esc(item.title)}</strong><span>${esc(item.meta)}</span></span>
    </button>`).join("");
  view.scrollTop = 0;
}

/* Hide everything that will animate in, so nothing flashes before the reveal. */
function primeEntrance() {
  view.querySelectorAll(".wv-title .ch, .wv-num, .wv-intro, .wv-head, .piece").forEach((n) => (n.style.opacity = "0"));
}

const ENTRANCES = {
  animation: (pieces) => animate(pieces, { x: [180, 0], opacity: [0, 1] }, { duration: 0.9, delay: stagger(0.08), ease: [0.16, 1, 0.3, 1] }),
  character: (pieces) => {
    gallery.style.perspective = "1400px";
    return animate(pieces, { rotateY: [-90, 0], opacity: [0, 1] }, { type: "spring", stiffness: 140, damping: 16, delay: stagger(0.1) });
  },
  storyboard: (pieces) => {
    animate(pieces, { opacity: [0, 1], clipPath: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"] }, { duration: 0.7, delay: stagger(0.14), ease: [0.65, 0, 0.35, 1] });
    pieces.forEach((p, k) => {
      const lines = p.querySelectorAll(".sketch");
      lines.forEach((l) => { l.style.strokeDasharray = "1"; l.style.strokeDashoffset = "1"; });
      animate(lines, { strokeDashoffset: [1, 0] }, { duration: 0.9, delay: stagger(0.08, { startDelay: 0.35 + k * 0.14 }), ease: "easeInOut" });
    });
  },
  environment: (pieces) => {
    animate(pieces, { y: [90, 0], opacity: [0, 1] }, { duration: 1.1, delay: stagger(0.12), ease: [0.16, 1, 0.3, 1] });
    animate(pieces.map((p) => p.querySelector("svg, img")), { scale: [1.3, 1] }, { duration: 1.8, delay: stagger(0.12), ease: [0.16, 1, 0.3, 1] });
  },
  asset: (pieces) => pieces.forEach((p, k) =>
    animate(p, { scale: [0.2, 1], opacity: [0, 1], rotate: [rand(-25, 25), 0] }, { type: "spring", stiffness: 260, damping: 14, delay: 0.05 + k * 0.07 })),
};

function playEntrance(key) {
  const chars = [...view.querySelectorAll(".wv-title .ch")];
  animate(view.querySelector(".wv-head"), { opacity: [0, 1], y: [-20, 0] }, { duration: 0.5 });
  animate(view.querySelector(".wv-num"), { opacity: [0, 1], y: [12, 0] }, { duration: 0.5, delay: 0.05 });
  animate(chars, { opacity: [0, 1], y: [60, 0], rotate: [12, 0] }, { type: "spring", stiffness: 220, damping: 16, delay: stagger(0.035, { startDelay: 0.1 }) });
  animate(view.querySelector(".wv-intro"), { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, delay: 0.35 });
  ENTRANCES[key]([...gallery.querySelectorAll(".piece")]);
}

/* ----------------------------------------------------------
   OPEN / SWITCH / CLOSE
   ---------------------------------------------------------- */
let busy = false;
let current = null;
let lastOrigin = { x: vw() / 2, y: vh() / 2 };
let returnFocus = null;

/* Covers the screen, runs `swap` while hidden, then starts the reveal.
   Returns { revealing } (wrapped so the caller can act before it ends). */
async function runTransition(key, origin, swap) {
  const fx = reduceMotion ? FADE : TRANSITIONS[key];
  curtain.innerHTML = "";
  curtain.style.perspective = "";
  curtain.classList.add("active");
  await fx.cover(origin);
  swap();
  return { revealing: fx.reveal(origin) };
}

function endTransition() {
  curtain.innerHTML = "";
  curtain.classList.remove("active");
  busy = false;
}

async function openWorld(key, origin = lastOrigin) {
  if (busy || !WORLDS[key] || key === current) return;
  busy = true;
  if (!current) returnFocus = document.activeElement;
  try {
    const { revealing } = await runTransition(key, origin, () => {
      renderWorld(key);
      primeEntrance();
      view.hidden = false;
      document.body.classList.add("locked");
      current = key;
    });
    await wait(reduceMotion ? 0 : 0.2);
    playEntrance(key);
    await revealing;
  } finally {
    endTransition();
  }
  view.querySelector(".wv-back").focus({ preventScroll: true });
}

async function closeWorld() {
  if (busy || !current) return;
  busy = true;
  try {
    const { revealing } = await runTransition(current, { x: vw() / 2, y: vh() / 2 }, () => {
      view.hidden = true;
      document.body.classList.remove("locked");
      current = null;
    });
    await revealing;
  } finally {
    endTransition();
  }
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus({ preventScroll: true });
}

/* The URL hash is the source of truth, so links like #/storyboard work
   and the browser back button closes a world. */
function route() {
  const m = location.hash.match(/^#\/(\w+)/);
  if (m && WORLDS[m[1]]) openWorld(m[1]);
  else if (current) closeWorld();
}
window.addEventListener("hashchange", route);

document.querySelectorAll(".world").forEach((card) => {
  card.addEventListener("click", (e) => {
    const r = card.getBoundingClientRect();
    lastOrigin = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    if (!reduceMotion) animate(card, { scale: [1, 0.95, 1] }, { duration: 0.35 });
    location.hash = `#/${card.dataset.world}`;
  });
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-world]");
  if (!b || busy) return;
  const r = b.getBoundingClientRect();
  lastOrigin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  history.replaceState(null, "", `#/${b.dataset.world}`);
  openWorld(b.dataset.world, lastOrigin);
});

view.querySelector(".wv-back").addEventListener("click", () => {
  if (busy) return;
  history.replaceState(null, "", "#work");
  closeWorld();
});

/* ----------------------------------------------------------
   LIGHTBOX (expands from the clicked card)
   ---------------------------------------------------------- */
const lb = document.querySelector(".lightbox");
const lbFigure = lb.querySelector(".lb-figure");
let lbSource = null;

gallery.addEventListener("click", (e) => {
  const piece = e.target.closest(".piece");
  if (!piece || !current) return;
  const item = WORLDS[current].items[Number(piece.dataset.index)];
  lbSource = piece;
  lb.querySelector(".lb-art").innerHTML = piece.querySelector(".piece-art").innerHTML;
  lb.querySelector(".lb-title").textContent = item.title;
  lb.querySelector(".lb-meta").textContent = item.meta;
  lb.querySelector(".lb-desc").textContent = item.desc;
  lb.hidden = false;
  const from = piece.getBoundingClientRect();
  const to = lbFigure.getBoundingClientRect();
  animate(lb.querySelector(".lb-backdrop"), { opacity: [0, 1] }, { duration: 0.3 });
  if (!reduceMotion) {
    animate(lbFigure, {
      x: [from.left + from.width / 2 - (to.left + to.width / 2), 0],
      y: [from.top + from.height / 2 - (to.top + to.height / 2), 0],
      scale: [from.width / to.width, 1],
      opacity: [0.4, 1],
    }, { type: "spring", stiffness: 210, damping: 24 });
  }
  lb.querySelector(".lb-close").focus({ preventScroll: true });
});

async function closeLightbox() {
  if (lb.hidden) return;
  if (!reduceMotion) {
    animate(lb.querySelector(".lb-backdrop"), { opacity: 0 }, { duration: 0.25 });
    await animate(lbFigure, { scale: 0.85, opacity: 0, y: 30 }, { duration: 0.25, ease: "easeIn" }).finished;
  }
  lb.hidden = true;
  lbFigure.style.transform = "";
  lbFigure.style.opacity = "";
  if (lbSource) lbSource.focus({ preventScroll: true });
}
lb.querySelector(".lb-close").addEventListener("click", closeLightbox);
lb.querySelector(".lb-backdrop").addEventListener("click", closeLightbox);

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!lb.hidden) closeLightbox();
  else if (current) { history.replaceState(null, "", "#work"); closeWorld(); }
});

/* ----------------------------------------------------------
   HERO: letters, parallax, falling petals
   ---------------------------------------------------------- */
const letters = document.querySelector(".title-letters");
letters.innerHTML = splitChars(letters.textContent);
const chars = [...letters.querySelectorAll(".ch")];

if (!reduceMotion) {
  animate(chars, { y: [-140, 0], opacity: [0, 1], rotate: [-20, 0] }, { type: "spring", stiffness: 180, damping: 11, delay: stagger(0.07, { startDelay: 0.2 }) });
  animate(".hello, .roles, .intro, .hero-copy .btn", { y: [24, 0], opacity: [0, 1] }, { duration: 0.8, delay: stagger(0.12, { startDelay: 0.5 }), ease: [0.16, 1, 0.3, 1] });

  // letters hop when you hover them
  chars.forEach((ch) => ch.addEventListener("pointerenter", () => {
    animate(ch, { y: [0, -28, 0], scaleY: [1, 1.15, 0.9, 1], scaleX: [1, 0.9, 1.1, 1], rotate: [0, rand(-10, 10), 0] }, { duration: 0.6, ease: "easeOut" });
  }));

  // gentle parallax on pointer move, smoothed with a lerp
  const layers = [...document.querySelectorAll(".hero .layer")];
  let tx = 0, ty = 0, cx = 0, cy = 0;
  window.addEventListener("pointermove", (e) => {
    tx = e.clientX / vw() - 0.5;
    ty = e.clientY / vh() - 0.5;
  }, { passive: true });
  (function tick() {
    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    const sy = Math.min(window.scrollY, vh());
    layers.forEach((l) => {
      const d = Number(l.dataset.depth);
      l.style.transform = `translate3d(${-cx * d * 120}px, ${-cy * d * 50 + sy * d * 0.6}px, 0)`;
    });
    requestAnimationFrame(tick);
  })();

  // drifting petals and leaves
  const petals = document.querySelector(".petals");
  const colors = ["#f4b6c2", "#f7d0d8", "#fbe3e8", "#9cc59a", "#f6c89f"];
  const count = vw() < 700 ? 12 : 22;
  for (let k = 0; k < count; k++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.style.cssText = `--x:${rand(-5, 100)}%;--s:${rand(8, 16)}px;--c:${colors[k % colors.length]};--t:${rand(9, 18)}s;--d:${-rand(0, 18)}s;--dx:${rand(60, 220)}px`;
    petals.appendChild(p);
  }
}

/* ----------------------------------------------------------
   PAGE: nav state + scroll reveals
   ---------------------------------------------------------- */
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (!reduceMotion) {
  const reveal = (selector, opts = {}) => document.querySelectorAll(selector).forEach((n) => {
    n.style.opacity = "0";
    inView(n, () => { animate(n, { opacity: [0, 1], y: [40, 0] }, { duration: 0.9, ease: [0.16, 1, 0.3, 1], ...opts }); }, { amount: 0.25 });
  });
  reveal(".section-head, .about-art, .about-copy, .contact-card");
  document.querySelectorAll(".world").forEach((n, k) => {
    n.style.opacity = "0";
    inView(n, () => { animate(n, { opacity: [0, 1], y: [60, 0] }, { duration: 0.9, delay: (k % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }); }, { amount: 0.2 });
  });
}

route();
