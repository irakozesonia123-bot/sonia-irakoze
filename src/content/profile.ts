import type { Education, NavItem, SkillGroup } from "./types";

export const profile = {
  name: "Sonia Irakoze",
  pronouns: "she/her",
  program: "Mechanical Engineering",
  school: "University of Rochester",
  classOf: "Class of 2029",
  /** Short line above the name on the homepage */
  tagline: "Engineer. Builder. Entrepreneur. Problem-solver.",
  headline: "I turn ideas into things that work, and bring people together to make them happen.",
  intro:
    "I grew up in Kigali and went to school beside a lake our neighbors drank from, even though it wasn’t safe. That is where I started asking what it takes to fix something properly. Since then I’ve designed glider wings, worked on bridge data, built a tool for a state agency, co-founded a startup and founded a water organization. I study mechanical engineering at the University of Rochester. The thread through all of it is simple: find what isn’t working, and build something better with the people it’s for.",
  /** Four lines under the intro, each linked to proof */
  strengths: [
    { lead: "I design and test.", text: "Glider structures, satellite frames, a 52-meter truss.", href: "/work?filter=Engineering" },
    { lead: "I build with software and AI.", text: "CDOT Compass, a Headquarters Division winner.", href: "/work/cdot-compass" },
    { lead: "I start things.", text: "SAquaSolve Rwanda and UniBooth, both grant-funded.", href: "/work?filter=Business+%26+Operations" },
    { lead: "I bring people in.", text: "Donors, engineers, students, and 53 workshop participants in Gashora.", href: "/work/ugandan-water-project" },
  ],
  location: "Rochester, NY",
  origin: "Kigali, Rwanda",
  lookingFor:
    "I’m open to all of it: full-time roles, internships, fellowships, research, partnerships, speaking and new ideas. Engineering, technology, operations or social ventures, in Rwanda or anywhere else.",
  email: "irakozesonia123@gmail.com",
  links: {
    github: "https://github.com/irakozesonia123-bot",
    linkedin: "https://www.linkedin.com/in/irakoze-sonia",
    resume: "/resume/Sonia_Irakoze_Resume.pdf",
    saquasolve: "https://www.saquasolverwanda.org",
  },
  headshot: { src: "/images/portrait-large.jpg", alt: "Sonia Irakoze in a pink blazer, smiling" },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sonia-irakoze.vercel.app",
  /** Other ordering of the name, used in structured data and search descriptions. */
  altName: "Irakoze Sonia",
  seoDescription:
    "Sonia Irakoze (Irakoze Sonia) is a mechanical engineering student at the University of Rochester, from Kigali, Rwanda. Engineer, builder and entrepreneur: founder of SAquaSolve Rwanda, co-founder of UniBooth, and builder of CDOT Compass.",
};

export const nav: NavItem[] = [
  { href: "/work", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const education: Education[] = [
  {
    school: "University of Rochester",
    credential: "B.S. Mechanical Engineering, Hajim School of Engineering & Applied Sciences",
    location: "Rochester, NY",
    start: "Aug 2024",
    end: "Expected 2029",
    notes: [
      "Alan & Jane Handler Endowed Scholar (awarded to about 1% of incoming class)",
      "Kearns Scholar, David T. Kearns Center",
      "Dean’s List, Fall 2024",
    ],
    coursework: ["Thermodynamics", "Engineering Mechanics", "Mechanical Fabrication", "CAD & Engineering Drawing", "Electricity & Magnetism", "The Engineering of Bridges", "Intro to Computer Science (Java)", "Intro to Web Development"],
  },
  {
    school: "Gashora Girls Academy of Science and Technology",
    credential: "High school diploma, Physics, Chemistry & Mathematics",
    location: "Gashora, Bugesera, Rwanda",
    start: "Sep 2021",
    end: "Jul 2024",
    notes: ["Three years as a boarding student beside Lake Mirayi, where SAquaSolve began"],
  },
];

export const skills: SkillGroup[] = [
  { title: "Mechanical engineering & design", items: ["Structural analysis", "Buckling & deflection checks", "GD&T", "Engineering drawings", "Bridge plan reading"], seenIn: [{ label: "Timber truss", href: "/work/timber-truss-bridge" }, { label: "CDOT bridge work", href: "/work/cdot-bridge-asset-management" }] },
  { title: "CAD & simulation", items: ["Siemens NX", "Fusion 360", "OpenRoads Designer", "FEA", "MATLAB simulation", "Dr.Frame"], seenIn: [{ label: "Aero Design", href: "/work/aero-design" }, { label: "CubeSat", href: "/work/cubesat-structures" }, { label: "CDOT bridge work", href: "/work/cdot-bridge-asset-management" }] },
  { title: "Engineering data & programming", items: ["SQL (SSMS)", "SIMSA", "ProjectWise", "Python", "MATLAB", "JSON Schema", "TypeScript", "React", "Next.js", "Java", "Git", "Excel", "Jira", "AI workflow development", "Prompt engineering"], seenIn: [{ label: "CDOT bridge work", href: "/work/cdot-bridge-asset-management" }, { label: "CDOT Compass", href: "/work/cdot-compass" }, { label: "CropSight", href: "/work/cropsight-knowledge-base" }] },
  { title: "Fabrication & prototyping", items: ["Lathe", "Knee mill", "Drill press", "Sheet metal", "3D printing", "Laser cutting"], seenIn: [{ label: "Aero Design prototypes", href: "/work/aero-design" }] },
  { title: "Technical communication & project development", items: ["Technical reports", "Pre-feasibility studies", "Stakeholder workshops", "Adobe InDesign", "Illustrator", "Figma", "Canva"], seenIn: [{ label: "SAquaSolve", href: "/work/saquasolve-rwanda" }, { label: "Blake Quarterly cover", href: "/work/blake-quarterly-cover" }] },
  { title: "Business & operations", items: ["Operations strategy", "People management", "Organizational development", "Team training", "Strategic partnerships", "Fundraising", "Grant writing", "Budgeting & financial planning"], seenIn: [{ label: "SAquaSolve", href: "/work/saquasolve-rwanda" }, { label: "UniBooth", href: "/work/unibooth" }, { label: "Ugandan Water Project", href: "/work/ugandan-water-project" }] },
  { title: "Languages", items: ["Kinyarwanda (native)", "English (fluent)", "French (intermediate)"] },
];
