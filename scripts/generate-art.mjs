// Generates the portfolio thumbnails (public/work/*.jpg) from procedural SVG art.
// Run with: npm run generate:art  (the generated images are already committed).
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const W = 1200;
const H = 900;
const outDir = path.resolve("public/work");

const glass = (x, y, w, h, r = 28) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>`;

const base = (p, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.c}"/><stop offset="1" stop-color="#000"/></linearGradient>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/></linearGradient>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90"/></filter>
  <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .06 0"/></filter>
  <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="260" cy="200" r="320" fill="${p.a}" opacity=".55" filter="url(#blur)"/>
<circle cx="980" cy="720" r="340" fill="${p.b}" opacity=".5" filter="url(#blur)"/>
<rect width="${W}" height="${H}" fill="url(#grid)"/>
${inner}
<rect width="${W}" height="${H}" filter="url(#noise)"/>
</svg>`;

const dashboard = () => `
${glass(190, 160, 820, 580)}
<circle cx="230" cy="204" r="8" fill="#ff5f57"/><circle cx="260" cy="204" r="8" fill="#febc2e"/><circle cx="290" cy="204" r="8" fill="#28c840"/>
<rect x="220" y="244" width="150" height="14" rx="7" fill="#fff" fill-opacity=".5"/>
${[0, 1, 2]
  .map(
    (i) => `<rect x="${220 + i * 250}" y="286" width="220" height="110" rx="18" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-opacity=".15"/>
<rect x="${240 + i * 250}" y="312" width="90" height="10" rx="5" fill="#fff" fill-opacity=".4"/>
<rect x="${240 + i * 250}" y="340" width="140" height="28" rx="10" fill="url(#g)"/>`,
  )
  .join("")}
<path d="M220 640 C 320 560, 380 620, 480 540 S 650 520, 720 470 S 860 480, 980 430 L 980 710 L 220 710 Z" fill="url(#g)" fill-opacity=".25"/>
<path d="M220 640 C 320 560, 380 620, 480 540 S 650 520, 720 470 S 860 480, 980 430" fill="none" stroke="url(#g)" stroke-width="6" stroke-linecap="round"/>`;

const phone = () => `
${glass(120, 290, 250, 130, 26)}
<rect x="145" y="318" width="110" height="12" rx="6" fill="#fff" fill-opacity=".5"/>
<rect x="145" y="346" width="170" height="10" rx="5" fill="#fff" fill-opacity=".25"/>
${glass(830, 480, 250, 130, 26)}
<circle cx="875" cy="545" r="26" fill="url(#g)"/>
<rect x="915" y="528" width="120" height="12" rx="6" fill="#fff" fill-opacity=".5"/>
<rect x="915" y="554" width="90" height="10" rx="5" fill="#fff" fill-opacity=".25"/>
<rect x="445" y="120" width="310" height="660" rx="58" fill="#0a0a0f" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
<rect x="520" y="145" width="160" height="30" rx="15" fill="#000"/>
<rect x="470" y="210" width="260" height="14" rx="7" fill="#fff" fill-opacity=".3"/>
<circle cx="600" cy="400" r="150" fill="url(#g)" fill-opacity=".18"/>
<circle cx="600" cy="400" r="105" fill="url(#g)" fill-opacity=".35"/>
<circle cx="600" cy="400" r="60" fill="url(#g)"/>
<rect x="500" y="590" width="200" height="16" rx="8" fill="#fff" fill-opacity=".7"/>
<rect x="530" y="624" width="140" height="10" rx="5" fill="#fff" fill-opacity=".35"/>
<rect x="490" y="680" width="220" height="56" rx="28" fill="url(#g)"/>`;

const logo = (p) => `
<rect x="430" y="190" width="340" height="340" rx="90" fill="url(#g)"/>
<polygon points="620,240 520,390 590,390 560,490 680,340 610,340" fill="#fff" fill-opacity=".95"/>
<circle cx="420" cy="680" r="34" fill="${p.a}" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
<circle cx="510" cy="680" r="34" fill="${p.b}" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
<circle cx="600" cy="680" r="34" fill="#fff" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>
<circle cx="690" cy="680" r="34" fill="${p.c}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>
<circle cx="780" cy="680" r="34" fill="#111" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>`;

const shop = () => `
${glass(160, 150, 880, 600, 30)}
<circle cx="450" cy="450" r="190" fill="url(#g)" fill-opacity=".25"/>
<circle cx="450" cy="450" r="140" fill="#0a0a0f" stroke="url(#g)" stroke-width="10"/>
<circle cx="450" cy="450" r="85" fill="#000" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>
<circle cx="450" cy="450" r="40" fill="url(#g)" fill-opacity=".9"/>
<circle cx="415" cy="415" r="14" fill="#fff" fill-opacity=".8"/>
<rect x="720" y="280" width="250" height="18" rx="9" fill="#fff" fill-opacity=".7"/>
<rect x="720" y="318" width="190" height="12" rx="6" fill="#fff" fill-opacity=".35"/>
<rect x="720" y="342" width="210" height="12" rx="6" fill="#fff" fill-opacity=".35"/>
<rect x="720" y="430" width="120" height="44" rx="12" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".3"/>
<rect x="720" y="520" width="250" height="60" rx="30" fill="url(#g)"/>`;

const type = () => `
<path d="M330 620 L450 260 L570 620" fill="none" stroke="url(#g)" stroke-width="64" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M392 500 H508" fill="none" stroke="url(#g)" stroke-width="44" stroke-linecap="round"/>
<circle cx="760" cy="520" r="90" fill="none" stroke="url(#g)" stroke-width="52"/>
<path d="M850 420 V620" fill="none" stroke="url(#g)" stroke-width="52" stroke-linecap="round"/>
<rect x="260" y="700" width="680" height="10" rx="5" fill="#fff" fill-opacity=".25"/>
<rect x="260" y="732" width="520" height="10" rx="5" fill="#fff" fill-opacity=".15"/>
<circle cx="300" cy="170" r="16" fill="url(#g)"/><circle cx="350" cy="170" r="16" fill="#fff" fill-opacity=".8"/>
<circle cx="400" cy="170" r="16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`;

const growth = () => `
${glass(170, 170, 860, 560, 30)}
${[120, 170, 150, 240, 290, 350, 420]
  .map(
    (h, i) =>
      `<rect x="${240 + i * 110}" y="${690 - h}" width="64" height="${h}" rx="14" fill="${i >= 4 ? "url(#g)" : "#fff"}" fill-opacity="${i >= 4 ? 1 : 0.18}"/>`,
  )
  .join("")}
<path d="M270 560 C 380 520, 450 540, 560 470 S 760 380, 880 300 L 950 262" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 14"/>
<polygon points="965,250 930,252 953,284" fill="#fff"/>
<rect x="240" y="220" width="200" height="16" rx="8" fill="#fff" fill-opacity=".6"/>
<rect x="240" y="252" width="140" height="10" rx="5" fill="#fff" fill-opacity=".3"/>`;

const items = [
  { file: "orbit", a: "#6366f1", b: "#22d3ee", c: "#0b1020", art: dashboard },
  { file: "solace", a: "#f472b6", b: "#fb923c", c: "#1a0b17", art: phone },
  { file: "kinetic", a: "#a3e635", b: "#22c55e", c: "#0a140a", art: logo },
  { file: "aperture", a: "#f59e0b", b: "#ef4444", c: "#160d05", art: shop },
  { file: "helix", a: "#8b5cf6", b: "#ec4899", c: "#110a1f", art: type },
  { file: "northwind", a: "#38bdf8", b: "#818cf8", c: "#07111c", art: growth },
];

await mkdir(outDir, { recursive: true });

for (const item of items) {
  const svg = base(item, item.art(item));
  const file = path.join(outDir, `${item.file}.jpg`);
  await sharp(Buffer.from(svg)).jpeg({ quality: 84, mozjpeg: true }).toFile(file);
  console.log("wrote", path.relative(process.cwd(), file));
}
