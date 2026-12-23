#!/usr/bin/env python3
"""Builds six multi-page (MPA) mockups from:
   - _src/0X-*.html   each direction's original Home page, header, footer and theme CSS
   - shared/components.css + shared/site.js   shared inner-page components and behaviour
   - the page content below (verbatim from Attachments C and D; unconfirmed items marked TBC)
Run:  python3 _build/build.py   (from the mockups folder)
"""
import re, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_src"

# ---------------------------------------------------------------- content
CH = [
 ("Revenue Innovation","How would you ensure a sport and entertainment district in an African city generates revenue 365 days a year?"),
 ("Technology & Smart Districts","How can technology make a sport district smarter, greener, and more profitable?"),
 ("Entertainment Programming","What entertainment programming model would fill a 15,000-seat arena in Africa 200 nights a year?"),
 ("Job Creation & Local Economy","How can a sport district create 5,000 permanent jobs in a city of one million people?"),
 ("Financial Innovation","What financial innovation could make sport infrastructure in Africa self-sustaining without public subsidy?"),
 ("Hospitality & Tourism Integration","How would you design a hospitality ecosystem within a sport district that maximises occupancy and visitor spend year-round?"),
 ("Youth & Talent Development","What academy and training model within a sport district would produce the highest return on investment, both in talent and in revenue?"),
 ("Broadcast, Media & Content","How can a sport district generate its own content and media revenue streams independently from third-party broadcasters?"),
 ("Sustainability & Climate Resilience","How would you design a sport district in a tropical African climate to achieve net-zero operations while remaining commercially viable?"),
 ("Naming Rights, Sponsorship & Brand Partnerships","What sponsorship and brand partnership architecture would maximise commercial revenue across all assets within a sport district?"),
]
CRIT = [("Financial sustainability impact",30),("Originality",20),("Feasibility and readiness",20),("Relevance to African contexts",15),("Social and economic impact",15)]
DATES = [("15 January 2027","Submissions open"),("17 February 2027","Jury announced"),("3 March 2027","Jury chair announced"),
         ("15 April 2027, 23:59 GMT","Submissions close"),("2 June 2027","10 finalists announced; virtual presentations to the jury"),
         ("15 June 2027","3 finalists announced"),("12 July 2027","Winner announced at the prize ceremony")]
FAQ = [
 ("Can I enter more than one challenge?","Yes. Each response is a separate entry. You may submit one entry per challenge."),
 ("Do I have to be African or based in Africa?","No. The Prize is open worldwide. Your idea must address sport infrastructure in Africa."),
 ("Can I enter as a team?","Yes, up to 5 people. The team lead submits and confirms that every member agrees to the <a href=\"rules.html\">Official Rules</a>."),
 ("Can companies enter?","Yes, through a named individual who is authorised to accept the rules on the company's behalf."),
 ("What language can I use?","English or French."),
 ("Is there an entry fee?","No."),
 ("Who decides the winners?","An independent international jury drawn from ACG's Advisory Board and chaired by Fatma Samoura, using the published criteria."),
 ("What visibility will I get?","Visibility is one of the most valuable things the Prize offers. The 10 finalists, the 3 finalists and the winner are announced and profiled through APO Group, which reaches more than 450,000 journalists across 54 African markets. The winner also receives one year of free press release distribution by APO Group."),
 ("Is my submission confidential?","No. This is a public competition designed to put ideas and the people behind them in front of the world, so nothing submitted is treated as confidential. Enter ideas you are ready to see shared."),
 ("How will my personal data be used?","As described in our <a href=\"privacy.html\">Privacy Policy</a>."),
 ("What happens after the Prize?","The Prize is a gateway to real projects. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects."),
 ("Who owns my idea after I submit?","You do. You keep full ownership of your submission. ACG receives only a limited licence to review, judge and promote it, as set out in section 9 of the <a href=\"rules.html#r9\">Official Rules</a>. Ideas and concepts as such belong to no one, so ACG remains free to develop similar ideas; using your actual work would require an agreement with you."),
]
FOUNDER = [
 "Nicolas Pompigne-Mognard is a Franco-Gabonese entrepreneur and the founder of APO Group and African Collaborations Group (ACG). He has been recognised among the 100 Most Influential Africans in 2023 and again in 2024, and has been featured in international media including CNN, Forbes, Forbes Africa, and CNBC Africa.",
 "In 2022, Nicolas was appointed as a member of the FIFA Task Force for Infrastructure Development in Africa, created to support FIFA President Gianni Infantino’s vision of accelerating FIFA-standard sport infrastructure development across the continent. Through that process, he was personally mandated by President Infantino to develop an integrated sport and entertainment district concept for Africa. Building on that experience, he founded African Collaborations Group (ACG) to focus on originating bankable sport and entertainment district projects, moving beyond single-venue development models towards mixed-use, revenue-generating and financially sustainable district ecosystems.",
 "Nicolas holds advisory and governance roles across the wider sport, business, and Africa investment ecosystem. He serves as a Senior Advisory Board Member of the Canada-Africa Chamber of Business, Strategic Advisor to the Chief Executive Officer of the Royal African Society of the United Kingdom (RAS), and Strategic Advisor to the European Union-Africa Chamber of Commerce (EUACC). He is also a Member of the Africa Tech Festival/AfricaCom Leadership Council.",
 "He sits on the Advisory Boards of the African Energy Chamber (AEC), the Critical Minerals Africa Group (CMAG), the World Football Summit (WFS), the Future Hospitality Summit (FHS) (formerly the Africa Hotel Investment Forum, AHIF), and the Africa Women Innovation &amp; Entrepreneurship Forum (AWIEF).",
 "He is a Member of the Pan-African Ubuntu Circle of The ONE Campaign, and an International Committee Member of the All Africa Music Awards (AFRIMA). He also serves as Special Advisor to the President of Rugby Africa, the governing body of rugby in Africa.",
 "Previously, Nicolas was an Advisory Board Member of the EurAfrican Forum (2019 to 2025), a Member of the Sports Africa Investment Summit (SAIS) Advisory Committee (2024 to 2025), and an Advisory Board Member of the Bloomberg New Economy Gateway Africa conference (2023). He also served as a semi-final judge of Africa’s Business Heroes (also known as the Jack Ma Prize for Africa) in 2020 and 2021.",
]

# Proposed images (verified free under the Unsplash License; see evaluations/). No person photos.
IMGS = {
 "A":("photo-1780445392447-1d3649d042b4","Mbombela Stadium, South Africa","Sergio Martins"),
 "B":("photo-1780445392443-e9ef6d7e1dac","Mbombela Stadium, South Africa","Sergio Martins"),
 "C":("photo-1708674286294-d0b434becea3","Teslim Balogun Stadium, Lagos, Nigeria","Vitalis Nwenyi"),
 "D":("photo-1761342611712-e3e2e790f787","Stade Félix Éboué","Valdhy Mbemba"),
 "E":("photo-1648708511872-5426c0f29c27","Kigali Arena, Rwanda","Ifeoluwa B."),
 "F":("photo-1574907060871-4555aa8aca75","Kigali, Rwanda","Christian Rebero Twahirwa"),
 "H":("photo-1569706971306-de5d78f6418e","Lagos, Nigeria","Namnso Ukpanah"),
 "I":("photo-1593717191400-84f38ee95485","Victoria Island, Lagos, Nigeria","Seun Idowu"),
}
def iurl(k, w=1600): return f"https://images.unsplash.com/{IMGS[k][0]}?auto=format&fit=crop&w={w}&q=70"
def icredit(k): return f'Proposed image: {IMGS[k][1]}, {IMGS[k][2]} / Unsplash <span class="x-tag">ACG approval TBC</span>'

def T(s): return f'<span class="tbc">{s}</span>'
def CTA(): return '<a class="x-btn x-btn-cta" data-cta href="submit.html">Submit your idea</a>'
def head(h1, lede="", extra=""):
    l = f'<p class="x-lede">{lede}</p>' if lede else ""
    return f'<div class="x-page-head"><div class="wrap"><h1 class="x-h">{h1}</h1>{l}{extra}</div></div>'
def sec(inner, cls=""): return f'<section class="x-sec {cls}"><div class="wrap">{inner}</div></section>'
def cols(h2, body): return sec(f'<div class="x-cols"><h2 class="x-h">{h2}</h2><div>{body}</div></div>')
CLOSING = '<section class="x-closing"><div class="wrap"><h2 class="x-h">Build the future of sport in Africa.</h2>' + CTA() + '</div></section>'

def page_prize():
    return head("A global competition for Africa's sport infrastructure",
        "The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.") + \
    sec('<div class="x-cols"><div class="x-ph" style="aspect-ratio:4/5;max-width:360px">Supporting image<br>TBC, supplied by ACG</div><div>'
        '<p class="x-lede">Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.</p>'
        '<div class="x-chips" style="margin-top:20px"><span class="x-chip">10 challenges</span><span class="x-chip">10 finalists</span><span class="x-chip">3 finalists</span><span class="x-chip">1 winner</span></div></div></div>') + \
    cols("Who can enter", '<p class="x-lede">Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.</p>') + \
    cols("What we are looking for", '<p class="x-lede">Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.</p>') + \
    cols("Before you enter", '<div class="x-note"><p class="x-lede" style="margin-bottom:16px">Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.</p><a class="x-btn x-btn-sec" href="rules.html">Official Rules</a></div>') + \
    cols("A gateway to real projects", '<p class="x-lede">The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.</p>') + CLOSING

def page_challenges():
    idx = "".join(f'<li><a href="#c{i+1}"><b>{i+1}</b>{html.escape(t)}</a></li>' for i,(t,q) in enumerate(CH))
    opts = "".join(f'<option value="{i+1}">{i+1}. {html.escape(t)}</option>' for i,(t,q) in enumerate(CH))
    blocks = "".join(
        f'<article class="x-ch-block" id="c{i+1}"><span class="x-num">{i+1}</span><div><h2 class="x-h">{html.escape(t)}</h2><blockquote>{q}</blockquote>'
        f'<a class="x-btn x-btn-cta" data-open-only href="submit.html?c={i+1}">Enter this challenge</a>'
        f'<span class="x-small x-muted" data-closed-only>{T("Closed-state behaviour TBC")}</span></div></article>' for i,(t,q) in enumerate(CH))
    return head("10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.") + \
      sec(f'<div class="x-ch-layout"><ol class="x-ch-index" aria-label="Challenges">{idx}</ol><div><div class="x-jump"><label class="x-small x-muted" for="jump">Jump to a challenge</label><select id="jump" data-jump>{opts}</select></div>{blocks}</div></div>') + CLOSING

def page_prizes():
    return head("Recognition that travels across a continent") + sec(
     '<div class="x-tiers"><div class="x-tier x-tier-win"><div><p class="x-tier-label">Winner</p><p class="x-amt">USD ' + T("[amount]") + '</p></div>'
     '<ul><li>One year of free press release distribution by APO Group</li><li>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</li><li>Continental media coverage</li><li>The opportunity to explore taking the idea forward with ACG</li></ul></div>'
     '<div class="x-tier"><p class="x-tier-label">3 finalists</p><p class="tbc" style="display:inline-block;padding:12px;margin:0">To be confirmed by ACG</p></div>'
     '<div class="x-tier"><p class="x-tier-label">10 finalists</p><ul><li>Announcement through APO Group</li><li>The chance to present virtually to the jury</li><li>Possible invitation to explore collaboration with ACG</li></ul></div></div>'
     '<div class="x-note" style="margin-top:40px"><p style="margin:0 0 10px">All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner\'s country are the winner\'s responsibility. See the Official Rules for details.</p><a href="rules.html#r7" style="font-weight:700">Official Rules</a></div>') + CLOSING

def page_enter():
    colors = ["var(--x-ink)","var(--x-brand)","color-mix(in srgb,var(--x-brand) 70%,#fff)","color-mix(in srgb,var(--x-brand) 45%,#fff)","color-mix(in srgb,var(--x-brand) 25%,#fff)"]
    inks = ["var(--x-bg)","var(--x-brand-ink)","#fff","#111","#111"]
    bar = "".join(f'<span style="width:{w}%;background:{colors[i]};color:{inks[i]}">{w}%</span>' for i,(c,w) in enumerate(CRIT))
    rows = "".join(f'<tr><td><span class="x-sw" style="background:{colors[i]}"></span>{c}</td><td>{w}%</td></tr>' for i,(c,w) in enumerate(CRIT))
    return head("How to Enter", "", '<p class="x-small" style="margin-top:8px">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>') + \
     sec('<ol class="x-steps">'
        '<li><h3 class="x-h">Choose your challenge.</h3><p>Read the 10 challenges and pick one or more.</p></li>'
        '<li><h3 class="x-h">Prepare your entry.</h3><p>A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.</p><div class="x-chips"><span class="x-chip">PDF ≤ 10 pages</span><span class="x-chip">PDF ≤ 20 slides</span><span class="x-chip">≤ 20 MB</span><span class="x-chip">EN or FR</span></div></li>'
        '<li><h3 class="x-h">Create an account.</h3><p>Register on this site as an individual or team lead.</p></li>'
        '<li><h3 class="x-h">Accept the Official Rules.</h3><p>Read them, including the section on intellectual property and collaboration, and confirm your acceptance.</p></li>'
        '<li><h3 class="x-h">Submit before ' + T("15 April 2027") + ', 23:59 GMT.</h3><p>You will receive an email confirmation with a timestamp.</p></li></ol>') + \
     cols("Tips for a strong entry", '<ul class="x-tips"><li>answer the challenge question directly;</li><li>show the numbers (revenue, costs, jobs, timelines);</li><li>explain how it works in an African city specifically;</li><li>and say what it would take to pilot.</li></ul>') + \
     cols("Judging criteria", f'<div class="x-wbar" role="img" aria-label="Weights: 30, 20, 20, 15, 15 percent">{bar}</div><table class="x-crit"><thead><tr><th>Criterion</th><th>Weight</th></tr></thead><tbody>{rows}</tbody></table><div style="margin-top:32px">{CTA()}</div>')

def page_dates():
    lis = "".join(f'<li data-i="{i}"><span class="x-d">{T(d)}</span><span class="x-dot" aria-hidden="true"></span><span>{m} <span class="x-st" hidden></span></span></li>' for i,(d,m) in enumerate(DATES))
    return head("Key Dates", "", '<p class="x-small" style="margin-top:8px">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>') + \
        sec(f'<ol class="x-tl" data-tl>{lis}</ol>') + CLOSING

def page_jury():
    cards = "".join(f'<button class="x-jcard" data-bio="{i}"><div class="x-ph">Photo TBC</div><div class="x-t"><strong class="tbc">[Name]</strong><p class="x-small x-muted" style="margin:4px 0 0">{T("[Title, organisation]")}</p></div></button>' for i in range(8))
    return head("An independent international jury", "The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists.") + \
      sec('<div data-members-pre><p class="x-hold">The jury will be announced on ' + T("17 February 2027") + '.</p></div>'
          '<div data-members-post>'
          '<div data-chair-only class="x-chair"><div class="x-ph">Chair portrait TBC</div><div><p class="x-small x-muted" style="margin:0 0 6px">Jury Chair</p><h2 class="x-h">Fatma Samoura</h2>'
          '<p class="x-lede" style="margin-bottom:20px">Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.</p>'
          '<button class="x-btn x-btn-sec" data-bio="chair">Read full bio</button></div></div>'
          '<div data-prechair-only><p class="x-hold">Jury chair to be announced on ' + T("3 March 2027") + '.</p></div>'
          f'<div class="x-jgrid">{cards}<p class="x-small x-muted" style="grid-column:1/-1">One card per confirmed juror (photo, name, role, full bio). {T("Names, roles, photos and bios TBC")}</p></div></div>') + CLOSING

def page_faq():
    items = "".join(f'<details id="q{i+1}"><summary>{q}</summary><div class="x-a">{a}</div></details>' for i,(q,a) in enumerate(FAQ))
    return head("FAQ") + sec(f'<div class="x-faq">{items}</div>') + CLOSING

def page_about():
    f = FOUNDER
    return head("About") + \
     sec('<div class="x-orgs">'
       '<div class="x-org"><div class="x-ph">ACG logo TBC</div><h2 class="x-h" style="font-size:26px;margin:0">African Collaborations Group (ACG)</h2><p>African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa. ' + T("Approved boilerplate TBC") + '</p><a class="x-small" href="#" style="font-weight:700">ACG website <span class="x-tag">URL TBC</span></a></div>'
       '<div class="x-org"><div class="x-ph">APO Group logo TBC</div><h2 class="x-h" style="font-size:26px;margin:0">APO Group, strategic partner</h2><p>APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA’s pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets.</p><a class="x-small" href="#" style="font-weight:700">APO Group website <span class="x-tag">URL TBC</span></a></div></div>') + \
     sec('<div class="x-founder"><div class="x-ph">Founder portrait<br>TBC</div><div class="x-prose">'
       '<h2 class="x-h">Nicolas Pompigne-Mognard <span class="x-tag">section heading TBC</span></h2>'
       f'<p class="x-lede">{f[0]}</p><div class="x-pull"><p>{f[1]}</p></div>'
       f'<details><summary>Read more</summary><p>{f[2]}</p><p>{f[3]}</p><p>{f[4]}</p><p>{f[5]}</p></details></div></div>') + CLOSING

def page_rules():
    ids = [str(i) for i in range(1,15)] + ["partB"]
    refs = {"3":" (Referenced from the entry form: eligibility.)","7":" (Referenced from Prizes: prize payment.)","9":" (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)"}
    toc = "".join(f'<li><a href="#r{x}">{"Part B" if x=="partB" else "Section "+x} {T("title TBC")}</a></li>' for x in ids)
    body = "".join(f'<section id="r{x}"><h2 class="x-h">{"Part B" if x=="partB" else x+"."} {T("Section title TBC")}</h2><p class="x-muted">Full text of the Official Rules — to be provided by ACG.{refs.get(x,"")}</p></section>' for x in ids)
    return head("Official Rules", "", '<p class="x-small" style="margin:8px 0 16px">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="x-btn x-btn-sec" href="#" aria-disabled="true" style="color:inherit;border-color:currentColor;background:transparent">Download PDF <span class="x-tag">file TBC</span></a>') + \
        sec(f'<div class="x-legal-doc"><ol class="x-toc">{toc}</ol><div>{body}</div></div>')

def page_privacy():
    return head("Privacy Policy", "", '<p class="x-small" style="margin-top:8px">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>') + \
        sec('<div class="x-legal-doc"><ol class="x-toc"><li><a href="#p1">' + T("Section titles TBC") + '</a></li></ol><div><section id="p1"><h2 class="x-h">' + T("Section TBC") + '</h2><p class="x-muted">Long-form text supplied by ACG.</p></section></div></div>')

def page_contact():
    return head("Contact") + sec('<div class="x-contact"><div class="x-ccard"><h2 class="x-h">Contact</h2><a class="tbc" href="#" style="font-size:20px;font-weight:700">[contact email]</a></div>'
        '<div class="x-ccard"><h2 class="x-h">Media enquiries</h2><a class="tbc" href="#" style="font-size:20px;font-weight:700">[APO Group press contact]</a></div></div>')

def page_submit():
    return '<div data-open-only>' + head("Submit your idea", "", '<p class="x-small" style="margin-top:8px">' + T("Page intro copy TBC") + '</p>') + \
     sec('<div class="x-sub-layout"><aside><ul class="x-facts">'
         '<li><span>Time to complete</span><b>About 10 minutes once the entry PDF is ready</b></li>'
         '<li><span>Entry fee</span><b>No</b></li>'
         '<li><span>Format</span><b>PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB</b></li>'
         '<li><span>Language</span><b>English or French</b></li>'
         '<li><span>Deadline</span><b>' + T("15 April 2027") + ', 23:59 GMT</b></li></ul>'
         '<p class="x-small x-muted" style="margin-top:12px">Left-hand fact labels are layout labels — wording ' + T("TBC") + '; values are from Attachments C/D.</p></aside>'
         '<div class="x-panel" data-x-form></div></div>') + '</div>' + \
     '<div data-closed-only>' + head("Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".") + '</div>'

def page_finalists():
    cards = "".join(f'<article class="x-fcard" data-fin="{i}"><div class="x-ph">Finalist photo TBC</div><div class="x-t"><span class="x-ribbon">3 finalists <span class="x-tag">label TBC</span></span><h3 class="x-h tbc" style="display:inline-block">[Name]</h3><p class="x-small x-muted" style="margin:6px 0">{T("[Country]")} · {T("[Challenge]")}</p><p class="x-small" style="margin:0">{T("50-word summary approved by the finalist")}</p></div></article>' for i in range(10))
    return head("Meet the 10 finalists.") + sec('<div data-pre-finalists><p class="x-hold">' + T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027") + f'</p></div><div data-post-finalists><div class="x-fgrid">{cards}</div></div>')

def page_winner():
    return head("The 2027 winner.") + sec('<div data-pre-winner><p class="x-hold">' + T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027") + '</p></div>'
      '<div data-post-winner><div class="x-chair"><div class="x-ph">Winner photo TBC</div><div><h2 class="x-h tbc" style="display:inline-block">[Winner name]</h2>'
      '<blockquote class="x-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="x-muted">Jury chair</p></div></div>'
      '<h2 class="x-h" style="margin-top:64px">Ceremony replay</h2><div class="x-video x-ph">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="x-play" aria-label="Play ceremony replay">▶</button></div></div>')

# ---------------------------------------------------------------- shared copy blocks (verbatim, Attachments C/D) for direction-specific pages
PRIZE_INTRO = "The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group."
EACH_YEAR = "Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner."
WHO = "Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy."
LOOKING = "Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish."
BEFORE = "Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea."
GATEWAY = "The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa."
SCORE = [("10","challenges"),("10","finalists"),("3","finalists"),("1","winner")]
WIN_REWARDS = ["One year of free press release distribution by APO Group","Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG","Continental media coverage","The opportunity to explore taking the idea forward with ACG"]
TEN_REWARDS = ["Announcement through APO Group","The chance to present virtually to the jury","Possible invitation to explore collaboration with ACG"]
PAY_NOTE = "All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner's country are the winner's responsibility. See the Official Rules for details."
STEPS = [("Choose your challenge.","Read the 10 challenges and pick one or more."),
         ("Prepare your entry.","A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French."),
         ("Create an account.","Register on this site as an individual or team lead."),
         ("Accept the Official Rules.","Read them, including the section on intellectual property and collaboration, and confirm your acceptance."),
         (None,"You will receive an email confirmation with a timestamp.")]
def step5(): return "Submit before " + T("15 April 2027") + ", 23:59 GMT."
CHIPS = ["PDF ≤ 10 pages","PDF ≤ 20 slides","≤ 20 MB","EN or FR"]
TIPS = ["answer the challenge question directly;","show the numbers (revenue, costs, jobs, timelines);","explain how it works in an African city specifically;","and say what it would take to pilot."]
JURY_INTRO = "The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists."
CHAIR_BIO = "Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated."
ACG_TXT = "African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa."
APO_TXT = "APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA’s pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets."
def facts(): return [("Time to complete","About 10 minutes once the entry PDF is ready"),("Entry fee","No"),
    ("Format","PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB"),("Language","English or French"),("Deadline", T("15 April 2027") + ", 23:59 GMT")]
FACTS_NOTE = 'Fact labels are layout labels — wording <span class="tbc">TBC</span>; values are from Attachments C/D.'
RULE_IDS = [str(i) for i in range(1,15)] + ["partB"]
RULE_REFS = {"3":" (Referenced from the entry form: eligibility.)","7":" (Referenced from Prizes: prize payment.)","9":" (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)"}
# every challenge has a photo (no people); some photos repeat
IMGMAP = {1:"A", 2:"I", 3:"F", 4:"D", 5:"H", 6:"E", 7:"C", 8:"F", 9:"B", 10:"E"}

PAGES = [("prize","The Prize",page_prize),("challenges","The 10 Challenges",page_challenges),("prizes","Prizes & Benefits",page_prizes),
         ("enter","How to Enter",page_enter),("dates","Key Dates",page_dates),("jury","The Jury",page_jury),("faq","FAQ",page_faq),
         ("about","About",page_about),("rules","Official Rules",page_rules),("privacy","Privacy Policy",page_privacy),("contact","Contact",page_contact),
         ("submit","Submit",page_submit),("finalists","Finalists",page_finalists),("winner","Winner",page_winner)]

# ---------------------------------------------------------------- directions (tokens for the shared components)
BASE_TOKENS = dict(sticky="110px")
DIRS = [
 dict(slug="01-architectural-editorial", name="01 Architectural Editorial", t=dict(
   bg="#FFFFFF",surface="#F4F5F4",ink="#202523",muted="#5A605C",line="#C9CCCA",brand="#174D39",**{"brand-ink":"#fff"},accent="#174D39",**{"accent-ink":"#fff","accent-on-dark":"#FFFFFF","accent-line":"#174D39"},
   dark="#202523",**{"dark-ink":"#FFFFFF"},num="#174D39",tbc="#B0702A",radius="2px",display="'Manrope',system-ui,sans-serif",dw="700",dt="none",dl="-.02em",dv="normal",
   body="'Inter',system-ui,sans-serif",**{"head-bg":"#FFFFFF","head-ink":"#202523","head-rule":"1px solid #202523","ph-a":"#EDEEED","ph-b":"#EDEEED"},tint="#E6ECE6",input="#8E948F",focus="#174D39",
   **{"btn-family":"'Manrope',sans-serif","btn-size":"15px","btn-transform":"none","h1max":"5rem"}),
   extra="nav a[aria-current=page]{color:#174D39;box-shadow:inset 0 -2px 0 #174D39}.x-closing .x-btn-cta{background:#FFFFFF;color:#174D39;border-color:#FFFFFF}"),
 dict(slug="02-sports-editorial", name="02 Sports Editorial", t=dict(
   bg="#FFFFFF",surface="#fff",ink="#151515",muted="#5D5D58",line="#DADADA",brand="#174D39",**{"brand-ink":"#fff"},accent="#D4FA38",**{"accent-ink":"#151515","accent-on-dark":"#D4FA38","accent-line":"#174D39"},
   dark="#151515",**{"dark-ink":"#fff"},num="#174D39",tbc="#C9821B",radius="6px",display="'Barlow Condensed',Impact,sans-serif",dw="800",dt="uppercase",dl="0",dv="normal",
   body="'Inter',system-ui,sans-serif",**{"head-bg":"#151515","head-ink":"#fff","head-rule":"none","ph-a":"#EEEEEE","ph-b":"#F3F2EC"},tint="#F1F3F2",input="#8F8F88",focus="#174D39",
   **{"btn-family":"'Barlow Condensed',sans-serif","btn-size":"19px","btn-transform":"uppercase","h1max":"6.5rem"}),
   extra="nav a[aria-current=page]{color:#D4FA38;opacity:1}.x-page-head .x-btn-sec{color:#fff;border-color:#fff}"),
 dict(slug="03-contemporary-pan-african", name="03 Contemporary Pan-African", t=dict(
   bg="#FFFFFF",surface="#fff",ink="#131513",muted="#55605A",line="#D8DDDA",brand="#102C24",**{"brand-ink":"#FFFFFF"},accent="#E7FF43",**{"accent-ink":"#131513","accent-on-dark":"#E7FF43","accent-line":"#E96B35"},
   dark="#102C24",**{"dark-ink":"#FFFFFF"},num="#E96B35",tbc="#C4521F",radius="10px",display="'Barlow Condensed',sans-serif",dw="800",dt="none",dl="0",dv="normal",
   body="'Manrope',system-ui,sans-serif",**{"head-bg":"#102C24","head-ink":"#FFFFFF","head-rule":"6px solid #E96B35","ph-a":"#ECEFED","ph-b":"#ECEFED"},tint="#EAEFE6",input="#8C918C",focus="#E96B35",
   **{"btn-family":"'Manrope',sans-serif","btn-size":"16px","btn-transform":"none","h1max":"6rem"}),
   extra="nav a[aria-current=page]{color:#E7FF43}.x-page-head .x-btn-sec{color:#FFFFFF;border-color:#FFFFFF}.x-btn-cta{border-color:#131513}"),
 dict(slug="04-swiss-athletic-typography", name="04 Swiss Athletic Typography", t=dict(
   bg="#FFFFFF",surface="#fff",ink="#111111",muted="#5B5B57",line="#D1D1CC",brand="#111111",**{"brand-ink":"#FFFFFF"},accent="#D4FA38",**{"accent-ink":"#111","accent-on-dark":"#D4FA38","accent-line":"#111"},
   dark="#111111",**{"dark-ink":"#FFFFFF"},num="#111111",tbc="#A3640F",radius="0px",display="'Inter','Helvetica Neue',Arial,sans-serif",dw="800",dt="none",dl="-.04em",dv="normal",
   body="'Inter','Helvetica Neue',Arial,sans-serif",**{"head-bg":"#FFFFFF","head-ink":"#111","head-rule":"2px solid #111","ph-a":"#EEEEEE","ph-b":"#FFFFFF"},tint="#F0F6D8",input="#777",focus="#111",
   **{"btn-family":"'Inter',sans-serif","btn-size":"15px","btn-transform":"none","h1max":"6rem"}),
   extra="nav a[aria-current=page]{text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:2px}.x-btn-cta{border-color:#111}.x-sec+.x-sec{border-top:2px solid #111}"),
 dict(slug="05-cinematic-sports", name="05 Cinematic Sports", t=dict(
   bg="#FFFFFF",surface="#fff",ink="#101412",muted="#5A615C",line="#DFE1E0",brand="#3D5A1A",**{"brand-ink":"#fff"},accent="#D4FA38",**{"accent-ink":"#101412","accent-on-dark":"#D4FA38","accent-line":"#3D5A1A"},
   dark="#101412",**{"dark-ink":"#FFFFFF"},num="#3D5A1A",tbc="#B26A12",radius="6px",display="'Barlow Condensed',sans-serif",dw="800",dt="uppercase",dl="0",dv="normal",
   body="'Manrope',system-ui,sans-serif",**{"head-bg":"#101412","head-ink":"#FFFFFF","head-rule":"none","ph-a":"#EDEEED","ph-b":"#EDEEED"},tint="#EAF0DF",input="#8E948F",focus="#3D5A1A",
   **{"btn-family":"'Barlow Condensed',sans-serif","btn-size":"18px","btn-transform":"uppercase","h1max":"6.5rem"}),
   extra="header{position:sticky!important;top:0}body.x-home .open{margin-top:-76px}body:not(.x-home) header{background:rgba(16,20,18,.96)}"
         "nav a[aria-current=page]{color:#D4FA38;opacity:1}.x-page-head{padding-top:clamp(64px,9vw,128px)}.x-page-head .x-btn-sec{color:#FFFFFF;border-color:#FFFFFF}"),
 dict(slug="06-recommended-365", name="06 Recommended “365”", t=dict(
   bg="#FFFFFF",surface="#fff",ink="#12301F",muted="#56675D",line="#D3DBD5",brand="#1F6B45",**{"brand-ink":"#fff"},accent="#FFC83D",**{"accent-ink":"#12301F","accent-on-dark":"#FFC83D","accent-line":"#FFC83D"},
   dark="#12301F",**{"dark-ink":"#FFFFFF"},num="#1F6B45",tbc="#B4560F",radius="4px",display="'Archivo',system-ui,sans-serif",dw="800",dt="none",dl="-.02em",dv='"wdth" 118',
   body="'Archivo',system-ui,sans-serif",**{"head-bg":"#FFFFFF","head-ink":"#12301F","head-rule":"1px solid #D3DBD5","ph-a":"#EDEFEE","ph-b":"#EDEFEE"},tint="#EEF3EF",input="#9DAAA2",focus="#1F6B45",
   **{"btn-family":"'Archivo',sans-serif","btn-size":"16px","btn-transform":"none","h1max":"4.8rem"}),
   extra=".x-btn{font-variation-settings:'wdth' 108}"),
]

# ---------------------------------------------------------------- helpers
NAVMAP = {"The Prize":"prize.html","Challenges":"challenges.html","Prizes":"prizes.html","How to Enter":"enter.html","Jury":"jury.html","FAQ":"faq.html"}
FOOTMAP = {"Official Rules":"rules.html","Privacy Policy":"privacy.html","Contact":"contact.html"}

def relink(s, page):
    # 06-style hash routes
    s = re.sub(r'href="#/challenges/(\d+)"', r'href="challenges.html#c\1"', s)
    s = re.sub(r'href="#/submit\?c=(\d+)"', r'href="submit.html?c=\1"', s)
    s = re.sub(r'href="#/rules/(\w+)"', r'href="rules.html#r\1"', s)
    s = re.sub(r'href="#/(\w+)"', r'href="\1.html"', s)
    s = s.replace('href="#/"', 'href="index.html"')
    # nav labels
    def nav(m):
        pre, post, label = m.group(1), m.group(2), m.group(3)
        target = NAVMAP[label]
        cur = ' aria-current="page"' if target == page + ".html" else ""
        pre = re.sub(r'\s*aria-current="[^"]*"', '', pre); post = re.sub(r'\s*aria-current="[^"]*"', '', post)
        return f'<a{pre}href="{target}"{post}{cur}>{label}</a>'
    s = re.sub(r'<a([^>]*?)href="[^"]*"([^>]*)>(The Prize|Challenges|Prizes|How to Enter|Jury|FAQ)</a>', nav, s)
    for label, target in FOOTMAP.items():
        s = re.sub(rf'<a([^>]*?)href="[^"]*"([^>]*)>{label}</a>', rf'<a\1href="{target}"\2>{label}</a>', s)
    s = re.sub(r'<a class="logo" href="[^"]*"', '<a class="logo" href="index.html"', s)
    s = re.sub(r'<a class="login" href="[^"]*"', '<a class="login" href="submit.html"', s)
    def cta(m):
        attrs = m.group(1)
        attrs = re.sub(r'href="[^"]*"', 'href="submit.html"', attrs)
        if "data-cta" not in attrs: attrs += " data-cta"
        return f"<a{attrs}>Submit your idea</a>"
    s = re.sub(r'<a([^>]*)>Submit your idea</a>', cta, s)
    s = re.sub(r'<a([^>]*?)href="[^"]*"([^>]*)>Explore the challenges</a>', r'<a\1href="challenges.html"\2>Explore the challenges</a>', s)
    s = re.sub(r'<a([^>]*?)href="[^"]*"([^>]*)>Meet the jury</a>', r'<a\1href="jury.html"\2>Meet the jury</a>', s)
    s = s.replace('href="#challenges"', 'href="challenges.html"').replace('href="#prizes"', 'href="prizes.html"').replace('href="#jury"', 'href="jury.html"')
    return s

def grab(pat, s, flags=re.S):
    m = re.search(pat, s, flags)
    return m.group(0) if m else ""

def bridge_css(d):
    toks = ";".join(f"--x-{k}:{v}" for k, v in {**BASE_TOKENS, **d["t"]}.items())
    return f":root{{{toks}}}\n{d['extra']}\n"

def page_doc(d, fonts, page, title, badge, header, main, footer, after=""):
    home = page == "index"
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Mockup {html.escape(d['name'])} | Africa Sport Infrastructure Innovation Prize</title>
{fonts}
<link rel="stylesheet" href="theme.css">
<link rel="stylesheet" href="../shared/components.css">
<link rel="stylesheet" href="bridge.css">
{'<link rel="stylesheet" href="pages.css">' if d.get('_inner') else ''}
</head>
<body data-page="{page}" data-dirname="Mockup {html.escape(d['name'])}"{' class="x-home"' if home else ''}>
{badge}
{header}
{main}
{footer}
{after}
<script src="../shared/site.js"></script>
</body>
</html>
"""

# ---------------------------------------------------------------- direction-specific inner pages
import importlib.util, types
def load_inner(d):
    f = ROOT / "_build" / f"inner_{d['slug'][:2]}.py"
    if not f.exists(): return None, ""
    spec = importlib.util.spec_from_file_location(f.stem, f); mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    css = (ROOT / "_build" / f"inner_{d['slug'][:2]}.css").read_text()
    # visual layer: loaded last, so it refines both the home page and the inner pages
    css += (ROOT / "_build/visual_common.css").read_text() + (ROOT / "_build" / f"visual_{d['slug'][:2]}.css").read_text()
    return mod.make(types.SimpleNamespace(**globals())), css


def art(path, cls="", alt=""):
    """Drawn artwork from shared/art (see art.py)."""
    return f'<img class="art {cls}" src="../shared/art/{path}" alt="{html.escape(alt)}">'
def tokens(h):
    """{{art:01/c1.svg|class|alt}} and {{img:C|class}} in _src, plus {{img-list|class}} for the inline JS lists."""
    h = re.sub(r"\{\{art:([^|}]+)\|?([^|}]*)\|?([^}]*)\}\}", lambda m: art(*m.groups()), h)
    h = re.sub(r"\{\{img:(\w)\|?([^}]*)\}\}", lambda m: _img(m.group(1), m.group(2)), h)
    h = re.sub(r"\{\{credit:(\w)\}\}", lambda m: icredit(m.group(1)), h)
    if "{{credits}}" in h:
        who = list(dict.fromkeys(f"{IMGS[k][1]} ({IMGS[k][2]})" for k in IMGMAP.values()))
        h = h.replace("{{credits}}", "Proposed images of existing venues and cities, not ACG projects: " + "; ".join(who) + '. All via Unsplash <span class="x-tag">ACG approval TBC</span>')
    return h.replace("/*IMGS*/[]", "[" + ",".join("'" + _img(IMGMAP[i], "fill", 1000).replace("'", "") + "'" for i in range(1, 11)) + "]")

def _cap(k, extra=", existing venue, not an ACG project"):
    return f'<span>{IMGS[k][1]}{extra}</span><span>{IMGS[k][2]} / Unsplash, proposed <span class="x-tag">ACG approval TBC</span></span>'
def _img(k, cls="", w=1600, style=""):
    st = f' style="{style}"' if style else ""
    return f'<img class="{cls}" src="{iurl(k,w)}" alt="{html.escape(IMGS[k][1])}"{st}>'
def home_photos(slug, h):
    """Replace the home pages' image placeholders with proposed photos (no people)."""
    def sub(pat, new):
        nonlocal h
        h2 = re.sub(pat, lambda m: m.expand(new) if m.re.groups else new, h, count=1, flags=re.S)
        if h2 == h: print("home photo: no match", slug, pat[:50])
        h = h2
    if slug.startswith("01"):
        sub(r'<div class="ph">Establishing stadium.*?</div>', _img("A", "home-photo", style="aspect-ratio:7/6"))
        sub(r'<span class="tbc">Location, project status, image type</span><span>Caption required \(concept renders labelled as concepts\)</span>', _cap("A"))
    elif slug.startswith("02"):
        sub(r'<div class="ph" aria-hidden="true"><span>Action image.*?</span></div>', f'<div class="hero-photo" role="img" aria-label="{IMGS["A"][1]}">{_img("A","fill")}</div><p class="hero-credit">Proposed image: {IMGS["A"][1]}, {IMGS["A"][2]} / Unsplash <span class="x-tag">ACG approval TBC</span></p>')
    elif slug.startswith("03"):
        sub(r'<div class="ph">Locally grounded.*?</div>', f'<figure class="hero-arch">{_img("H","home-photo")}<figcaption>Proposed image: {IMGS["H"][1]}, {IMGS["H"][2]} / Unsplash <span class="x-tag">ACG approval TBC</span></figcaption></figure>')
    elif slug.startswith("04"):
        sub(r'(<h2>A gateway to real projects</h2>\s*<div class="prose">.*?</div>)', r'\1' + f'<figure class="home-fig">{_img("F","home-photo",style="aspect-ratio:21/9")}<figcaption>Proposed image: {IMGS["F"][1]}, {IMGS["F"][2]} / Unsplash <span class="x-tag">ACG approval TBC</span></figcaption></figure>')
    elif slug.startswith("05"):
        sub(r'<div class="ph" aria-hidden="true"><span>Establishing frame.*?</span></div>', f'<div class="hero-photo" role="img" aria-label="{IMGS["F"][1]}">{_img("F","fill")}</div>')
        sub(r'<button class="pause"[^>]*>.*?</button>', f'<p class="hero-credit">Proposed image: {IMGS["F"][1]}, {IMGS["F"][2]} / Unsplash <span class="x-tag">ACG approval TBC</span></p>')
        sub(r'<div class="ph">Wide architectural frame.*?</div>', _img("C", "home-photo wide-photo"))
        sub(r'<span class="tbc">Caption: location, status, image type</span>', f'Proposed image: {IMGS["C"][1]}, {IMGS["C"][2]} / Unsplash <span class="x-tag">ACG approval TBC</span>')
    elif slug.startswith("06"):
        sub(r'(<h2>A gateway to real projects</h2>\s*)(<p class="lede">.*?</p>)', r'\1<div>\2' + f'<figure class="home-fig">{_img("C","home-photo",style="aspect-ratio:21/9")}<figcaption>Proposed image: {IMGS["C"][1]}, {IMGS["C"][2]} / Unsplash <span class="x-tag">ACG approval TBC</span></figcaption></figure></div>')
    return h

# ---------------------------------------------------------------- build
def build(d):
    src = tokens((SRC / f"{d['slug']}.html").read_text())
    inner, icss = load_inner(d)
    d["_inner"] = bool(inner)
    out = ROOT / d["slug"]; out.mkdir(exist_ok=True)
    fonts = "\n".join(re.findall(r'<link [^>]*>', src.split("</head>")[0]))
    css = re.search(r"<style>(.*?)</style>", src, re.S).group(1)
    (out / "theme.css").write_text(css.strip() + "\n")
    (out / "bridge.css").write_text(bridge_css(d))
    badge = grab(r'<div class="badge"[^>]*>.*?</div>', src)
    header = grab(r'<header.*?</header>(\s*<div class="motif"[^>]*></div>)?', src)
    header = re.sub(r'\s*<div class="drawer" id="drawer">.*?</div>\s*(?=</header>)', '\n', header, flags=re.S)  # 06: drawer is injected by site.js
    footer = grab(r'<footer.*?</footer>', src)
    if d["slug"].startswith("06"):
        home = re.search(r'<template id="p-home">(.*?)</template>', src, re.S).group(1)
        year = "".join('<i class="on"></i>' if i < 25 else "<i></i>" for i in range(365))
        tiles = "".join(f'<a class="tile" href="challenges.html#c{i+1}">{art(f"06/c{i+1}.svg")}<span class="n">{i+1}</span><h3>{html.escape(t)}</h3></a>' for i,(t,q) in enumerate(CH))
        home = home.replace('<div class="year" data-year', f'<div class="year"').replace('aria-label="365 days of a year. 25 are lit: the days a standalone stadium is used. 340 are empty."></div>', f'aria-label="365 days of a year. 25 are lit: the days a standalone stadium is used. 340 are empty.">{year}</div>')
        home = home.replace('<div class="tiles" data-tiles></div>', f'<div class="tiles">{tiles}</div>')
        closing = grab(r'<section class="closing" id="closing">.*?</section>', src)
        home_main = f'<main id="main">{home}</main>\n{closing}'
        home_script = ""
    else:
        home_main = grab(r'<main>.*?</main>', src)
        scripts = re.findall(r"<script>(.*?)</script>", src, re.S)
        js = scripts[-1] if scripts else ""
        js = js.replace('href="#challenges"', 'href="challenges.html#c${i+1}"')
        home_script = f"<script>{js}</script>"
    home_main = home_photos(d["slug"], home_main)
    if inner: (out / "pages.css").write_text(icss)
    # index
    (out / "index.html").write_text(page_doc(d, fonts, "index", "Home", badge, relink(header, "index"),
        relink(home_main, "index"), relink(footer, "index"), relink(home_script, "index")))
    for slug, title, fn in PAGES:
        if inner and slug in inner:
            main = f'<main class="x-main x-inner" id="main">{inner[slug]()}</main>'
        else:
            main = f'<main class="x-main" id="main">{fn()}</main>'
        (out / f"{slug}.html").write_text(page_doc(d, fonts, slug, title, badge, relink(header, slug), main, relink(footer, slug)))
    return out

def index_page():
    rows = "".join(f'<li><a href="{d["slug"]}/index.html"><b>{html.escape(d["name"])}</b></a> <span>— <a href="{d["slug"]}/challenges.html">Challenges</a>, <a href="{d["slug"]}/submit.html">Submit</a> · <a href="{d["slug"]}/jury.html">Jury</a></span></li>' for d in DIRS)
    (ROOT / "index.html").write_text(f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ACG Prize — website mockups</title>
<style>body{{font:16px/1.6 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:48px 20px;color:#1a1a1a;background:#fafafa}}h1{{font-size:28px;margin:0 0 8px}}ul{{padding:0;list-style:none}}li{{padding:14px 0;border-bottom:1px solid #ddd}}a{{color:#1F6B45}}p{{color:#555}}</style></head>
<body><h1>Africa Sport Infrastructure Innovation Prize — website mockups</h1>
<p>Six multi-page mockups (15 pages each). Copy is verbatim from Attachments C and D; dashed outlines mark content not yet confirmed by ACG. Use the “Site state” control at the top of any page to preview lifecycle states — the choice carries across pages.</p>
<ul>{rows}</ul></body></html>""")

if __name__ == "__main__":
    import sys; sys.path.insert(0, str(ROOT / "_build")); import art as artwork
    artwork.write(ROOT / "shared/art")
    for d in DIRS:
        print("built", build(d).name)
    index_page()
