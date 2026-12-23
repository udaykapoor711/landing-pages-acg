# **02 Deliverables and boundaries**

| Workstream | Included deliverables |
| :---- | :---- |
| Public website | 13 page types / 15 English URL routes identified in the source brief, mirrored in French; mobile-first frontend; navigation, challenge anchors, CTAs, countdown, cookie consent, SEO and accessibility; Prize logo and visual identity (see section 03). |
| Entrant platform | Registration/verification, sign-in and reset; 6-step application; autosave; PDF validation and malware scan; dashboard, receipts, withdrawal, lock at deadline and evidence-grade audit record. |
| Jury portal | Up to 27 invite-only jurors; 2FA; 10 shortlisted finalists; conflict declaration; private file/presentation viewing; ranking 1–10, comments, submission lock and admin reopen. |
| Admin back-office | Search/filter/screen entries; shortlist; juror invitations and controls; results aggregation; statuses/outcomes; exports; GDPR-aligned requests; bilingual CMS/editor; publishing schedules. |
| Integrations and operations | Transactional email, private object storage, identity/session management, consent-gated analytics, backups, monitoring, CI/CD and production handover. |

# **03 Site architecture and content** 

Public information architecture (English paths):

| Release | Pages / paths |
| :---- | :---- |
| Launch \- Go-Live (no later than 31 May 2027\) | Home (/); The Prize (/prize); Challenges (/challenges); Prizes (/prizes); How to Enter (/enter); Dates (/dates); FAQ (/faq); About (/about); Official Rules (/rules); Privacy (/privacy); Contact (/contact); Submit (/submit). |
| Scheduled | Jury (/jury), Finalists (/finalists) and Winner (/winner): publishing dates to follow the revised ACG-approved competition calendar. |

The source labels the scope as “13 pages (15 URLs)” because three legal/contact URLs are grouped in one content section. Implementation will cover each of the 15 listed English paths plus its French equivalent, with final translated slugs approved by ACG.

* **Shared design system:** header and footer with ACG/APO Group branding, EN/FR counterpart switch, log-in link, persistent “Submit your idea” button that switches automatically to “See the finalists” and then “See the winner” on their publication dates, countdown to the submission deadline (hidden after close), footer links to Official Rules, Privacy Policy, Contact and social channels, cookie banner with changeable consent, mobile navigation and accessible components.

* Prize logo and visual identity: design of the Africa Sport Infrastructure Innovation Prize logo, comprising up to three initial concepts and two rounds of revisions on the concept selected by ACG; final logo in English and French versions, in full-colour, mono and reversed variants, supplied in vector (AI, EPS, SVG, PDF) and web (PNG) formats, with a short usage guide (colours, typography and clear space). The final logo is subject to ACG approval and is a deliverable under clause 15.6.

* **Page modules:** hero, prize details, 10 challenge tiles and anchored sections (\#1 to \#10), each with an “Enter this challenge” link that opens /submit with that challenge preselected, prize/criteria tables, five-step entry guide, date timeline, jury chair and member cards with photos, each opening a full bio in a modal, 12-item FAQ accordion with links to /rules and /privacy, founder/partner copy, Official Rules and Privacy Policy pages with section anchors (Rules \#1 to \#14 and \#partB) and a downloadable Rules PDF; Finalists page with 10 finalist cards and the 3 finalists highlighted from their publication date; and Winner page with jury citation and embedded ceremony video.

* **Bilingual CMS:** edit public page content and email templates; store localised SEO titles, descriptions and sharing data; schedule releases without developer intervention; show pre-publication holding states. The Supplier will load ACG-supplied copy and French translations exactly as supplied and check each page in both languages before publication.

* **Content supplied by ACG:** final approved English copy, French translations, images/video/logos (other than the Prize logo designed by the Supplier), rules and privacy texts, prize amount, finalist benefits, jury details, contacts and published statements.

# **04 Entrant workflow — complete application scope**

| Step | Field coverage and validation |
| :---- | :---- |
| 1\. Account | Email \+ one-time verification code; password ≥10 characters; preferred language English/Français. Password reset via secure email link. Optional sign-in with Google or LinkedIn, linked to the same entrant account. |
| 2\. About you | First/last name; date of birth (18 or older at ACG-approved eligibility date; entrants under 18 are blocked); residence, nationality, city, international phone; optional organisation, title and LinkedIn; profession category and referral source. |
| 3\. Team | Individual/team; conditional team name and up to four other members (name, email, country); acting for organisation; conditional authority declaration. |
| 4\. Entry | One submission per challenge/account; challenge selection excludes previously entered categories; title ≤100 characters; summary ≤150 words; concept paper ≤10 pages OR pitch deck ≤20 slides; PDF ≤20MB; entry language; development stage; optional pilot explanation ≤100 words and support URL; non-confidentiality warning shown above the upload field as worded in Attachment D. |
| 5\. Declarations | Separate unchecked required consents covering Rules, licence/IP, non-confidentiality, originality, age/eligibility and Privacy Policy; optional partnership and updates opt-ins; submission gated on all mandatory choices. |
| 6\. Review & submit | Read-only review with edit links; final submission creates immutable timestamped evidence record; confirmation email worded as in Attachment D, with entry reference ID, accepted Rules version and attached copy. |

* Autosaved drafts are not entries. At the closing time the entry form closes automatically and the Submit page and persistent button switch to their closed state. Submitted data/file cannot be edited; entrants may withdraw before the revised ACG-approved closing date at 23:59 GMT; withdrawal removes the entry from judging.

* **Dashboard:** statuses Submitted / Withdrawn / Finalist / Not selected; challenge, title, UTC submission time; new entries into unused challenges; prefilled profile/team; PDF receipt and applicable Rules PDF.

* **Secure uploads:** reject wrong MIME/content types, oversize files and excess PDF pages/slides; malware scan; server-side checks; private bucket, short-lived authorised access; show appropriate error messages.

* **Legal evidence:** immutable submitted data and file reference, UTC submission time, per-checkbox status/time, IP, user-agent and retrievable versioned Rules snapshot. Retention/deletion must follow approved legal policy.

# **05 Jury assessment and ACG operations**

## **Jury workspace**

* Invitation-only access and mandatory two-factor authentication; jurors receive only the same 10 approved finalists, with clear submission language.

* Browser viewing of entry PDFs and supplied virtual presentation recording/notes; no bulk juror download; conflict declarations per finalist and exclusion of conflicted entries from that juror’s ranking.

* Ranking of the 10 finalists from 1 to 10 (for example by drag and drop) with criteria and weights visible as guidance: financial sustainability 30%, originality 20%, feasibility/readiness 20%, African context 15%, social/economic impact 15%; optional comments; review, submit, lock and controlled reopening.

## **Administrative console**

* **Roles:** Admin (full access), Screener (entries and eligibility only) and Viewer (read only); ACG reviewer can view each entry in the browser with its audit trail, filter by challenge/country/language/status/date, add notes and tags, mark ineligible with reason, mark not shortlisted and designate 10 finalists.

* **Jury:** invite/manage up to 27 jurors, release shortlists at a configured time, monitor progress, send reminders and reopen individual ranking when authorised.

* **Results:** preserve all juror rankings and show each juror’s ranking alongside the combined result; aggregate using an ACG-approved method and tie-break policy (including conflict abstentions); designate three finalists and winner. Ranking methodology is an approval dependency, not assumed.

* **Data operations:** CSV entrants/entries, ZIP files by challenge, controlled privacy export/delete workflows with permitted preservation of audit evidence; audit logging for administration actions.

# **06 Email and communication automation**

| Trigger | Recipients / behaviour |
| :---- | :---- |
| Sign-up | Verification code to account email. |
| Submit | Localised receipt to entrant; copy to team members, including accepted Rules PDF. |
| Withdraw | Localised withdrawal acknowledgement. |
| Deadline reminders | At 7 days and 24 hours before close, to users with unsubmitted drafts. |
| Outcome | Finalist congratulations / non-selection messages, bulk send after ACG approval. |
| Juror invited | Secure portal access invitation; reminders from back-office. |

Templates editable in the administrative interface, using ACG-approved EN/FR copy and a verified sender domain. Deliverability setup will include SPF/DKIM/DMARC alignment and bounce/error monitoring where supported by the selected email provider.

# **07 Security-first custom architecture**

Implementation: Next.js renders and serves the public bilingual experience; a Node.js service layer enforces identity, business rules, upload and ranking permissions, audit records, scheduled jobs and APIs. A relational database stores transactional records; private EEA-region object storage holds submissions; a managed email provider sends notifications. Precise vendors are to be confirmed during technical design and approved by the Client in writing (see section 12B).

## **Why a bespoke platform rather than an off-the-shelf hosted awards solution?**

A third-party hosted competition platform can be convenient and may offer strong security. It is not inherently less secure than custom software, and a custom build is not automatically safer. The custom-build approach is based on the sensitivity and specificity of this programme: applicants’ personal information, private idea documents, legally relevant consent evidence, restricted judging materials, granular conflicts of interest and scheduled publication decisions. A custom system allows ACG and WebSpero to define, implement and independently verify controls around those exact workflows rather than adapting them to a vendor’s fixed feature set.

| Security / ownership consideration | Custom-built control |
| :---- | :---- |
| Data location and processing | Choose EEA-hosted database, storage, backups and service providers; document subprocessors and contractually govern transfers. |
| Access controls | Implement exact Admin/Screener/Viewer and juror-level authorisation; permission check on every file request and action. |
| Submission integrity | Version and snapshot terms; record acceptance evidence and immutable entry state; support evidence retrieval and admin audit events. |
| Upload isolation | Direct files to private storage with server-controlled short-lived viewing; scan/validate PDFs; never publish open file URLs. |
| Jury confidentiality | Hide non-shortlisted entries from jurors; limit export; track conflicts and abstentions; lock rankings with audited overrides. |
| Flexible lifecycle | Programme-specific publishing, reminders, deadlines, eligibility rules and new-edition rollovers without dependence on vendor feature roadmaps. |
| Maintainability & portability | ACG will receive documented source code, data schemas and export procedures, as set out in section 13 and clause 15.6; avoid platform-specific lock-in. |

**Security delivery controls:** HTTPS/TLS; encryption at rest and in transit; server-side input validation; Argon2id/bcrypt password hashing; MFA for jurors and privileged accounts; secure, HTTP-only session cookies; CSRF protection where applicable; rate limiting; bot/abuse protection; least-privilege service identities; secrets management; dependency and vulnerability scans; application logging/alerting; daily backups retained 30 days; restoration drills; staging/production separation; change-controlled CI/CD; and pre-launch penetration/security assessment appropriate to budget. The Supplier will also: share credentials only through a password manager or separate channels; use individual named accounts (no shared logins) with two-factor authentication on all administrator, hosting and domain accounts, removing access promptly when people leave; provide a web application firewall and denial-of-service protection with automatic certificate renewal; alert ACG to malware or vulnerability findings; state and regularly test a recovery time for restores from backup; and provide a written incident report after any security incident.

**Shared responsibility:** no framework guarantees security. WebSpero will engineer and test the application controls; hosting/email/storage subprocessors maintain their own infrastructure controls; ACG approves policy, roles, retention, DPA and operating procedures. Formal compliance certification, legal advice, independent penetration-testing fees and guaranteed immunity from breaches are not implied. This does not limit the Supplier’s obligations under clauses 15.7 to 15.9.

# **08 Privacy, SEO, performance and accessibility**

* **Data and privacy:** EEA hosting; the Client and ACG (as applicable) act as controller; WebSpero acts as processor and will sign the data processing agreement described in clause 15.8 before processing any personal data; consent-managed analytics; privacy-request export/deletion and configurable retention subject to preservation of required records.

* **SEO:** localised metadata and Open Graph/social previews, hreflang, XML sitemap, robots/index controls so private pages never appear in search results, canonical handling and appropriate published-page visibility.

* **Analytics:** load analytics only after explicit consent and record events for entry starts, submissions and “How did you hear about the Prize?”; provide a method to revisit cookie preferences. Analytics will use Google Analytics 4, set up in an account owned by the Client or ACG with the Supplier given access, and will feed the monthly report in section 14\.

* **Experience:** responsive and mobile-first, optimised media and lean page payloads for low-bandwidth access, WCAG 2.2 AA target and current Chrome, Safari, Firefox and Edge testing on mobile/desktop.

# **09 Delivery plan and key milestones**

| Month / milestone | Acceptance milestone |
| :---- | :---- |
| Jan 2027 / M1 | Requirements, design and platform setup. |
| Feb 2027 / M2 | Public website and entrant portal. |
| Mar 2027 / M3 | Admin and jury portal. |
| Apr 2027 / M4 | Testing and quality assurance, including ACG user acceptance testing (UAT) on staging. |
| May 2027 / M5 | Server setup, deployment, production Go-Live (no later than 31 May 2027\) and production handover. |

Programme publication and closing dates to be reconfirmed by ACG in writing before Go-Live.

**Commitment:** WebSpero Solutions will commence work on 4 January 2027 and complete the agreed platform so that Go-Live takes place no later than 31 May 2027\. Materially late approvals, legal content, translations, access or third-party provisioning that affect this schedule will be escalated promptly with a recovery plan and written change control in accordance with clause 15.5.

**Reporting:** The Supplier will give the Client’s authorised representatives a written progress update every two weeks (progress against milestone, risks, items awaited from ACG) and continuous access to the staging environment from M2 onwards.

# **10 Quality assurance and acceptance**

* **Test matrix:** functional, validation, localisation, responsive/browser, role/authorisation, upload security, email, scheduled publication/deadline, SEO, performance (including load testing against the planning volume in section 11), accessibility, backup/restore and regression.

* **Mandatory rehearsals:** sign up → verify → draft → upload → consent → submit → receipt → withdraw; screen several hundred simulated entries → shortlist 10 → juror conflict and ranks → combine outcomes → scheduled public reveal.

* **Security acceptance:** attempt unauthorised viewing, invalid PDFs, duplicate same-challenge entry, modifications after submit, time-bound closing, upload malware test and administrative role escalation.

* **UAT deliverables:** test cases/results, prioritised defect register, remediated critical/high issues, ACG sign-off, deployment runbook and rollback plan.

* **Milestone acceptance:** each milestone is accepted in accordance with clause 15.4. Go-Live requires ACG UAT sign-off with no open critical or high-severity defects.

# **11 Responsibilities, assumptions and exclusions**

| WebSpero Solutions | ACG / client |
| :---- | :---- |
| UX/UI design; engineering; configured infrastructure; internal QA; deployment; documentation; admin training and agreed support. | Approve designs, data/privacy/retention policies, ranking/tie rules, translated copy, prize values, juror info, media, domain/DNS, legal texts, email content and payment/provider accounts. |
| Propose infrastructure and vendor selection; implement CMS and role flows; provide staging reviews. | Provide prompt consolidated feedback and sign-off through either of the Client’s authorised representatives named in clause 15.2; confirm reviewer and juror operating procedures. |

**Assumptions:** one competition edition in 2027, with the platform built for reuse in future Prize editions (the Client can set up a new edition, including dates, challenges, page copy, jurors and Rules version, through the admin console without new development, with earlier editions’ entries and results archived); infrastructure sized for 5,000–8,000 entrants (the planning envelope in Proposal v1.1 of 4 November 2026; a sizing assumption, not a tested concurrency guarantee); one ACG reviewer screening entries; up to 27 jurors; English/French only; 10 challenge categories; no entrant fee or payment gateway; legal Rules and Privacy Policy supplied by ACG; ceremony video externally hosted for embedding.

**Out of scope unless explicitly priced:** writing/translating legal and marketing copy; content photography/video production; off-platform CRM and payment integrations; bespoke presentation/video conferencing or transcoding; independent third-party security certification; external legal/GDPR advice; infrastructure, email and licensed-service charges (payable by the Client directly to the provider, see section 12B); additional languages or unlisted workflows.

## **Frozen scope and separately charged changes**

The deliverables, requirements, assumptions and exclusions stated in this Agreement constitute the final, frozen scope of work. Any request outside that scope is not included in the fixed project fee and will be separately estimated, charged and undertaken only after ACG approves the additional cost and any schedule impact in writing.