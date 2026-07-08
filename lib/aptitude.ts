import type { Career, CategoryTag } from "./types";
import { CAREERS } from "./careers";
import { getField } from "./fields";

/**
 * On-device career aptitude engine.
 *
 * The test measures a student across six work-style traits (a friendly take on
 * the RIASEC model), their interest areas, preferred subjects/stream and the
 * broad career categories that excite them. Every result is scored against the
 * real career dataset, so recommendations are always grounded in actual data —
 * no external API, fully private and instant.
 */

export type Trait =
  | "analyst"
  | "creator"
  | "helper"
  | "leader"
  | "builder"
  | "organiser";

export interface TraitMeta {
  id: Trait;
  label: string;
  icon: string;
  color: string;
  blurb: string;
}

export const TRAITS: TraitMeta[] = [
  { id: "analyst", label: "Analyst", icon: "🔬", color: "#3ce0e0", blurb: "You love logic, numbers and figuring out how things work." },
  { id: "creator", label: "Creator", icon: "🎨", color: "#ff5fa2", blurb: "You think in ideas, stories and design — you make things beautiful." },
  { id: "helper", label: "Helper", icon: "🤝", color: "#4ade80", blurb: "You care about people and feel great when you make lives better." },
  { id: "leader", label: "Leader", icon: "🚀", color: "#ffb454", blurb: "You're ambitious, persuasive and love turning ideas into action." },
  { id: "builder", label: "Builder", icon: "🛠️", color: "#7c6cff", blurb: "You like hands-on work — building, fixing and making things real." },
  { id: "organiser", label: "Organiser", icon: "📊", color: "#5b8cff", blurb: "You're precise and structured — you bring order to complexity." },
];

export const TRAIT_MAP: Record<Trait, TraitMeta> = TRAITS.reduce(
  (acc, t) => ((acc[t.id] = t), acc),
  {} as Record<Trait, TraitMeta>,
);

export type StreamKey = "pcm" | "pcb" | "commerce" | "humanities" | "any";

export const STREAM_LABEL: Record<StreamKey, string> = {
  pcm: "Science (PCM)",
  pcb: "Science (PCB)",
  commerce: "Commerce",
  humanities: "Humanities",
  any: "Any Stream",
};

export const STREAM_BLURB: Record<StreamKey, string> = {
  pcm: "Physics, Chemistry, Maths — the gateway to engineering, tech, space and hard science.",
  pcb: "Physics, Chemistry, Biology — the path into medicine, healthcare and life sciences.",
  commerce: "Accountancy, Economics, Business — finance, entrepreneurship, law and management.",
  humanities: "History, Political Science, Psychology — law, civil services, media and social science.",
  any: "You're flexible — several streams could take you where you want to go.",
};

interface AptitudeOption {
  label: string;
  emoji?: string;
  interests?: string[];
  traits?: Partial<Record<Trait, number>>;
  categories?: CategoryTag[];
  streams?: Partial<Record<StreamKey, number>>;
}

export interface AptitudeQuestion {
  id: string;
  section: string;
  prompt: string;
  helper?: string;
  multi?: boolean;
  options: AptitudeOption[];
}

/**
 * 15 carefully weighted questions across four sections. Each option nudges the
 * student's interest, trait, category and stream profile.
 */
export const QUESTIONS: AptitudeQuestion[] = [
  {
    id: "subjects",
    section: "What you enjoy",
    prompt: "Which school subjects do you genuinely enjoy?",
    helper: "Pick all that feel like fun, not a chore.",
    multi: true,
    options: [
      { label: "Mathematics", emoji: "➗", interests: ["maths"], traits: { analyst: 2, organiser: 1 }, streams: { pcm: 2, commerce: 1 } },
      { label: "Accountancy & Business", emoji: "📒", interests: ["business", "commerce", "money"], traits: { organiser: 2, leader: 1 }, categories: ["Commerce", "Business"], streams: { commerce: 3 } },
      { label: "Economics", emoji: "📈", interests: ["economics", "commerce", "data"], traits: { analyst: 2, organiser: 1 }, categories: ["Commerce"], streams: { commerce: 2, humanities: 1 } },
      { label: "Physics", emoji: "🧲", interests: ["physics", "problem solving"], traits: { analyst: 2, builder: 1 }, streams: { pcm: 3 } },
      { label: "Biology", emoji: "🧬", interests: ["biology", "science"], traits: { analyst: 1, helper: 1 }, categories: ["Science", "Healthcare"], streams: { pcb: 3 } },
      { label: "Computer Science", emoji: "💻", interests: ["coding", "technology"], traits: { builder: 2, analyst: 1 }, categories: ["Technology"], streams: { pcm: 2 } },
      { label: "Art & Design", emoji: "🎨", interests: ["art", "creativity", "design"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "English & Literature", emoji: "📖", interests: ["reading", "storytelling", "communication"], traits: { creator: 1, helper: 1 }, categories: ["Humanities"], streams: { humanities: 2 } },
      { label: "History & Civics", emoji: "🏛️", interests: ["politics", "public service", "current affairs"], traits: { helper: 1, leader: 1 }, categories: ["Humanities", "Government"], streams: { humanities: 3 } },
    ],
  },
  {
    id: "weekend",
    section: "What you enjoy",
    prompt: "It's a free weekend. What sounds most fun?",
    options: [
      { label: "Cracking a tricky puzzle or brain-teaser", emoji: "🧩", interests: ["problem solving", "maths"], traits: { analyst: 3 } },
      { label: "Starting a small business or side hustle", emoji: "💡", interests: ["business", "money", "commerce"], traits: { leader: 3 }, categories: ["Business", "Commerce"] },
      { label: "Drawing, editing or making something creative", emoji: "🎬", interests: ["creativity", "art", "storytelling"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "Volunteering or helping someone out", emoji: "🤝", interests: ["helping people", "care"], traits: { helper: 3 }, categories: ["Healthcare", "Humanities"] },
      { label: "Building, fixing or coding a project", emoji: "🛠️", interests: ["building things", "coding", "technology"], traits: { builder: 3 }, categories: ["Technology"] },
    ],
  },
  {
    id: "motivation",
    section: "What drives you",
    prompt: "What matters most to you in a future career?",
    options: [
      { label: "Earning really well", emoji: "💰", interests: ["money", "high-paying"], traits: { leader: 2, organiser: 1 }, categories: ["Commerce", "Business"] },
      { label: "Making a real difference to people", emoji: "❤️", interests: ["helping people", "public service"], traits: { helper: 3 }, categories: ["Healthcare", "Humanities"] },
      { label: "Freedom to create and express myself", emoji: "✨", interests: ["creativity", "art"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "Solving hard, important problems", emoji: "🧠", interests: ["problem solving", "research"], traits: { analyst: 3 }, categories: ["Research", "Science"] },
      { label: "Building or leading something of my own", emoji: "🚀", interests: ["business", "leadership", "building things"], traits: { leader: 3, builder: 1 }, categories: ["Business", "Commerce"] },
    ],
  },
  {
    id: "numbers",
    section: "What drives you",
    prompt: "How do you feel about working with numbers and data?",
    options: [
      { label: "Love it — numbers just click for me", emoji: "🔢", interests: ["maths", "data", "commerce"], traits: { analyst: 2, organiser: 2 }, categories: ["Commerce"], streams: { commerce: 1, pcm: 1 } },
      { label: "Comfortable, especially for money & business", emoji: "📊", interests: ["money", "business", "commerce"], traits: { organiser: 2, leader: 1 }, categories: ["Commerce", "Business"], streams: { commerce: 2 } },
      { label: "I prefer words, people or ideas", emoji: "💬", interests: ["communication", "storytelling", "helping people"], traits: { creator: 1, helper: 1 }, categories: ["Humanities", "Creative"], streams: { humanities: 1 } },
      { label: "Only if it helps me build something", emoji: "⚙️", interests: ["building things", "coding"], traits: { builder: 2 }, categories: ["Technology"] },
    ],
  },
  {
    id: "environment",
    section: "How you work",
    prompt: "Where can you picture yourself thriving?",
    options: [
      { label: "A buzzing office, deals and meetings", emoji: "🏢", interests: ["business", "money", "commerce"], traits: { leader: 2, organiser: 1 }, categories: ["Business", "Commerce"] },
      { label: "A lab or research centre", emoji: "🔬", interests: ["research", "science"], traits: { analyst: 3 }, categories: ["Science", "Research"] },
      { label: "A studio or creative space", emoji: "🎨", interests: ["creativity", "design"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "Out in the field, with people", emoji: "🌍", interests: ["helping people", "public service"], traits: { helper: 2, leader: 1 }, categories: ["Government", "Healthcare"] },
      { label: "A hospital or clinic", emoji: "🩺", interests: ["healthcare", "helping people", "biology"], traits: { helper: 3 }, categories: ["Healthcare"], streams: { pcb: 2 } },
    ],
  },
  {
    id: "teamwork",
    section: "How you work",
    prompt: "In a group project, which role do you naturally take?",
    options: [
      { label: "The leader who rallies everyone", emoji: "🧭", interests: ["leadership", "business"], traits: { leader: 3 }, categories: ["Business", "Commerce"] },
      { label: "The planner who organises the work", emoji: "🗂️", interests: ["planning", "commerce"], traits: { organiser: 3 }, categories: ["Commerce"] },
      { label: "The ideas person full of creativity", emoji: "💡", interests: ["creativity", "storytelling"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "The one who does the deep research", emoji: "🔍", interests: ["research", "analysis"], traits: { analyst: 3 }, categories: ["Research"] },
      { label: "The one who keeps everyone happy", emoji: "🫶", interests: ["helping people", "communication"], traits: { helper: 3 }, categories: ["Humanities"] },
    ],
  },
  {
    id: "risk",
    section: "How you work",
    prompt: "How do you feel about risk and uncertainty?",
    options: [
      { label: "Bring it on — big risks, big rewards", emoji: "🎲", interests: ["risk", "business", "markets", "high-paying"], traits: { leader: 3 }, categories: ["Business", "Commerce"] },
      { label: "Calculated risks, backed by data", emoji: "📉", interests: ["analysis", "data", "commerce"], traits: { analyst: 2, organiser: 2 }, categories: ["Commerce"] },
      { label: "I prefer stability and security", emoji: "🛡️", interests: ["public service", "commerce"], traits: { organiser: 2, helper: 1 }, categories: ["Government", "Commerce"] },
      { label: "Depends — as long as I'm creating", emoji: "🎨", interests: ["creativity"], traits: { creator: 2 }, categories: ["Creative"] },
    ],
  },
  {
    id: "challenge",
    section: "What excites you",
    prompt: "Which real-world challenge would you love to take on?",
    options: [
      { label: "Growing a company or brand", emoji: "📈", interests: ["business", "commerce", "money", "strategy"], traits: { leader: 3, organiser: 1 }, categories: ["Business", "Commerce"] },
      { label: "Managing money, markets and risk", emoji: "💹", interests: ["money", "markets", "commerce", "maths"], traits: { organiser: 2, analyst: 2 }, categories: ["Commerce"], streams: { commerce: 2 } },
      { label: "Curing a disease or saving lives", emoji: "🧬", interests: ["healthcare", "biology", "science"], traits: { helper: 2, analyst: 2 }, categories: ["Healthcare", "Science"], streams: { pcb: 2 } },
      { label: "Inventing new technology", emoji: "🤖", interests: ["technology", "coding", "ai"], traits: { builder: 2, analyst: 2 }, categories: ["Technology"], streams: { pcm: 2 } },
      { label: "Telling stories that move people", emoji: "🎥", interests: ["storytelling", "creativity", "media"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "Serving the country and society", emoji: "🇮🇳", interests: ["public service", "politics", "helping people"], traits: { helper: 2, leader: 2 }, categories: ["Government", "Humanities"], streams: { humanities: 1 } },
    ],
  },
  {
    id: "money-vs-meaning",
    section: "What excites you",
    prompt: "Reading the business news, what catches your eye?",
    options: [
      { label: "Startups raising huge funding", emoji: "🦄", interests: ["business", "risk", "commerce"], traits: { leader: 3 }, categories: ["Business", "Commerce"] },
      { label: "Stock markets and company results", emoji: "📊", interests: ["markets", "money", "commerce", "data"], traits: { analyst: 2, organiser: 2 }, categories: ["Commerce"], streams: { commerce: 2 } },
      { label: "New scientific breakthroughs", emoji: "🔭", interests: ["science", "research"], traits: { analyst: 3 }, categories: ["Science", "Research"] },
      { label: "Policies, elections and governance", emoji: "🏛️", interests: ["politics", "public service", "current affairs"], traits: { leader: 1, helper: 1 }, categories: ["Government", "Humanities"], streams: { humanities: 2 } },
      { label: "Design, brands and viral campaigns", emoji: "🎯", interests: ["creativity", "storytelling", "business"], traits: { creator: 2, leader: 1 }, categories: ["Creative", "Business"] },
    ],
  },
  {
    id: "skills",
    section: "Your strengths",
    prompt: "Which of these come easily to you?",
    helper: "Pick your genuine strengths.",
    multi: true,
    options: [
      { label: "Mental maths & logic", emoji: "🧮", interests: ["maths", "problem solving"], traits: { analyst: 2 } },
      { label: "Persuading & selling", emoji: "🗣️", interests: ["business", "communication", "commerce"], traits: { leader: 2 }, categories: ["Business", "Commerce"] },
      { label: "Organising & planning", emoji: "📅", interests: ["planning", "commerce"], traits: { organiser: 2 }, categories: ["Commerce"] },
      { label: "Drawing, writing or designing", emoji: "✏️", interests: ["art", "creativity", "storytelling"], traits: { creator: 2 }, categories: ["Creative"] },
      { label: "Understanding how people feel", emoji: "💗", interests: ["helping people", "human behaviour"], traits: { helper: 2 }, categories: ["Humanities", "Healthcare"] },
      { label: "Fixing and building things", emoji: "🔧", interests: ["building things", "technology"], traits: { builder: 2 }, categories: ["Technology"] },
    ],
  },
  {
    id: "detail",
    section: "Your strengths",
    prompt: "How careful are you with details and rules?",
    options: [
      { label: "Very — I spot every tiny error", emoji: "🔎", interests: ["analysis", "commerce"], traits: { organiser: 3 }, categories: ["Commerce"] },
      { label: "Careful when it really matters", emoji: "✅", interests: ["problem solving"], traits: { analyst: 2, organiser: 1 } },
      { label: "I focus on the big picture instead", emoji: "🖼️", interests: ["leadership", "creativity"], traits: { leader: 2, creator: 1 } },
      { label: "I'd rather improvise and create", emoji: "🌈", interests: ["creativity", "art"], traits: { creator: 3 }, categories: ["Creative"] },
    ],
  },
  {
    id: "pace",
    section: "Your strengths",
    prompt: "What kind of pace suits you best?",
    options: [
      { label: "Fast, high-energy and competitive", emoji: "⚡", interests: ["business", "markets", "risk"], traits: { leader: 3 }, categories: ["Business", "Commerce"] },
      { label: "Steady, deep and focused", emoji: "🧘", interests: ["research", "analysis"], traits: { analyst: 3 }, categories: ["Research", "Science"] },
      { label: "Varied — new people and places daily", emoji: "🌐", interests: ["helping people", "hospitality", "communication"], traits: { helper: 2, leader: 1 }, categories: ["Business", "Humanities"] },
      { label: "Flexible and independent", emoji: "🎐", interests: ["creativity", "building things"], traits: { creator: 2, builder: 1 }, categories: ["Creative"] },
    ],
  },
  {
    id: "future",
    section: "Your future",
    prompt: "Fast-forward 10 years. Which scene feels most 'you'?",
    options: [
      { label: "Running my own thriving company", emoji: "🏆", interests: ["business", "leadership", "commerce", "money"], traits: { leader: 3 }, categories: ["Business", "Commerce"] },
      { label: "A trusted finance or accounts expert", emoji: "💼", interests: ["money", "commerce", "business", "analysis"], traits: { organiser: 3, analyst: 1 }, categories: ["Commerce"], streams: { commerce: 3 } },
      { label: "A respected doctor or scientist", emoji: "🥼", interests: ["healthcare", "science", "research"], traits: { analyst: 2, helper: 1 }, categories: ["Healthcare", "Science"], streams: { pcb: 2 } },
      { label: "A celebrated artist or creator", emoji: "🌟", interests: ["creativity", "art", "storytelling"], traits: { creator: 3 }, categories: ["Creative"] },
      { label: "An engineer or tech innovator", emoji: "🛰️", interests: ["technology", "building things", "coding"], traits: { builder: 3, analyst: 1 }, categories: ["Technology"], streams: { pcm: 2 } },
      { label: "A leader serving the public", emoji: "🎖️", interests: ["public service", "politics", "helping people"], traits: { leader: 2, helper: 2 }, categories: ["Government", "Humanities"], streams: { humanities: 1 } },
    ],
  },
  {
    id: "learning",
    section: "Your future",
    prompt: "How do you prefer to learn something new?",
    options: [
      { label: "By analysing and understanding deeply", emoji: "📚", interests: ["research", "analysis"], traits: { analyst: 3 }, categories: ["Research", "Science"] },
      { label: "By doing real business or projects", emoji: "🤝", interests: ["business", "commerce", "building things"], traits: { leader: 2, builder: 1 }, categories: ["Commerce", "Business"] },
      { label: "By making and experimenting", emoji: "🧪", interests: ["building things", "creativity"], traits: { builder: 2, creator: 1 } },
      { label: "By discussing it with people", emoji: "💬", interests: ["communication", "helping people"], traits: { helper: 2 }, categories: ["Humanities"] },
    ],
  },
  {
    id: "club",
    section: "Your future",
    prompt: "Which school clubs would you join?",
    helper: "Pick any that appeal to you.",
    multi: true,
    options: [
      { label: "Business / Entrepreneurship cell", emoji: "💼", interests: ["business", "commerce", "leadership"], traits: { leader: 2 }, categories: ["Business", "Commerce"] },
      { label: "Finance / Investment club", emoji: "💹", interests: ["money", "markets", "commerce"], traits: { organiser: 2, analyst: 1 }, categories: ["Commerce"], streams: { commerce: 2 } },
      { label: "Debate / Model UN", emoji: "🎙️", interests: ["debate", "politics", "communication"], traits: { leader: 1, helper: 1 }, categories: ["Humanities", "Government"], streams: { humanities: 1 } },
      { label: "Science / Robotics club", emoji: "🤖", interests: ["science", "technology", "coding"], traits: { analyst: 1, builder: 2 }, categories: ["Science", "Technology"], streams: { pcm: 1 } },
      { label: "Art / Film / Music society", emoji: "🎭", interests: ["art", "creativity", "storytelling"], traits: { creator: 2 }, categories: ["Creative"] },
      { label: "Social service / NSS", emoji: "🌱", interests: ["helping people", "public service"], traits: { helper: 2 }, categories: ["Humanities", "Healthcare"] },
    ],
  },
];

export const TOTAL_QUESTIONS = QUESTIONS.length;

/** A user's answers: question id → selected option indexes. */
export type Answers = Record<string, number[]>;

export interface AptitudeResult {
  traitScores: { trait: TraitMeta; value: number }[]; // 0–100, sorted desc
  topTraits: TraitMeta[];
  stream: { key: StreamKey; label: string; blurb: string };
  streps: { key: StreamKey; label: string; value: number }[]; // stream strengths 0–100
  matches: CareerMatch[];
  topFields: { name: string; icon: string; count: number }[];
}

export interface CareerMatch {
  career: Career;
  match: number; // 0–100
  reasons: string[];
}

const STREAM_KEYS: StreamKey[] = ["pcm", "pcb", "commerce", "humanities", "any"];

function streamKeyOf(stream: Career["recommendedStream"]): StreamKey {
  switch (stream) {
    case "Science (PCM)":
    case "Science (PCMB)":
      return "pcm";
    case "Science (PCB)":
      return "pcb";
    case "Commerce":
      return "commerce";
    case "Humanities":
      return "humanities";
    default:
      return "any";
  }
}

/** Field-derived trait tendencies, used to align careers with the user. */
const FIELD_TRAITS: Record<string, Partial<Record<Trait, number>>> = {
  engineering: { builder: 3, analyst: 2 },
  medicine: { helper: 3, analyst: 2 },
  business: { leader: 3, organiser: 1 },
  law: { analyst: 2, leader: 2 },
  design: { creator: 3, builder: 1 },
  ai: { analyst: 3, builder: 2 },
  space: { analyst: 3, builder: 1 },
  finance: { organiser: 3, analyst: 2, leader: 1 },
  psychology: { helper: 3, analyst: 1 },
  architecture: { creator: 2, builder: 2 },
  sports: { builder: 2, leader: 1 },
  research: { analyst: 3, organiser: 1 },
  government: { leader: 2, helper: 2, organiser: 1 },
  education: { helper: 3, creator: 1 },
  media: { creator: 3, leader: 1 },
  entrepreneurship: { leader: 3, creator: 1, builder: 1 },
  environment: { analyst: 2, helper: 2 },
};

const CATEGORY_TRAITS: Partial<Record<CategoryTag, Partial<Record<Trait, number>>>> = {
  Commerce: { organiser: 2, leader: 1 },
  Business: { leader: 2, organiser: 1 },
  Creative: { creator: 2 },
  Technology: { builder: 2, analyst: 1 },
  Science: { analyst: 2 },
  Research: { analyst: 2 },
  Healthcare: { helper: 2 },
  Humanities: { helper: 1, creator: 1 },
  Government: { leader: 1, organiser: 1 },
};

function careerTraitVector(career: Career): Record<Trait, number> {
  const v: Record<Trait, number> = {
    analyst: 0, creator: 0, helper: 0, leader: 0, builder: 0, organiser: 0,
  };
  const base = FIELD_TRAITS[career.field] ?? {};
  for (const [t, w] of Object.entries(base)) v[t as Trait] += w ?? 0;
  for (const cat of career.categories) {
    const c = CATEGORY_TRAITS[cat] ?? {};
    for (const [t, w] of Object.entries(c)) v[t as Trait] += w ?? 0;
  }
  return v;
}

function normalise(vec: Record<string, number>): Record<string, number> {
  const max = Math.max(1, ...Object.values(vec));
  const out: Record<string, number> = {};
  for (const [k, val] of Object.entries(vec)) out[k] = Math.round((val / max) * 100);
  return out;
}

export function scoreAptitude(answers: Answers): AptitudeResult {
  const interestW: Record<string, number> = {};
  const traitW: Record<Trait, number> = {
    analyst: 0, creator: 0, helper: 0, leader: 0, builder: 0, organiser: 0,
  };
  const categoryW: Record<string, number> = {};
  const streamW: Record<StreamKey, number> = {
    pcm: 0, pcb: 0, commerce: 0, humanities: 0, any: 0,
  };

  for (const q of QUESTIONS) {
    const picks = answers[q.id] ?? [];
    for (const idx of picks) {
      const opt = q.options[idx];
      if (!opt) continue;
      for (const i of opt.interests ?? []) interestW[i] = (interestW[i] ?? 0) + 2;
      for (const [t, w] of Object.entries(opt.traits ?? {})) traitW[t as Trait] += w ?? 0;
      for (const c of opt.categories ?? []) categoryW[c] = (categoryW[c] ?? 0) + 1.5;
      for (const [s, w] of Object.entries(opt.streams ?? {})) streamW[s as StreamKey] += w ?? 0;
    }
  }

  // Normalised user trait vector (0–1) for alignment scoring.
  const traitMax = Math.max(1, ...Object.values(traitW));
  const traitUnit: Record<Trait, number> = { ...traitW };
  (Object.keys(traitUnit) as Trait[]).forEach((t) => (traitUnit[t] = traitW[t] / traitMax));

  const streamAvg =
    STREAM_KEYS.filter((k) => k !== "any").reduce((s, k) => s + streamW[k], 0) / 4;

  // Score every career.
  const raw = CAREERS.map((career) => {
    let score = 0;
    const matchedInterests: string[] = [];

    for (const i of career.interests) {
      if (interestW[i]) {
        score += interestW[i] * 1.6;
        matchedInterests.push(i);
      }
    }
    for (const c of career.categories) {
      if (categoryW[c]) score += categoryW[c] * 1.4;
    }

    const sk = streamKeyOf(career.recommendedStream);
    const streamScore = sk === "any" ? streamAvg : streamW[sk];
    score += streamScore * 1.3;

    // Trait alignment (dot product of unit vectors).
    const cv = careerTraitVector(career);
    const cvMax = Math.max(1, ...Object.values(cv));
    let align = 0;
    (Object.keys(cv) as Trait[]).forEach((t) => {
      align += (cv[t] / cvMax) * traitUnit[t];
    });
    score += align * 12;

    return { career, score, matchedInterests, sk };
  });

  const maxScore = Math.max(1, ...raw.map((r) => r.score));

  const matches: CareerMatch[] = raw
    .map((r) => {
      const match = Math.round(40 + (r.score / maxScore) * 59); // 40–99 range
      return {
        career: r.career,
        match: r.score <= 0 ? 0 : match,
        reasons: buildReasons(r.matchedInterests, traitW, r.sk, r.career),
      };
    })
    .filter((m) => m.match > 0)
    .sort((a, b) => b.match - a.match)
    .slice(0, 8);

  // Trait scores for the profile chart.
  const traitScoresNorm = normalise(traitW);
  const traitScores = TRAITS.map((t) => ({ trait: t, value: traitScoresNorm[t.id] ?? 0 })).sort(
    (a, b) => b.value - a.value,
  );
  const topTraits = traitScores.slice(0, 3).map((t) => t.trait);

  // Stream strengths + recommendation (ignore the neutral "any").
  const streamOnly: Record<string, number> = {
    pcm: streamW.pcm, pcb: streamW.pcb, commerce: streamW.commerce, humanities: streamW.humanities,
  };
  const streamNorm = normalise(streamOnly);
  const streps = (Object.keys(streamOnly) as StreamKey[])
    .map((k) => ({ key: k, label: STREAM_LABEL[k], value: streamNorm[k] ?? 0 }))
    .sort((a, b) => b.value - a.value);
  const bestStream = streps[0];
  const streamKey: StreamKey =
    bestStream && bestStream.value > 0 && bestStream.value - (streps[1]?.value ?? 0) >= 0
      ? bestStream.key
      : "any";
  const stream = { key: streamKey, label: STREAM_LABEL[streamKey], blurb: STREAM_BLURB[streamKey] };

  // Top fields among the matches.
  const fieldCounts: Record<string, { name: string; icon: string; count: number }> = {};
  for (const m of matches) {
    const f = getField(m.career.field);
    if (!fieldCounts[f.id]) fieldCounts[f.id] = { name: f.name, icon: f.icon, count: 0 };
    fieldCounts[f.id].count += 1;
  }
  const topFields = Object.values(fieldCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  return { traitScores, topTraits, stream, streps, matches, topFields };
}

function buildReasons(
  matchedInterests: string[],
  traitW: Record<Trait, number>,
  sk: StreamKey,
  career: Career,
): string[] {
  const reasons: string[] = [];

  if (matchedInterests.length) {
    const top = matchedInterests.slice(0, 2).join(" & ");
    reasons.push(`fits your interest in ${top}`);
  }

  const topTrait = (Object.entries(traitW).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "") as Trait;
  if (topTrait && traitW[topTrait] > 0) {
    const cv = careerTraitVector(career);
    if (cv[topTrait] > 0) reasons.push(`plays to your ${TRAIT_MAP[topTrait].label} strength`);
  }

  if (sk !== "any") reasons.push(`suits the ${STREAM_LABEL[sk]} stream`);

  if (reasons.length === 0) reasons.push("a strong, future-ready path");
  return Array.from(new Set(reasons)).slice(0, 3);
}
