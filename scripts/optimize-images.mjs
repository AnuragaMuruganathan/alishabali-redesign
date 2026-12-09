// Resizes and compresses the original Al-Isha photos into public/img as WebP.
// Usage: node scripts/optimize-images.mjs <source-dir> [<source-dir> ...]
// Sources stay outside the repo; only the small WebP files ship to Vercel.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dirs = process.argv.slice(2);
if (!dirs.length) {
  console.error('Usage: node scripts/optimize-images.mjs <source-dir> [...]');
  process.exit(2);
}
const find = (file) => {
  for (const d of dirs) {
    const p = path.join(d, file);
    if (fs.existsSync(p)) return p;
  }
  throw new Error(`Missing source ${file}`);
};

// name: [source file, max width for desktop, mobile copy width (true = 800)]
const JOBS = {
  'hero-pool': ['BOLA1898-HDR.jpg', 1400, true],
  'hero-garden': ['BOLA2069.jpg', 1400, true],
  'hero-entrance': ['BOLA1922-HDR.jpg', 1400, true],
  door: ['BOLA1712.jpg', 1200, true],
  'pool-view': ['Amethyst-101-view.jpg', 1400, true],
  bamboo: ['BOLA1991.jpg', 1400, true],
  corridor: ['BOLA2028-HDR-1.jpg', 1400, true],
  'layurveda-gate': ['Pintu-masuk-LAyurveda-resize.jpg', 1400, true],
  abhyanga: ['Abhyanga-1.jpg', 1600, true],
  shirodhara: ['Shirodhara.jpg', 1600, true],
  'karna-purana': ['Karna-Purana.jpg', 1600, true],
  'sign': ['Gerbang-samping.jpg', 600, 420],
  'exterior': ['alIshabali.jpg', 600, 420],
  'guest-room': ['la22.jpg', 600, 420],
  'pool-small': ['BOLA1838-HDR.jpg', 600, 420],
  'garden': ['BOLA1882-HDR.jpg', 600, 420],
  'room-twin-orange': ['BOLA8876.jpg', 600, 420],
  'room-double-blue': ['BOLA8859.jpg', 600, 420],
  'room-bath': ['BOLA8888.jpg', 600, 420],
  'room-twin-yellow': ['BOLA8923.jpg', 600, 420],
  'therapy-room': ['Therapy-Room.jpg', 600, 420],
  'waiting-room': ['Waiting-Room.jpg', 600, 420],
  'layurveda-shop': ['L_Ayurveda-Shop.jpg', 600, 420],
  'welcome-drink': ['Welcome-Drink.jpg', 600, 420],
  'chef': ['BOLA2188.jpg', 600, 420],
  'yoga': ['therapy3.jpg', 600, 420],
  'energy-reading': ['therapy5.jpg', 600, 420],
  'tripadvisor': ['layurtripAdvisor-3.jpg', 954],
  'chai-masala': ['Chai-Masala.jpeg', 960],
  'scrambled-eggs': ['Indian-Scramble-Egg.jpeg', 900],
  'sarasvatea-tall': ['Sarasvatea.jpeg', 600, 420],
  'crepe': ['cafe2.jpg', 600, 420],
  'nasi-goreng': ['nasi-goreng-bandung.jpg', 300],
  'mie-bakso': ['mie-bakso.jpg', 300],
  'mie-godhog': ['mie-godhog.jpg', 300],
  'spaghetti-pesto': ['spaghetti-pesto.jpg', 300],
  'spaghetti-tom-yam': ['spaghetti-tom-yam.jpg', 300],
  'spaghetti-aglio': ['spaghetti-aglio-olio.jpg', 300],
  'tahu-bhinneka': ['tahu-bhinneka.jpg', 300],
  'tempe-burger': ['tempe-burger.jpg', 300],
  'french-toast': ['french-toast.jpg', 300],
  'scrambled-small': ['indian-scrambled-egg.jpg', 300],
  'anahata-juice': ['anahata-juice.jpg', 300],
  'svadhisthana-juice': ['svadhisthana-juice.jpg', 300],
  'sarasvatea': ['sarasvatea.jpg', 300],
  'mystic-rose': ['mystic-rose.jpg', 300],
  'summer-juice': ['summer-juice.jpg', 300],
  'coco-cooler': ['coco-cooler.jpg', 300],
  'chai-tea': ['chai-tea.jpg', 300],
  'salted-lassie': ['lassie.jpg', 300],
};

const out = path.resolve('public/img');
fs.mkdirSync(out, { recursive: true });
const manifest = {};
let total = 0;

for (const [name, [file, maxW, mobile]] of Object.entries(JOBS)) {
  const src = find(file);
  const meta = await sharp(src).metadata();
  const w = Math.min(maxW, meta.width);
  const big = await sharp(src).rotate().resize({ width: w, withoutEnlargement: true })
    .webp({ quality: w > 1000 ? 62 : 76, effort: 6 }).toFile(path.join(out, `${name}.webp`));
  total += big.size;
  const entry = { src: `/img/${name}.webp`, w: big.width, h: big.height };
  // Edge colour, used as a backdrop when a photo is shown whole (object-fit: contain)
  const edge = await sharp(src).rotate().resize(48, 36, { fit: 'fill' }).extract({ left: 0, top: 0, width: 4, height: 36 }).stats();
  const hex = (v) => Math.round(v).toString(16).padStart(2, '0');
  entry.bg = `#${hex(edge.channels[0].mean)}${hex(edge.channels[1].mean)}${hex(edge.channels[2].mean)}`;
  if (mobile) {
    const mw = mobile === true ? 800 : mobile;
    const m = await sharp(src).rotate().resize({ width: mw })
      .webp({ quality: 70, effort: 6 }).toFile(path.join(out, `${name}-m.webp`));
    total += m.size;
    entry.mobile = `/img/${name}-m.webp`;
  }
  manifest[name] = entry;
  console.log(name.padEnd(20), `${big.width}x${big.height}`, `${Math.round(big.size / 1024)} KB`);
}

fs.writeFileSync('src/data/images.json', JSON.stringify(manifest, null, 2));
console.log(`\n${Object.keys(manifest).length} images, ${(total / 1024 / 1024).toFixed(2)} MB total`);
