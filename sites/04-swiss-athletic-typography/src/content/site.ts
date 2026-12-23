/**
 * Site copy. Verbatim from Attachments C (site map and page copy) and D
 * (submission form). Anything ACG has not confirmed is marked with `tbc`
 * at the point of use, so reviewers can see it on the page.
 *
 * French copy has not been supplied yet. FR routes render this English copy
 * with a notice (see components/FrNotice.tsx).
 */

export const PRIZE_NAME = "Africa Sport Infrastructure Innovation Prize";
export const ORGANISER =
  "Organised by African Collaborations Group (ACG), with strategic partner APO Group";

export type Challenge = { n: number; title: string; question: string };

export const CHALLENGES: Challenge[] = [
  {
    n: 1,
    title: "Revenue Innovation",
    question:
      "How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?",
  },
  {
    n: 2,
    title: "Technology & Smart Districts",
    question: "How can technology make a sport district smarter, greener, and more profitable?",
  },
  {
    n: 3,
    title: "Entertainment Programming",
    question:
      "What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?",
  },
  {
    n: 4,
    title: "Job Creation & Local Economy",
    question: "How can a sport district create 5,000 permanent jobs in a city of one million people?",
  },
  {
    n: 5,
    title: "Financial Innovation",
    question:
      "What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?",
  },
  {
    n: 6,
    title: "Hospitality & Tourism Integration",
    question:
      "How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?",
  },
  {
    n: 7,
    title: "Youth & Talent Development",
    question:
      "What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?",
  },
  {
    n: 8,
    title: "Broadcast, Media & Content",
    question:
      "How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?",
  },
  {
    n: 9,
    title: "Sustainability & Climate Resilience",
    question:
      "How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?",
  },
  {
    n: 10,
    title: "Naming Rights, Sponsorship & Brand Partnerships",
    question:
      "What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?",
  },
];

/** Figures from the client's own copy (Attachment C, Home). Not invented. */
export const WHY_METRICS = [
  { value: "USD 20 billion", label: "Africa's sports economy, projected by 2035" },
  { value: "25 days", label: "a year a standalone stadium is used" },
  { value: "340 days", label: "a year it stands empty" },
];

/**
 * The same three client figures, split into figure, unit and context for the
 * direction-04 ledger. Wording is reworded only to fit the columns.
 */
export const WHY_LEDGER = [
  { figure: "20 billion", unit: "USD, by 2035", context: "Africa's sports economy, projected" },
  { figure: "25", unit: "days a year", context: "A standalone stadium in use" },
  { figure: "340", unit: "days a year", context: "The same stadium standing empty" },
];

export const HOME_REWARDS = [
  "One year of free press release distribution by APO Group for the winner",
  "A speaking invitation to World Football Summit Africa, all expenses paid",
  "Continental visibility through APO Group's network of more than 450,000 journalists across 54 African markets",
  "The opportunity to explore taking the idea forward with ACG on its projects",
];

export const WINNER_REWARDS = [
  "One year of free press release distribution by APO Group",
  "Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG",
  "Continental media coverage",
  "The opportunity to explore taking the idea forward with ACG",
];

export const FINALIST_REWARDS = [
  "Announcement through APO Group",
  "The chance to present virtually to the jury",
  "Possible invitation to explore collaboration with ACG",
];

export const ENTER_STEPS: { title: string; body: string; dateTbc?: boolean }[] = [
  { title: "Choose your challenge.", body: "Read the 10 challenges and pick one or more." },
  {
    title: "Prepare your entry.",
    body: "A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.",
  },
  { title: "Create an account.", body: "Register on this site as an individual or team lead." },
  {
    title: "Accept the Official Rules.",
    body: "Read them, including the section on intellectual property and collaboration, and confirm your acceptance.",
  },
  {
    title: "Submit before the deadline.",
    body: "You will receive an email confirmation with a timestamp.",
    dateTbc: true,
  },
];

export const ENTRY_SPEC = [
  { label: "Concept paper", value: "PDF, up to 10 pages" },
  { label: "Pitch deck", value: "PDF, up to 20 slides" },
  { label: "File size", value: "Up to 20 MB" },
  { label: "Language", value: "English or French" },
];

export const TIPS = [
  "answer the challenge question directly;",
  "show the numbers (revenue, costs, jobs, timelines);",
  "explain how it works in an African city specifically;",
  "and say what it would take to pilot.",
];

export const CRITERIA = [
  { name: "Financial sustainability impact", weight: 30 },
  { name: "Originality", weight: 20 },
  { name: "Feasibility and readiness", weight: 20 },
  { name: "Relevance to African contexts", weight: 15 },
  { name: "Social and economic impact", weight: 15 },
];

/** FAQ answers may contain links: `{ text, href }` segments. */
export type Seg = string | { text: string; href: string };
export const FAQ: { id: string; q: string; a: Seg[] }[] = [
  {
    id: "more-than-one",
    q: "Can I enter more than one challenge?",
    a: ["Yes. Each response is a separate entry. You may submit one entry per challenge."],
  },
  {
    id: "african",
    q: "Do I have to be African or based in Africa?",
    a: ["No. The Prize is open worldwide. Your idea must address sport infrastructure in Africa."],
  },
  {
    id: "team",
    q: "Can I enter as a team?",
    a: [
      "Yes, up to 5 people. The team lead submits and confirms that every member agrees to the ",
      { text: "Official Rules", href: "/rules" },
      ".",
    ],
  },
  {
    id: "companies",
    q: "Can companies enter?",
    a: ["Yes, through a named individual who is authorised to accept the rules on the company's behalf."],
  },
  { id: "language", q: "What language can I use?", a: ["English or French."] },
  { id: "fee", q: "Is there an entry fee?", a: ["No."] },
  {
    id: "judges",
    q: "Who decides the winners?",
    a: [
      "An independent international jury drawn from ACG's Advisory Board and chaired by Fatma Samoura, using the published criteria.",
    ],
  },
  {
    id: "visibility",
    q: "What visibility will I get?",
    a: [
      "Visibility is one of the most valuable things the Prize offers. The 10 finalists, the 3 finalists and the winner are announced and profiled through APO Group, which reaches more than 450,000 journalists across 54 African markets. The winner also receives one year of free press release distribution by APO Group.",
    ],
  },
  {
    id: "confidential",
    q: "Is my submission confidential?",
    a: [
      "No. This is a public competition designed to put ideas and the people behind them in front of the world, so nothing submitted is treated as confidential. Enter ideas you are ready to see shared.",
    ],
  },
  {
    id: "data",
    q: "How will my personal data be used?",
    a: ["As described in our ", { text: "Privacy Policy", href: "/privacy" }, "."],
  },
  {
    id: "after",
    q: "What happens after the Prize?",
    a: [
      "The Prize is a gateway to real projects. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects.",
    ],
  },
  {
    id: "ownership",
    q: "Who owns my idea after I submit?",
    a: [
      "You do. You keep full ownership of your submission. ACG receives only a limited licence to review, judge and promote it, as set out in section 9 of the ",
      { text: "Official Rules", href: "/rules#r9" },
      ". Ideas and concepts as such belong to no one, so ACG remains free to develop similar ideas; using your actual work would require an agreement with you.",
    ],
  },
];

export const JURY_CHAIR = {
  name: "Fatma Samoura",
  role: "Jury Chair",
  summary:
    "Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.",
};

/** Jurors are not confirmed. Rendered as TBC rows until ACG supplies them. */
export const JURY_MEMBER_SLOTS = 8;

export const ACG_BOILERPLATE =
  "African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa.";

export const APO_BOILERPLATE =
  "APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA’s pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets.";

export const FOUNDER = {
  name: "Nicolas Pompigne-Mognard",
  lede: "Nicolas Pompigne-Mognard is a Franco-Gabonese entrepreneur and the founder of APO Group and African Collaborations Group (ACG). He has been recognised among the 100 Most Influential Africans in 2023 and again in 2024, and has been featured in international media including CNN, Forbes, Forbes Africa, and CNBC Africa.",
  pull: "In 2022, Nicolas was appointed as a member of the FIFA Task Force for Infrastructure Development in Africa, created to support FIFA President Gianni Infantino’s vision of accelerating FIFA-standard sport infrastructure development across the continent. Through that process, he was personally mandated by President Infantino to develop an integrated sport and entertainment district concept for Africa. Building on that experience, he founded African Collaborations Group (ACG) to focus on originating bankable sport and entertainment district projects, moving beyond single-venue development models towards mixed-use, revenue-generating and financially sustainable district ecosystems.",
  more: [
    "Nicolas holds advisory and governance roles across the wider sport, business, and Africa investment ecosystem. He serves as a Senior Advisory Board Member of the Canada-Africa Chamber of Business, Strategic Advisor to the Chief Executive Officer of the Royal African Society of the United Kingdom (RAS), and Strategic Advisor to the European Union-Africa Chamber of Commerce (EUACC). He is also a Member of the Africa Tech Festival/AfricaCom Leadership Council.",
    "He sits on the Advisory Boards of the African Energy Chamber (AEC), the Critical Minerals Africa Group (CMAG), the World Football Summit (WFS), the Future Hospitality Summit (FHS) (formerly the Africa Hotel Investment Forum, AHIF), and the Africa Women Innovation & Entrepreneurship Forum (AWIEF).",
    "He is a Member of the Pan-African Ubuntu Circle of The ONE Campaign, and an International Committee Member of the All Africa Music Awards (AFRIMA). He also serves as Special Advisor to the President of Rugby Africa, the governing body of rugby in Africa.",
    "Previously, Nicolas was an Advisory Board Member of the EurAfrican Forum (2019 to 2025), a Member of the Sports Africa Investment Summit (SAIS) Advisory Committee (2024 to 2025), and an Advisory Board Member of the Bloomberg New Economy Gateway Africa conference (2023). He also served as a semi-final judge of Africa’s Business Heroes (also known as the Jack Ma Prize for Africa) in 2020 and 2021.",
  ],
};

/** Notes against each Official Rules section, where other pages link to it. */
export const RULES_SECTIONS: { id: string; label: string; note?: string }[] = [
  ...Array.from({ length: 14 }, (_, i) => ({
    id: `r${i + 1}`,
    label: `${i + 1}.`,
    note:
      i + 1 === 3
        ? "Referenced from the entry form: eligibility."
        : i + 1 === 7
          ? "Referenced from Prizes: prize payment."
          : i + 1 === 9
            ? "Referenced from FAQ and entry form: licence, ownership, non-confidentiality."
            : undefined,
  })),
  { id: "rpartB", label: "Part B" },
];
