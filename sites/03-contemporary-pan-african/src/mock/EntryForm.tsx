"use client";

/**
 * Entry form (Attachment D), same flow as the HTML mockups: six steps with a
 * stepper, team and organisation branches, declarations gate, review, and the
 * confirmation email shown on submit.
 *
 * TODO (backend, not in scope of the mockup): accounts and one-time code,
 * upload storage, PDF page-count check, malware scan, confirmation email.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";

const CH = [
  "Revenue Innovation",
  "Technology & Smart Districts",
  "Entertainment Programming",
  "Job Creation & Local Economy",
  "Financial Innovation",
  "Hospitality & Tourism Integration",
  "Youth & Talent Development",
  "Broadcast, Media & Content",
  "Sustainability & Climate Resilience",
  "Naming Rights, Sponsorship & Brand Partnerships",
];

type Field = {
  l: string;
  type: "email" | "password" | "select" | "text" | "date" | "country" | "tel" | "url" | "textarea";
  req?: boolean;
  h?: ReactNode;
  o?: string[];
  max?: number;
  words?: number;
};

const ACCOUNT: Field[] = [
  { l: "Email address", type: "email", req: true, h: "Verified by one-time code before continuing" },
  { l: "Password", type: "password", req: true, h: "Minimum 10 characters" },
  {
    l: "Preferred language",
    type: "select",
    req: true,
    o: ["English", "Français"],
    h: "Sets the language of the form and emails",
  },
];

const ABOUT: Field[] = [
  { l: "First name", type: "text", req: true },
  { l: "Last name", type: "text", req: true },
  {
    l: "Date of birth",
    type: "date",
    req: true,
    h: (
      <>
        Must be 18 or over on <span className="tbc">15 January 2027</span>; block if under 18
      </>
    ),
  },
  { l: "Country of residence", type: "country", req: true },
  { l: "Nationality", type: "country", req: true },
  { l: "City", type: "text", req: true },
  { l: "Phone (with country code)", type: "tel", req: true },
  { l: "Organisation (if any)", type: "text" },
  { l: "Role or title", type: "text" },
  {
    l: "Which best describes you?",
    type: "select",
    req: true,
    o: [
      "Entrepreneur",
      "Architect or designer",
      "Urban planner",
      "Technologist",
      "Sport business professional",
      "Academic or researcher",
      "Student",
      "Other",
    ],
  },
  { l: "LinkedIn profile", type: "url" },
  {
    l: "How did you hear about the Prize?",
    type: "select",
    req: true,
    o: [
      "APO Group / news media",
      "Social media",
      "University or academic network",
      "World Football Summit",
      "Sport industry network",
      "Colleague or friend",
      "Other",
    ],
    h: "For channel reporting",
  },
];

const STEPS = ["Account", "About you", "Team", "Your entry", "Declarations", "Review and submit"];

const DECL: [string, boolean][] = [
  ["I have read and accept the Official Rules of the Africa Sport Infrastructure Innovation Prize.", true],
  [
    "I understand that I keep ownership of my submission, that I grant ACG a limited licence to review, judge and promote it, and that ACG remains free to develop similar ideas and concepts, as set out in section 9.",
    true,
  ],
  [
    "I understand my submission is not treated as confidential, and I have not included confidential information or trade secrets.",
    true,
  ],
  [
    "This submission is my (or my team's) original work, I have the right to grant the licence, and it does not infringe anyone else's rights.",
    true,
  ],
  ["I am 18 or over and eligible under section 3 of the Official Rules.", true],
  ["I have read the Privacy Policy.", true],
  ["Optional: ACG may contact me about partnership, collaboration, investment or job opportunities.", false],
  ["Optional: I would like to receive news about the Prize and future editions.", false],
];

function words(v: string) {
  return v.trim() ? v.trim().split(/\s+/).length : 0;
}

export function EntryForm({ lang }: { lang: string }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Record<string, string>>({});
  const [team, setTeam] = useState("Individual");
  const [org, setOrg] = useState("No");
  const [members, setMembers] = useState(1);
  const [decl, setDecl] = useState(() => DECL.map(() => false));
  const [done, setDone] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  // Preselect the challenge from "Enter this challenge" (?c=3).
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c");
    if (c) setData((d) => ({ ...d, Challenge: c }));
  }, []);

  const set = (k: string, v: string) => setData((d) => ({ ...d, [k]: v }));
  const go = (i: number) => {
    setStep(i);
    top.current?.scrollIntoView({ block: "start" });
  };

  function field(f: Field, i: number) {
    const id = "x" + i + f.l.replace(/\W/g, "").slice(0, 14);
    const v = data[f.l] ?? "";
    let input: ReactNode;
    if (f.type === "select")
      input = (
        <select id={id} value={v} onChange={(e) => set(f.l, e.target.value)}>
          <option value="">Select</option>
          {f.o!.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      );
    else if (f.type === "country")
      input = (
        <select id={id} value={v} onChange={(e) => set(f.l, e.target.value)}>
          <option value="">Select</option>
          <option>All countries — list TBC</option>
        </select>
      );
    else if (f.type === "textarea")
      input = (
        <>
          <textarea id={id} value={v} onChange={(e) => set(f.l, e.target.value)} />
          {f.words ? (
            <p className="x-counter" style={{ color: words(v) > f.words ? "#B42318" : undefined }}>
              {words(v)} / {f.words} words
            </p>
          ) : null}
        </>
      );
    else
      input = (
        <>
          <input id={id} type={f.type} value={v} maxLength={f.max} onChange={(e) => set(f.l, e.target.value)} />
          {f.max ? (
            <p className="x-counter">
              {v.length} / {f.max} characters
            </p>
          ) : null}
        </>
      );
    return (
      <div className="x-field" key={f.l}>
        <label htmlFor={id}>
          {f.l}
          {!f.req && <span className="x-opt"> (optional)</span>}
        </label>
        {input}
        {f.h && <p className="x-hint">{f.h}</p>}
      </div>
    );
  }

  const radios = (name: string, label: string, opts: string[], cur: string, on: (v: string) => void, note?: string) => (
    <fieldset className="x-field">
      <legend>{label}</legend>
      <div className="x-radios">
        {opts.map((o) => (
          <label key={o}>
            <input type="radio" name={name} value={o} checked={o === cur} onChange={() => on(o)} /> {o}
          </label>
        ))}
      </div>
      {note && <p className="x-hint">{note}</p>}
    </fieldset>
  );

  if (done)
    return (
      <div ref={top}>
        <p className="x-stepnow">Submitted</p>
        <h2 className="x-h" style={{ fontSize: 28, margin: "0 0 12px" }}>
          <span className="tbc">Success screen copy TBC</span>
        </h2>
        <p className="x-muted" style={{ margin: "0 0 24px" }}>
          Confirmation email (verbatim, Attachment D):
        </p>
        <div className="x-email">
          <p>
            <strong>Subject:</strong> Your entry to the Africa Sport Infrastructure Innovation Prize is confirmed
          </p>
          <hr style={{ border: "none", borderTop: "1px solid #ddd", margin: "14px 0" }} />
          <p>Dear [First name],</p>
          <p>Thank you for entering the Africa Sport Infrastructure Innovation Prize.</p>
          <ul>
            <li>Entry reference: [ID]</li>
            <li>Challenge: [Challenge name]</li>
            <li>Entry title: [Title]</li>
            <li>Submitted: [date and time, GMT]</li>
            <li>Official Rules accepted: version [number], [date and time, GMT]</li>
          </ul>
          <p>
            A copy of the Official Rules you accepted is attached. The 10 finalists will be announced on{" "}
            <span className="tbc">2 June 2027</span>. All entrants will be notified of the outcome by email.
          </p>
          <p>The Africa Sport Infrastructure Innovation Prize team</p>
        </div>
      </div>
    );

  let body: ReactNode;
  if (step === 0)
    body = (
      <>
        {ACCOUNT.map(field)}
        <p className="x-small x-muted" style={{ margin: "-4px 0 18px" }}>
          Optional: sign in with Google or LinkedIn <span className="x-tag">button labels TBC</span>
        </p>
      </>
    );
  else if (step === 1) body = <>{ABOUT.map(field)}</>;
  else if (step === 2)
    body = (
      <>
        {radios("team", "Are you entering as an individual or a team?", ["Individual", "Team"], team, setTeam, "Shows team fields if Team")}
        {team === "Team" && (
          <>
            {field({ l: "Team name", type: "text", req: true }, 0)}
            <p style={{ fontWeight: 600, margin: "0 0 8px" }}>Team members (up to 4 besides you)</p>
            {Array.from({ length: members }, (_, i) => (
              <div className="x-member" key={i}>
                <div className="x-field">
                  <label htmlFor={`m${i}n`}>Full name</label>
                  <input id={`m${i}n`} type="text" />
                </div>
                <div className="x-field">
                  <label htmlFor={`m${i}e`}>Email</label>
                  <input id={`m${i}e`} type="email" />
                </div>
                <div className="x-field">
                  <label htmlFor={`m${i}c`}>Country</label>
                  <select id={`m${i}c`}>
                    <option value="">Select</option>
                    <option>All countries — list TBC</option>
                  </select>
                </div>
                <button
                  className="x-btn x-btn-sec"
                  type="button"
                  aria-label={`Remove member ${i + 1}`}
                  onClick={() => setMembers((m) => Math.max(1, m - 1))}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              className="x-btn x-btn-sec"
              type="button"
              disabled={members >= 4}
              onClick={() => setMembers((m) => Math.min(4, m + 1))}
            >
              + Add member
            </button>{" "}
            <span className="x-small x-muted">
              {members} of 4, <span className="tbc">button labels TBC</span>
            </span>
            <div style={{ height: 24 }} />
          </>
        )}
        {radios("org", "Entering on behalf of a company or organisation?", ["Yes", "No"], org, setOrg, "If Yes, show next field")}
        {org === "Yes" && (
          <label className="x-check">
            <input type="checkbox" /> I am authorised to accept the Official Rules on behalf of this organisation
          </label>
        )}
      </>
    );
  else if (step === 3)
    body = (
      <>
        <p className="x-note x-small" style={{ margin: "0 0 20px" }}>
          One form submission per challenge. To enter another challenge, the entrant starts a new entry from their
          dashboard; Steps 1 to 3 are prefilled. <span className="x-tag">entrant-facing wording TBC</span>
        </p>
        <div className="x-field">
          <label htmlFor="xch">Challenge</label>
          <select id="xch" value={data.Challenge ?? ""} onChange={(e) => set("Challenge", e.target.value)}>
            <option value="">Select</option>
            {CH.map((c, i) => (
              <option key={c} value={String(i + 1)}>
                {i + 1}. {c}
              </option>
            ))}
          </select>
          <p className="x-hint">
            Hide challenges this account has already entered
            {data.Challenge ? ", preselected from “Enter this challenge”" : ""}
          </p>
        </div>
        {field({ l: "Entry title", type: "text", req: true, max: 100, h: "Maximum 100 characters" }, 1)}
        {field(
          { l: "Summary of your idea", type: "textarea", req: true, words: 150, h: "Maximum 150 words; may be used in finalist announcements" },
          2,
        )}
        {radios("fmt", "Entry format", ["Concept paper (max 10 pages)", "Pitch deck (max 20 slides)"], data.fmt ?? "", (v) => set("fmt", v))}
        <div className="x-field">
          <p style={{ fontWeight: 600, margin: "0 0 6px" }}>Upload your entry</p>
          <div className="x-warn" role="note">
            Do not upload confidential information or trade secrets. Submissions are not treated as confidential. See
            section 9 of the <a href={`/${lang}/rules#r9`}>Official Rules</a>.
          </div>
          <div className="x-drop">
            <p style={{ fontWeight: 700 }}>PDF only, maximum 20 MB</p>
            <p className="x-small x-muted">
              Check page count against format; reject if over; malware scan.{" "}
              <span className="tbc">Upload UI copy and error messages TBC</span>
            </p>
            <button type="button" className="x-btn x-btn-sec" style={{ marginTop: 12 }}>
              Choose file <span className="x-tag">TBC</span>
            </button>
          </div>
        </div>
        {field({ l: "Language of entry", type: "select", req: true, o: ["English", "French"] }, 3)}
        {field(
          { l: "Stage of development", type: "select", req: true, o: ["Idea or concept", "Research completed", "Prototype or pilot", "Operating elsewhere"] },
          4,
        )}
        {field(
          { l: "Has this idea been implemented or piloted anywhere? If so, where?", type: "textarea", words: 100, h: "Maximum 100 words" },
          5,
        )}
        {field({ l: "Supporting link (video, website, demo)", type: "url" }, 6)}
      </>
    );
  else if (step === 4) {
    const req = DECL.filter((d) => d[1]).length;
    const ok = DECL.filter((d, i) => d[1] && decl[i]).length;
    body = (
      <>
        <p style={{ margin: "0 0 16px" }}>
          <a href={`/${lang}/rules`} style={{ fontWeight: 700 }}>
            Official Rules
          </a>
        </p>
        <p className="x-small x-muted" style={{ margin: "0 0 10px" }}>
          {ok} of {req} required confirmed
        </p>
        {DECL.map((d, i) => (
          <label className="x-check" key={i}>
            <input
              type="checkbox"
              checked={decl[i]}
              onChange={(e) => setDecl((v) => v.map((x, j) => (j === i ? e.target.checked : x)))}
            />
            <span>{d[0]}</span>
          </label>
        ))}
      </>
    );
  } else {
    const ok = DECL.every((d, i) => !d[1] || decl[i]);
    const summary = [ACCOUNT, ABOUT];
    body = (
      <>
        <div className="x-review">
          {STEPS.slice(0, 5).map((t, i) => (
            <div key={t}>
              <h3>
                {t}
                <button type="button" onClick={() => go(i)}>
                  Edit
                </button>
              </h3>
              <dl>
                {summary[i] ? (
                  summary[i].slice(0, 4).map((f) => (
                    <div key={f.l} style={{ display: "contents" }}>
                      <dt>{f.l}</dt>
                      <dd>{data[f.l] || "—"}</dd>
                    </div>
                  ))
                ) : (
                  <>
                    <dt>Answers</dt>
                    <dd className="x-muted">Read-only summary</dd>
                  </>
                )}
              </dl>
            </div>
          ))}
        </div>
        <p className="x-small x-muted" style={{ margin: "20px 0 12px" }}>
          Entries cannot be edited after submission. Entrants can withdraw an entry before{" "}
          <span className="tbc">15 April 2027</span> from their dashboard; withdrawn entries are removed from judging.{" "}
          <span className="x-tag">entrant-facing wording TBC</span>
        </p>
        <button className="x-btn x-btn-cta" type="button" disabled={!ok} style={{ width: "100%" }} onClick={() => setDone(true)}>
          Submit my entry
        </button>
        {!ok && <p className="x-hint">Submit stays disabled until all required declarations are ticked.</p>}
      </>
    );
  }

  return (
    <div ref={top} style={{ scrollMarginTop: 120 }}>
      <span className="x-autosave">
        Draft autosaved <span className="x-tag">copy TBC</span>
      </span>
      <p className="x-stepnow">
        Step {step + 1} of 6
      </p>
      <h2 className="x-h" style={{ fontSize: 28, margin: "0 0 20px" }}>
        {STEPS[step]}
      </h2>
      <ol className="x-stepper">
        {STEPS.map((t, i) => (
          <li key={t} className={i < step ? "done" : i === step ? "cur" : ""}>
            <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined}>
              <span className="x-l">
                {i + 1} {t}
              </span>
              <span className="x-m">{i + 1}</span>
            </button>
          </li>
        ))}
      </ol>
      {body}
      {step < 5 && (
        <div className="x-form-nav">
          <button className="x-btn x-btn-sec" type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            Back <span className="x-tag">TBC</span>
          </button>
          <button className="x-btn x-btn-brand" type="button" onClick={() => go(step + 1)}>
            Continue <span className="x-tag">TBC</span>
          </button>
        </div>
      )}
    </div>
  );
}
