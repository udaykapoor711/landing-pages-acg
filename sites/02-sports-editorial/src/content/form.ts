/** Entry form, verbatim from Attachment D. */

export type FieldType = "email" | "password" | "text" | "tel" | "url" | "date" | "select" | "country" | "textarea";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  hint?: string;
  options?: string[];
  maxChars?: number;
  maxWords?: number;
  autoComplete?: string;
};

export const STEP_TITLES = [
  "Account",
  "About you",
  "Team",
  "Your entry",
  "Declarations",
  "Review and submit",
] as const;

export const ACCOUNT_FIELDS: Field[] = [
  { key: "email", label: "Email address", type: "email", required: true, hint: "Verified by one-time code before continuing", autoComplete: "email" },
  { key: "password", label: "Password", type: "password", required: true, hint: "Minimum 10 characters", autoComplete: "new-password" },
  { key: "preferredLanguage", label: "Preferred language", type: "select", required: true, options: ["English", "Français"], hint: "Sets the language of the form and emails" },
];

export const ABOUT_FIELDS: Field[] = [
  { key: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name" },
  { key: "lastName", label: "Last name", type: "text", required: true, autoComplete: "family-name" },
  { key: "dob", label: "Date of birth", type: "date", required: true, hint: "You must be 18 or over on 15 January 2027", autoComplete: "bday" },
  { key: "residence", label: "Country of residence", type: "country", required: true },
  { key: "nationality", label: "Nationality", type: "country", required: true },
  { key: "city", label: "City", type: "text", required: true, autoComplete: "address-level2" },
  { key: "phone", label: "Phone (with country code)", type: "tel", required: true, autoComplete: "tel" },
  { key: "organisation", label: "Organisation (if any)", type: "text", autoComplete: "organization" },
  { key: "role", label: "Role or title", type: "text", autoComplete: "organization-title" },
  {
    key: "describes",
    label: "Which best describes you?",
    type: "select",
    required: true,
    options: ["Entrepreneur", "Architect or designer", "Urban planner", "Technologist", "Sport business professional", "Academic or researcher", "Student", "Other"],
  },
  { key: "linkedin", label: "LinkedIn profile", type: "url" },
  {
    key: "heardFrom",
    label: "How did you hear about the Prize?",
    type: "select",
    required: true,
    options: ["APO Group / news media", "Social media", "University or academic network", "World Football Summit", "Sport industry network", "Colleague or friend", "Other"],
  },
];

export const ENTRY_FIELDS: Field[] = [
  { key: "title", label: "Entry title", type: "text", required: true, maxChars: 100, hint: "Maximum 100 characters" },
  { key: "summary", label: "Summary of your idea", type: "textarea", required: true, maxWords: 150, hint: "Maximum 150 words. May be used in finalist announcements." },
];

export const ENTRY_FIELDS_AFTER_UPLOAD: Field[] = [
  { key: "entryLanguage", label: "Language of entry", type: "select", required: true, options: ["English", "French"] },
  { key: "stage", label: "Stage of development", type: "select", required: true, options: ["Idea or concept", "Research completed", "Prototype or pilot", "Operating elsewhere"] },
  { key: "piloted", label: "Has this idea been implemented or piloted anywhere? If so, where?", type: "textarea", maxWords: 100, hint: "Maximum 100 words" },
  { key: "supportingLink", label: "Supporting link (video, website, demo)", type: "url" },
];

export const ENTRY_FORMATS = ["Concept paper (max 10 pages)", "Pitch deck (max 20 slides)"];

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

/** Entrants must be 18 or over on this date. */
export const AGE_CUTOFF = "2027-01-15";

export const DECLARATIONS: { text: string; required: boolean }[] = [
  { text: "I have read and accept the Official Rules of the Africa Sport Infrastructure Innovation Prize.", required: true },
  { text: "I understand that I keep ownership of my submission, that I grant ACG a limited licence to review, judge and promote it, and that ACG remains free to develop similar ideas and concepts, as set out in section 9.", required: true },
  { text: "I understand my submission is not treated as confidential, and I have not included confidential information or trade secrets.", required: true },
  { text: "This submission is my (or my team's) original work, I have the right to grant the licence, and it does not infringe anyone else's rights.", required: true },
  { text: "I am 18 or over and eligible under section 3 of the Official Rules.", required: true },
  { text: "I have read the Privacy Policy.", required: true },
  { text: "Optional: ACG may contact me about partnership, collaboration, investment or job opportunities.", required: false },
  { text: "Optional: I would like to receive news about the Prize and future editions.", required: false },
];
