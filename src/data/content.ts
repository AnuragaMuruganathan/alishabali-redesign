import type { ImageKey } from "@/components/Pic";

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#rooms", label: "Rooms" },
  { href: "#wellness", label: "Wellness" },
  { href: "#cafe", label: "Cafe" },
  { href: "#retreats", label: "Retreats" },
  { href: "#reviews", label: "Reviews" },
] as const;

export const CONTACT = {
  phone1: "+62 361 8477490",
  phone1Href: "tel:+623618477490",
  phone2: "+62 851 0080 1595",
  phone2Href: "tel:+6285100801595",
  whatsapp: "https://wa.me/6285100801595",
  email: "info@alishabali.com",
  address: "Jl. Pura Mertasari no. 27, Sunset Road Area, Kuta, Bali 80361, Indonesia",
  maps: "https://www.google.com/maps/search/?api=1&query=Al-Isha+Hotel+Jl.+Pura+Mertasari+27+Kuta+Bali",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3943.8285913762347!2d115.18444631433685!3d-8.707822091152906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd246cb7e3e01ad%3A0x991d0fa41829e148!2sAl+-+Isha+Hotel!5e0!3m2!1sen!2sid!4v1537002835903",
};

export const HERO_SLIDES: { name: ImageKey; alt: string; position?: string }[] = [
  { name: "hero-pool", alt: "Crystal-energized healing pool in the Al-Isha courtyard", position: "50% 55%" },
  { name: "hero-garden", alt: "Garden path and gate at Al-Isha Bali", position: "50% 60%" },
  { name: "hero-entrance", alt: "Ganesha statue at the entrance to L'Ayurveda", position: "50% 45%" },
];

export const RITUALS = [
  { time: "6:30 am", name: "Agni Hotra fire ceremony" },
  { time: "7:00 am", name: "Morning yoga" },
  { time: "Daily", name: "Karma yoga at One Earth School" },
];

export const ROOM_PHOTOS: { name: ImageKey; label: string; cls: string }[] = [
  { name: "room-twin-orange", label: "Superior twin, pool view", cls: "rooms__a" },
  { name: "room-double-blue", label: "Double room", cls: "rooms__b" },
  { name: "room-bath", label: "Private bathroom", cls: "rooms__c" },
  { name: "room-twin-yellow", label: "Twin room", cls: "rooms__d" },
];

export const RATES = [
  { k: "Superior twin, pool view", v: "35 USD" },
  { k: "Double or twin room", v: "30 USD" },
];

export const AMENITIES = [
  "Vegetarian breakfast",
  "Private bathroom",
  "Air conditioning",
  "Free WiFi",
  "Tea & coffee",
  "Towels & toiletries",
];

export const TREATMENTS: { name: string; note: string; img: ImageKey; position?: string; whole?: boolean }[] = [
  { name: "Abhyanga massage", note: "Warm-oil Ayurvedic full-body massage", img: "abhyanga", whole: true },
  { name: "Shirodhara", note: "Steady oil stream on the forehead to calm the mind", img: "shirodhara", whole: true },
  { name: "Karna Purana", note: "Gentle Ayurvedic ear therapy", img: "karna-purana", whole: true },
  { name: "Visit the centre", note: "L'Ayurveda sits right next door", img: "layurveda-gate", position: "50% 55%" },
];

export const WELLNESS_TILES: { name: ImageKey; label: string; cls: string; position?: string }[] = [
  { name: "therapy-room", label: "Therapy rooms", cls: "wellness__s1" },
  { name: "energy-reading", label: "Energy soul reading", cls: "wellness__s2" },
  { name: "waiting-room", label: "Waiting lounge", cls: "wellness__s3" },
  { name: "layurveda-shop", label: "Ayurveda shop", cls: "wellness__s4" },
];

export const DISH_ROWS: { items: { name: ImageKey; alt: string }[]; dur: number; reverse?: boolean }[] = [
  {
    dur: 70,
    items: [
      { name: "nasi-goreng", alt: "Nasi goreng Bandung" },
      { name: "mie-bakso", alt: "Mie bakso" },
      { name: "spaghetti-pesto", alt: "Spaghetti pesto" },
      { name: "tahu-bhinneka", alt: "Tahu Bhinneka" },
      { name: "mie-godhog", alt: "Mie godhog Jawa" },
      { name: "spaghetti-tom-yam", alt: "Spaghetti tom yam" },
      { name: "tempe-burger", alt: "Tempe burger" },
      { name: "spaghetti-aglio", alt: "Spaghetti aglio olio" },
    ],
  },
  {
    dur: 62,
    reverse: true,
    items: [
      { name: "chai-tea", alt: "Chai tea" },
      { name: "anahata-juice", alt: "Anahata juice" },
      { name: "coco-cooler", alt: "Coco cooler" },
      { name: "svadhisthana-juice", alt: "Svadhisthana juice" },
      { name: "summer-juice", alt: "Summer juice" },
      { name: "mystic-rose", alt: "Mystic rose" },
      { name: "salted-lassie", alt: "Salted lassie" },
      { name: "sarasvatea", alt: "Sarasvatea" },
    ],
  },
  {
    dur: 74,
    items: [
      { name: "french-toast", alt: "French toast" },
      { name: "scrambled-eggs", alt: "Indian scrambled eggs" },
      { name: "chef", alt: "The Al-Isha cafe kitchen" },
      { name: "chai-masala", alt: "Chai masala" },
      { name: "welcome-drink", alt: "Welcome drink" },
      { name: "crepe", alt: "Crepe with sunny side up" },
      { name: "sarasvatea-tall", alt: "Sarasvatea herbal drink" },
    ],
  },
];

export const BREAKFAST = [
  "Fried rice or noodles",
  "Indian scrambled eggs",
  "Crepe & sunny side up",
  "Toast with jam",
  "French toast or pancake",
];

export const RETREATS: {
  id: string;
  name: string;
  sub: string;
  price: string;
  note: string;
  img: ImageKey;
  position?: string;
  includes: string[];
}[] = [
  {
    id: "letting-go",
    name: "Letting go of the past",
    sub: "Release old patterns and step into the future you deserve.",
    price: "469 USD",
    note: "Includes 3 vegetarian meals a day and airport pick-up.",
    img: "corridor",
    position: "50% 60%",
    includes: [
      "Past life regression",
      "Liberating karmic bindings",
      "Meditation for stress (3x)",
      "Fire purification therapy (2x)",
      "Ayurveda assessment",
      "Morning yoga (2x)",
    ],
  },
  {
    id: "rasayana",
    name: "Rasayana",
    sub: "A retreat to rejuvenate and rediscover yourself.",
    price: "397 USD",
    note: "Includes daily vegetarian meals and airport pick-up.",
    img: "pool-view",
    position: "50% 60%",
    includes: [
      "Ayurveda massage (3x)",
      "Meditation for stress (3x)",
      "Ayur yoga (2x)",
      "Neo crystal & sound therapy",
      "Ananda Divya Aushadh",
      "Fire purification therapy (2x)",
    ],
  },
  {
    id: "insomnia",
    name: "Bye-bye insomnia",
    sub: "Sleep well and wake up fresh, naturally.",
    price: "445 USD",
    note: "Includes Ayurvedic remedies and vegetarian meals.",
    img: "bamboo",
    position: "50% 55%",
    includes: [
      "Shirodhara (2x)",
      "Abhyanga + Pinda Swedana",
      "Reiki (Ananda Divya Aushadh)",
      "Aura cleansing",
      "Pranayama & morning yoga",
      "Agni Hotra at sunrise",
    ],
  },
];

export const REVIEWS = [
  {
    title: "Peaceful and comforting",
    text: "Super cosy room, very good vegetarian food and Ayurvedic drinks, and massage right there. I left with a peaceful feeling.",
    name: "Charles, Indonesia",
  },
  {
    title: "Relaxing and energizing",
    text: "I came for a short stay and a massage, then found yoga, meditation, the Secret Garden and the fire ceremony. Relaxed and energized!",
    name: "Aiu Haryadi, Indonesia",
  },
  {
    title: "Peaceful and quiet",
    text: "My second stay, and once again great. The staff are amazing, the massage is one of the best, and I love the morning fire ceremony.",
    name: "Victoria, Canada",
  },
  {
    title: "Friendly and familiar vibes",
    text: "Pleasant, comfy and cozy. I could rest well here, even better than my own house. May Al-Isha be prosperous!",
    name: "Antonius Yudawastu, Indonesia",
  },
];
