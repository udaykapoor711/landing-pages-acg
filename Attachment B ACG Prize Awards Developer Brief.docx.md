*Attachment B to the ACG Web Partner Briefing Pack, 13 October 2026*

# **Developer Brief: Africa Sport Infrastructure Innovation Prize**

Build a bilingual (English and French) public website with an entry platform, an admin back-office and a jury portal, live by Friday 15 January 2027\. Page copy is in Attachment C (ACG Prize Awards Website Site Map and Page Copy); entry form fields are in Attachment D (ACG Prize Awards Submission Form). The Official Rules (Terms & Conditions) and Privacy Policy will be provided as needed.

## **1\. Scope at a glance**

| Component | Users | Summary |
| :---- | :---- | :---- |
| Public website | Everyone | 13 pages (15 URLs), EN and FR, with content that changes on fixed dates |
| Entry platform | Entrants | Registration, entry form, entrant dashboard |
| Jury portal | Up to 27 jurors | View the 10 finalists, declare conflicts, rank the finalists from 1 to 10 |
| Admin back-office | ACG team | Entry management, eligibility screening and shortlisting by one ACG reviewer, jury management, combined ranking results, exports, content publishing |
| Emails | All | Transactional emails in the entrant's chosen language |

## **2\. Key dates**

| Date | Platform event |
| :---- | :---- |
| \[Proposed: 15 December 2026\] | Content-complete staging site delivered for review |
| \[Proposed: 4 to 12 January 2027\] | Acceptance testing, including full entry and jury test runs |
| Friday 15 January 2027 | Go live; submissions open |
| Wednesday 17 February 2027 | Jury page published (members) |
| Wednesday 3 March 2027 | Jury chair published |
| Thursday 15 April 2027, 23:59 GMT | Submissions close automatically |
| 16 April to 2 June 2027 | Eligibility screening and shortlisting of 10 finalists by ACG |
| Wednesday 2 June 2027 | 10 finalists published; outcome emails sent |
| Tuesday 15 June 2027 | 3 finalists published |
| Monday 12 July 2027 | Winner published |

## **3\. Languages and URLs**

* English at the root (/prize, /challenges) and French under /fr/ (/fr/prix, /fr/defis). Final French slugs to be confirmed with the translator.

* A language switch on every page goes to the same page in the other language.

* Entrant's chosen language sets the language of the form, dashboard and all emails.

* Entries may be submitted in English or French; the jury portal shows the entry language.

* ACG supplies all French translations.

## **4\. Global components**

* **Header:** logo, navigation (The Prize, Challenges, Prizes, How to Enter, Jury, FAQ), language switch, login link.

* **Persistent button:** "Submit your idea" linking to /submit. After the deadline it changes to "See the finalists" (from 2 June) or "See the winner" (from 12 July).

* **Countdown:** days remaining to 15 April 2027, 23:59 GMT. Hidden after the deadline.

* **Footer:** ACG and APO Group logos, links to Official Rules, Privacy Policy and Contact, social links.

* **Cookie banner:** essential cookies always on; analytics cookies only after consent; choice changeable at any time.

## **5\. Page specifications**

| Page | URL | Components, in order | Buttons and links | Assets needed |
| :---- | :---- | :---- | :---- | :---- |
| Home | / | Hero with headline, subheadline, two buttons, countdown; "Why this prize" text; grid of 10 challenge tiles; "What winners receive" list; jury teaser | Submit your idea → /submit; Explore the challenges → /challenges; each tile → /challenges\#n; jury teaser → /jury | Hero image or video; 10 challenge icons |
| The Prize | /prize | Intro; who can enter; what we look for; before you enter | Official Rules → /rules | One supporting image |
| The 10 Challenges | /challenges | 10 numbered blocks, each with an anchor (\#1 to \#10) | Each block: Enter this challenge → /submit with challenge preselected | 10 challenge icons |
| Prizes & Benefits | /prizes | Prize table; payment note | Official Rules → /rules\#7 | None |
| How to Enter | /enter | 5 numbered steps; tips; judging criteria table | Submit your idea → /submit | None |
| Key Dates | /dates | Timeline of milestones | None | None |
| The Jury | /jury | Intro; chair card; grid of 26 member cards | Card opens full bio in a modal | Photo of each juror (ACG supplies) |
| FAQ | /faq | Accordion of 12 questions | Links inside answers to /rules and /privacy | None |
| About | /about | ACG and APO Group descriptions with logos; founder biography | Partner websites | Logos |
| Official Rules | /rules | Long-form text with section anchors (\#1 to \#14, \#partB) | None | Downloadable PDF of the rules |
| Privacy Policy | /privacy | Long-form text with section anchors | None | None |
| Contact | /contact | Contact email and media contact | mailto links | None |
| Submit | /submit | Login or registration, then the multi-step entry form | See section 6 | None |
| Finalists | /finalists | 10 finalist cards; from 15 June, the 3 finalists highlighted | None | Photo of each finalist |
| Winner | /winner | Winner with jury citation; ceremony video embed | None | Winner photos; ceremony video link |

## **6\. Entry platform**

**Registration and login**

* Email and password; email verified by one-time code.

* Password reset by email link.

* Optional: sign in with Google or LinkedIn.

**Entrant dashboard**

* Lists each entry with challenge, title, status (Submitted, Withdrawn, Finalist, Not selected) and submission time.

* Start a new entry for another challenge. Profile and team details prefill from the previous entry.

* Download a PDF receipt and the version of the Official Rules accepted.

* Withdraw an entry until the deadline.

* Shows only challenges not yet entered.

**Entry form**

* All fields, validation and declarations are specified in Attachment D (Submission Form).

* Multi-step with autosave of drafts; a draft is not an entry until submitted.

* Entries cannot be edited after submission.

* The Submit button stays disabled until every required declaration is ticked.

* At the deadline, the form closes automatically; drafts not submitted are not entries.

**File handling**

* Entry files: PDF only, maximum 20 MB. Reject a concept paper over 10 pages or a pitch deck over 20 slides, with a clear error message.

* Scan uploads for malware.

* Store files privately; never expose public URLs.

**Audit trail (required, legal evidence)** For each submitted entry, store and never modify: the entry file and data, submission time (UTC), the version number of the Official Rules accepted, each declaration ticked with its time, the entrant's IP address, and the user agent. The rules must be versioned so the exact text accepted can always be retrieved.

## **7\. Emails**

| Trigger | Recipient | Content |
| :---- | :---- | :---- |
| Registration | Entrant | Verification code |
| Entry submitted | Entrant (and team members, as a copy) | Confirmation as written in Attachment D (Submission Form), with the rules PDF attached |
| Entry withdrawn | Entrant | Confirmation of withdrawal |
| 7 days and 24 hours before deadline | Registered users with drafts | Reminder to submit |
| Finalist selected | Finalist | Congratulations and next steps (text by ACG) |
| Not selected | Other entrants | Thank-you message (text by ACG) |
| Jury invitation | Juror | Portal access link |

Emails are sent in the entrant's chosen language, from a verified domain address, with text editable in the back-office.

## **8\. Jury portal**

* Login by invitation only; two-factor authentication required.

* Judging is in two stages: ACG shortlists 10 finalists in the back-office (section 9), then every juror ranks the same 10 finalists. Jurors never see non-shortlisted entries.

* Each juror sees the 10 finalists, with each entry file and the recording or notes of the finalist's virtual presentation viewable in the browser.

* Before ranking, the juror declares no conflict of interest or flags one for a specific finalist. A juror with a conflict ranks the other finalists only.

* Ranking screen: the juror places the 10 finalists in order from 1 to 10 (for example by drag and drop), with the five published criteria and their weights displayed as guidance: financial sustainability impact 30%; originality 20%; feasibility and readiness 20%; relevance to African contexts 15%; social and economic impact 15%. Optional comment per finalist.

* The juror reviews and submits the ranking; once submitted it is locked, unless an admin reopens it.

* Jurors cannot download entries in bulk.

## **9\. Admin back-office**

* **Entries:** search and filter by challenge, country, language, status and date; view each entry with its audit trail.

* **Screening and shortlisting:** a workflow for one ACG reviewer handling several hundred entries: filter by challenge, country and language; view each entry in the browser; add notes and tags; mark entries Ineligible (with a reason), Not shortlisted or Shortlisted; select the 10 finalists.

* **Jury management:** invite jurors, release the 10 finalists to all jurors at a set time, track who has submitted a ranking, reopen a ranking if needed, send reminders.

* **Results:** combine the jurors' rankings into a final ranking using a method set by ACG before judging (for example, average rank, with a stated tie-break rule), handling jurors who abstained on a conflicted finalist; show each juror's ranking and the combined result; mark the 3 finalists and the winner.

* **Outcome emails:** send finalist and not-selected emails in bulk.

* **Exports:** CSV of entries and entrant data; ZIP of entry files by challenge.

* **Data requests:** export or delete a person's data for privacy requests, keeping the audit trail where the Privacy Policy allows.

* **Content management:** edit all page text in both languages; schedule jury, finalist and winner pages to publish at a set date and time.

* **Roles:** Admin (full access), Screener (entries and eligibility only), Viewer (read only).

## **10\. Data protection and security**

* Host in the European Economic Area.

* HTTPS everywhere; files and personal data encrypted at rest.

* Role-based access; all admin actions logged.

* Daily backups, kept for 30 days.

* Retention periods as set out in the Privacy Policy, with deletion supported.

* Sign a data processing agreement with ACG as the data controller.

## **11\. SEO, sharing and analytics**

* Each page needs a title tag, meta description, and social sharing image and text, in both languages. ACG supplies the text.

* hreflang tags linking the EN and FR versions.

* XML sitemap; allow indexing of public pages only.

* Analytics loaded only after cookie consent. Track entries started, entries submitted, and the "How did you hear about the Prize?" answers.

## **12\. Performance and accessibility**

* Mobile-first: most entrants will be on phones, often on slower connections. Keep pages light and compress images.

* Accessibility: WCAG 2.2 level AA.

* Supported on current versions of Chrome, Safari, Firefox and Edge, on desktop and mobile.

## **13\. Content update schedule**

| Date | Change | Who |
| :---- | :---- | :---- |
| 15 January 2027 | Site live; submissions open | Developer and ACG |
| 17 February 2027 | Publish jury members | ACG, scheduled in CMS |
| 3 March 2027 | Publish jury chair | ACG, scheduled in CMS |
| 15 April 2027, 23:59 GMT | Close forms; switch persistent button and Submit page to closed state | Automatic |
| 2 June 2027 | Publish /finalists; send outcome emails | ACG |
| 15 June 2027 | Highlight 3 finalists | ACG |
| 12 July 2027 | Publish /winner | ACG |

## **14\. What we need from the developer**

* A fixed-price quote and timeline covering sections 1 to 13\.

* Proposed technology and hosting, including whether the entry platform is custom-built or based on an existing awards or competition platform.

* Ongoing support and maintenance terms through the end of the 2027 edition, and reuse for future editions.

* A test plan, including a full end-to-end run of an entry and of shortlisting and jury ranking before go-live.