import type { Figure } from "./types";

/**
 * Everything on "Outside work" (/about/beyond). All of it is editable here.
 * Items with a `src` that doesn't exist yet show as photo slots on local/preview builds and
 * as a small illustration (never an empty box) on the live site.
 */

export const eagle = {
  line: "An eagle of excellence, always becoming.",
  body: [
    "The eagle reminds me of who I am working to become: someone with clear vision, who can see the whole picture, who cares about the people the work is for, and who acts with purpose.",
    "It also reminds me that excellence is never finished. I keep learning, and when something doesn’t work, I begin again.",
  ],
  verse: {
    text: "But those who hope in the LORD will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    cite: "Isaiah 40:31",
    translation: "NIV",
  },
};

export type Artwork = Figure & { title: string; note: string; visibility: "public" | "slot" };

/** The art collection: painting, sketching, and design. Slots stay off the live site. */
export const artworks: Artwork[] = [
  {
    title: "Blake Quarterly cover",
    note: "Summer 2025 cover of Blake/An Illustrated Quarterly. The artwork is William Blake’s; the layout and type are mine.",
    src: "/images/blake-cover.jpg",
    alt: "Cover of Blake/An Illustrated Quarterly, Summer 2025, with a William Blake illustration",
    fit: "contain",
    tag: "My work",
    visibility: "public",
  },
  {
    title: "Bald eagle",
    note: "Pencil first, then paint, all in one day. January 2025.",
    src: "/images/beyond/eagle-4.jpg",
    alt: "Painting of a bald eagle’s head in profile, with a white feathered head and golden beak",
    fit: "contain",
    tag: "My work",
    visibility: "public",
  },
  {
    title: "A hand, the water, and a face below",
    note: "Painted in November 2023.",
    src: "/images/beyond/painting-1.jpg",
    alt: "Sonia holding a large painting of a hand reaching toward blue water, with a red face beneath the surface",
    fit: "contain",
    tag: "My work",
    visibility: "public",
  },
  {
    title: "Waterfall",
    note: "Painted outdoors, August 2025.",
    src: "/images/beyond/painting-2.jpg",
    alt: "Small painting of a blue waterfall on a picnic table, surrounded by brushes and paint tubes",
    fit: "contain",
    tag: "My work",
    visibility: "public",
  },
];

/** The eagle painting, step by step. Shown beside the eagle reflection. */
export const eagleSteps: Figure[] = [
  { src: "/images/beyond/eagle-1.jpg", alt: "Pencil outline of an eagle’s head, with Sonia’s hand drawing the eye", caption: "First lines" },
  { src: "/images/beyond/eagle-2.jpg", alt: "Pencil shading on the eagle’s eye and beak", caption: "Eye and beak" },
  { src: "/images/beyond/eagle-3.jpg", alt: "The eagle’s head painted black, with a golden beak", caption: "Dark before light" },
  { src: "/images/beyond/eagle-4.jpg", alt: "The finished eagle with a white feathered head", caption: "Finished" },
];

/** A small photo album. Add a photo to public/images/beyond and a line here. */
export const album: Figure[] = [
  { src: "/images/techgirls-badge.jpg", alt: "Sonia’s TechGirls 2023 name badge, with the word Rwanda", caption: "TechGirls, summer 2023." },
  { src: "/images/eac-arusha-2023.jpg", alt: "Sonia in school uniform holding her certificate, on stage with East African leaders and another winner", caption: "The East African Community essay prize, Arusha, November 2023.", pos: "62% 50%" },
  { src: "/images/beyond/lookout.jpg", alt: "Sonia looking over green plains through binoculars", caption: "The view from that same trip.", pos: "50% 35%" },
  { src: "/images/beyond/graduation.jpg", alt: "Sonia from behind in a green graduation gown, arms wide open", caption: "Graduation, June 2024.", pos: "50% 30%" },
  { src: "/images/beyond/snow.jpg", alt: "Sonia smiling in pink earmuffs in front of snowy trees", caption: "First winter in the U.S., December 2024.", pos: "50% 40%" },
  { src: "/images/beyond/cape.jpg", alt: "Sonia from behind, holding open a blue cape with a yellow R in front of Rush Rhees Library", caption: "A cape and a campus, April 2025.", pos: "50% 45%" },
  { src: "/images/beyond/painting-1-wip.jpg", alt: "Sonia leaning over a painting with a fine brush", caption: "Painting, November 2023.", pos: "50% 35%" },
  { src: "/images/meliora-weekend-2025.jpg", alt: "Sonia holding a lit candle at an evening Meliora Weekend event", caption: "Meliora Weekend, September 2025.", pos: "50% 25%" },
];

/** Rowing, Taekwondo, and dance: annotated photographs, each with Sonia’s own words. */
export const movement: { id: string; label: string; line?: string; hue: "rose" | "lav" | "sky"; figure: Figure }[] = [
  {
    id: "rowing",
    label: "Rowing",
    line: "I joined Rochester’s women’s rowing team as a novice. Early practices have become a different way to start my day, learning something new alongside a crew. I’m still building strength and technique, and I enjoy having a challenge that takes me outside the classroom.",
    hue: "sky",
    figure: { src: "/images/beyond/rowing.jpg", alt: "Sonia rowing", want: "A rowing photo: on the water, the boathouse, or with your crew." },
  },
  {
    id: "taekwondo",
    label: "Taekwondo",
    line: "I started Taekwondo at Gashora Girls Academy and continued at Rochester. I enjoy having something to work on that asks for a different kind of focus: paying attention to my stance, repeating a movement, and improving it through practice.",
    hue: "rose",
    figure: { src: "/images/beyond/taekwondo.jpg", alt: "Sonia at Taekwondo practice", want: "A Taekwondo photo." },
  },
  {
    id: "dance",
    label: "Dance and Rwandan culture",
    line: "Being Rwandan is part of how I express myself, including through dance. I love the grace of Rwandan dance and the energy of Afrobeat. They give a different side of me room to show up, beyond classes, projects, and the responsibilities I take on.",
    hue: "lav",
    figure: { src: "/images/beyond/dance.jpg", alt: "Sonia dancing", want: "A dance photo, ideally Rwandan dance or a cultural event." },
  },
];

/** Singing and faith. */
export const music = {
  line: "I sing in my church choir, where I also serve as a deaconess.",
  figure: { src: "/images/beyond/choir.jpg", alt: "Sonia singing with her church choir", want: "A choir photo, with the choir’s permission." } as Figure,
};

/** Words: writing and speaking. Leave `reading` empty until you choose what to share. */
export const words = {
  writing: "Essays took me further than I expected. One brought me to Arusha for the East African Community essay prize; another earned a Gold Award in the Queen’s Commonwealth Essay Competition. These days, most of my writing is grant proposals and technical reports.",
  speaking: [
    { when: "2022", text: "Named “Miss Creativity” for the most creative speech at an inter-club competition, with the Gashora Girls Academy Gavel Club." },
    { when: "2023", text: "Gave the TechGirls information session at Gashora Girls Academy, two months after the exchange." },
    { when: "2026", text: "Presented the problem and market slides in MarketBite’s Heist Hackathon pitch." },
  ],
  speakingFigure: { src: "/images/techgirls-info-session.jpg", alt: "Sonia speaking to a room of students at Gashora Girls Academy", caption: "TechGirls information session, Gashora, October 2023.", tag: "Event", pos: "60% 40%" } as Figure,
  reading: [] as { title: string; author: string; note?: string }[],
};

/** Service. Historical items stay historical; add Shoes For Love and SOS tutoring once described. */
export const service: { when: string; text: string; href?: string }[] = [
  { when: "2023", text: "Water-education workshops in Gashora through my TechGirls Community Action Project, reaching 300+ residents.", href: "/work/techgirls-community-action-project" },
  { when: "2024 –", text: "College-access mentoring for high school students in Rwanda with NextGen4All." },
  { when: "2025 –", text: "Math and science tutoring at the Boys & Girls Club of Rochester, and mentoring new international students." },
  { when: "2026 –", text: "Founding SAquaSolve Rwanda, including its Youth Ambassador program.", href: "/work/saquasolve-rwanda" },
];
/** A few favorites: ordinary things Sonia enjoys, in her words. */
export const favorites: { id: string; title: string; text: string; icon: "chef" | "film" | "music" | "home" }[] = [
  { id: "cooking", title: "Cooking", text: "I love cooking and consider myself a chef at heart. After school, I’d like to start a cooking YouTube channel. For now, that’s an idea for later.", icon: "chef" },
  { id: "screen", title: "Films and shows", text: "Lupin is a favorite. I enjoy heist stories, science fiction, stories about AI, thrillers, and stories based on real life, and I love Disney and Marvel.", icon: "film" },
  { id: "music", title: "Music", text: "Tyla, Rema, Sade, and Michael Jackson, along with older R&B, older Afrobeat, and Rwandan music.", icon: "music" },
  { id: "people", title: "Friends and family", text: "I love laughing and talking with friends and family, and telling stories about growing up in Rwanda and boarding school. I love calling home. My family means a great deal to me.", icon: "home" },
];

/** An example day: not a fixed routine. Edit freely. */
export const day: { when: string; title: string; body: string; icon: "sunrise" | "book" | "laptop" | "wrench" | "moon" }[] = [
  { when: "Early", title: "Rowing practice", body: "On the water with my crew before the day fills up.", icon: "sunrise" },
  { when: "Morning", title: "Engineering classes", body: "Mechanics, design, and the problem sets that come with them.", icon: "book" },
  { when: "Afternoon", title: "IT Center shift", body: "Helping students and staff fix what’s broken, and logging it in Jira.", icon: "laptop" },
  { when: "Evening", title: "Building", body: "SAquaSolve planning, CubeSat frame models, or an engineering assignment due that week.", icon: "wrench" },
  { when: "Night", title: "Recharge", body: "Choir practice, a painting, or a call home.", icon: "moon" },
];
