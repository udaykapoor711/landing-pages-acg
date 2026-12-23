"""05 · Cinematic Sports — bespoke inner pages.
Film-like sequencing: every page opens on a title frame (photo or flat dark), then alternates dark and light chapters. Reading-heavy content (FAQ, rules,
form) sits in light chapters. All copy comes from build.py content (Attachments C/D)."""
import html

def make(C):
    T, CH, CRIT, DATES, FAQ, F = C.T, C.CH, C.CRIT, C.DATES, C.FAQ, C.FOUNDER
    iurl, icredit = C.iurl, C.icredit
    e = html.escape

    def cta(cls="btn btn-a"): return f'<a class="{cls}" data-cta href="submit.html">Submit your idea</a>'
    CD = '<div class="c-cd" data-open-only><b data-days>—</b><span>Submissions close in <span data-days>[X]</span> days (' + T("15 April 2027") + ')</span></div>'

    def frame(h1, lede="", img=None, extra="", short=False):
        img = img or {"How to Enter":"A","Key Dates":"H","An independent international jury":"I","FAQ":"D","About":"C","Meet the 10 finalists.":"F","The 2027 winner.":"B"}.get(h1)
        bg = f'<div class="c-bg" style="background-image:url({iurl(img)})" role="img" aria-label="{e(C.IMGS[img][1])}"></div>' if img else '<div class="c-bg c-tex"></div>'
        cr = f'<p class="c-credit">{icredit(img)}</p>' if img else ""
        l = f'<p class="c-lede">{lede}</p>' if lede else ""
        return f'<section class="c-frame{" c-short" if short else ""}">{bg}<div class="wrap c-frame-in"><h1>{h1}</h1>{l}{extra}</div>{cr}</section>'

    def ch(inner, light=False, cls="", attrs=""):
        return f'<section class="chapter{" light" if light else ""} {cls}"{attrs}><div class="wrap">{inner}</div></section>'

    def no(n): return ""
    def wide(k): return f'<figure class="c-wide"><img src="{iurl(k,1800)}" alt="{e(C.IMGS[k][1])}" loading="lazy"><figcaption class="cap">{icredit(k)}</figcaption></figure>'
    def hold(txt, light=False): return ch(f'<p class="c-hold">{txt}</p>', light)

    CLOSING = '<section class="closing c-closing"><div class="c-back">' + C._img("B", "fill") + '</div><div class="wrap"><h2>Build the future of sport in Africa.</h2>' + cta() + '</div></section>'

    # ---------------------------------------------------------------- pages
    def prize():
        stats = "".join(f'<div><b>{n}</b><span>{w}</span></div>' for n, w in [("10","challenges"),("10","finalists"),("3","finalists"),("1","winner")])
        return frame("A global competition for Africa's sport infrastructure",
                     "The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.", img="C") + \
          ch(f'<div class="stats c-stats4">{stats}</div><p class="c-statement">Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.</p>') + \
          ch('<div class="split c-top">'
             f'<div>{no(1)}<h2>Who can enter</h2><p class="c-read">Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.</p></div>'
             f'<div>{no(2)}<h2>What we are looking for</h2><p class="c-read">Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.</p></div></div>', light=True) + \
          ch(f'{no(3)}<h2>Before you enter</h2><p class="c-statement" style="margin-bottom:36px">Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.</p><a class="btn btn-o" href="rules.html">Official Rules</a>') + \
          ch(wide("D"), cls="c-pad-s") + \
          ch(f'{no(4)}<h2 class="c-huge">A gateway to real projects</h2><p class="c-statement">The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.</p>') + CLOSING

    IMGMAP = C.IMGMAP
    def challenges():
        rail = "".join(f'<a href="#c{i+1}">{i+1}</a>' for i in range(10))
        body = ""
        for i, (t, q) in enumerate(CH):
            n = i + 1; k = IMGMAP.get(n)
            body += (f'<section class="c-chsec c-shot" id="c{n}"><div class="c-bg" style="background-image:url({iurl(k)})" role="img" aria-label="{e(C.IMGS[k][1])}"></div>'
                     f'<div class="wrap c-ch"><span class="c-outline" aria-hidden="true">{n}</span><div class="c-chtext"><h2>{e(t)}</h2>'
                     f'<p class="c-q">{q}</p><a class="btn btn-a" data-open-only href="submit.html?c={n}">Enter this challenge</a>'
                     f'<span class="c-small" data-closed-only>{T("Closed-state behaviour TBC")}</span></div></div><p class="c-credit">{icredit(k)}</p></section>')
        return frame("10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.", img="I") + \
          f'<nav class="c-rail" aria-label="Challenges"><div class="wrap">{rail}</div></nav>' + body + CLOSING

    def prizes():
        return frame("Recognition that travels across a continent", img="F") + \
          ch('<h2>Winner</h2><p class="amount">USD ' + T("[amount]") + '</p>'
             '<ul class="rl"><li>One year of free press release distribution by APO Group</li><li>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</li><li>Continental media coverage</li><li>The opportunity to explore taking the idea forward with ACG</li></ul>') + \
          ch('<div class="split c-top"><div><h2>3 finalists</h2><p class="tbc" style="display:inline-block;padding:12px">To be confirmed by ACG</p></div>'
             '<div><h2>10 finalists</h2><ul class="c-list"><li>Announcement through APO Group</li><li>The chance to present virtually to the jury</li><li>Possible invitation to explore collaboration with ACG</li></ul></div></div>'
             '<div class="c-note"><p>All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner\'s country are the winner\'s responsibility. See the Official Rules for details.</p><a href="rules.html#r7">Official Rules</a></div>', light=True) + CLOSING

    def enter():
        steps = [
          ("Choose your challenge.", "Read the 10 challenges and pick one or more.", ""),
          ("Prepare your entry.", "A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.",
           '<div class="c-chips"><span>PDF ≤ 10 pages</span><span>PDF ≤ 20 slides</span><span>≤ 20 MB</span><span>EN or FR</span></div>'),
          ("Create an account.", "Register on this site as an individual or team lead.", ""),
          ("Accept the Official Rules.", "Read them, including the section on intellectual property and collaboration, and confirm your acceptance.", ""),
          ("Submit before " + T("15 April 2027") + ", 23:59 GMT.", "You will receive an email confirmation with a timestamp.", "")]
        st = "".join(f'<li><span class="c-outline" aria-hidden="true">{i+1}</span><div><h3>{h}</h3><p>{p}</p>{x}</div></li>' for i, (h, p, x) in enumerate(steps))
        crit = "".join(f'<div><b>{w}%</b><span>{c}</span><i style="width:{w*100//30}%" aria-hidden="true"></i></div>' for c, w in CRIT)
        return frame("How to Enter", extra='<p class="c-small" style="margin-top:8px">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>', short=True) + \
          ch(f'<ol class="c-steps">{st}</ol>') + \
          ch('<div class="split c-top"><h2>Tips for a strong entry</h2><ul class="c-list c-list-l"><li>answer the challenge question directly;</li><li>show the numbers (revenue, costs, jobs, timelines);</li><li>explain how it works in an African city specifically;</li><li>and say what it would take to pilot.</li></ul></div>', light=True) + \
          ch(f'<h2>Judging criteria</h2><div class="c-crit">{crit}</div><div style="margin-top:48px">{cta()}</div>')

    def dates():
        lis = "".join(f'<li data-i="{i}"><span class="c-d">{T(d)}</span><span class="c-m">{m}</span><span class="x-st" hidden></span></li>' for i, (d, m) in enumerate(DATES))
        return frame("Key Dates", extra='<p class="c-small" style="margin-top:8px">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>' + CD, short=True) + \
          ch(f'<ol class="c-tl" data-tl>{lis}</ol>') + CLOSING

    def jury():
        cards = "".join(f'<li><strong class="tbc">[Name]</strong><span class="c-small">{T("[Title, organisation]")}</span><button class="c-link" data-bio="{i}">Read full bio</button></li>' for i in range(8))
        return frame("An independent international jury", "The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists.", short=True) + \
          '<div data-members-pre>' + hold('The jury will be announced on ' + T("17 February 2027") + '.') + '</div>' \
          '<div data-members-post>' + \
          ch('<div class="c-chair"><h2 class="c-name">Fatma Samoura</h2><p class="c-role">Jury chair</p>'
             '<p class="c-statement">Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.</p>'
             '<button class="btn btn-o" data-bio="chair">Read full bio</button></div>', cls="c-chairsec", attrs=" data-chair-only") + \
          '<div data-prechair-only>' + hold('Jury chair to be announced on ' + T("3 March 2027") + '.') + '</div>' + \
          ch(f'<ol class="c-jgrid">{cards}</ol><p class="c-small" style="margin-top:20px">One card per confirmed juror (name, role, full bio). {T("Names, roles and bios TBC")}</p>', light=True) + '</div>' + CLOSING

    def faq():
        items = "".join(f'<details id="q{i+1}"><summary>{q}</summary><div class="c-a">{a}</div></details>' for i, (q, a) in enumerate(FAQ))
        return frame("FAQ", short=True) + ch(f'<div class="c-faq">{items}</div>', light=True) + CLOSING

    def about():
        return frame("About", short=True) + \
          ch('<div class="split c-top c-orgs">'
             '<div><div class="ph c-logo">ACG logo TBC</div><h2>African Collaborations Group (ACG)</h2><p class="c-read">African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa. ' + T("Approved boilerplate TBC") + '</p><a class="c-link" href="#">ACG website <span class="x-tag">URL TBC</span></a></div>'
             '<div><div class="ph c-logo">APO Group logo TBC</div><h2>APO Group, strategic partner</h2><p class="c-read">APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA’s pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets.</p><a class="c-link" href="#">APO Group website <span class="x-tag">URL TBC</span></a></div></div>') + \
          ch('<div class="c-longread"><h2>Nicolas Pompigne-Mognard <span class="x-tag">section heading TBC</span></h2>'
             f'<p class="c-statement">{F[0]}</p><blockquote class="c-pull">{F[1]}</blockquote>'
             f'<details class="c-more"><summary>Read more</summary><p>{F[2]}</p><p>{F[3]}</p><p>{F[4]}</p><p>{F[5]}</p></details></div>', light=True) + CLOSING

    def legal(h1, extra, toc, body):
        return frame(h1, extra=extra, short=True) + ch(f'<div class="c-legal"><nav aria-label="Sections"><ol>{toc}</ol></nav><div>{body}</div></div>', light=True)

    def rules():
        ids = [str(i) for i in range(1, 15)] + ["partB"]
        refs = {"3":" (Referenced from the entry form: eligibility.)","7":" (Referenced from Prizes: prize payment.)","9":" (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)"}
        toc = "".join(f'<li><a href="#r{x}">{"Part B" if x=="partB" else "Section "+x} {T("title TBC")}</a></li>' for x in ids)
        body = "".join(f'<section id="r{x}"><h2>{"Part B" if x=="partB" else x+"."} {T("Section title TBC")}</h2><p>Full text of the Official Rules — to be provided by ACG.{refs.get(x,"")}</p></section>' for x in ids)
        return legal("Official Rules", '<p class="c-small" style="margin:8px 0 20px">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="btn btn-o" href="#" aria-disabled="true">Download PDF <span class="x-tag">file TBC</span></a>', toc, body)

    def privacy():
        return legal("Privacy Policy", '<p class="c-small" style="margin-top:8px">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>',
                     f'<li><a href="#p1">{T("Section titles TBC")}</a></li>',
                     f'<section id="p1"><h2>{T("Section TBC")}</h2><p>Long-form text supplied by ACG.</p></section>')

    def contact():
        return frame("Contact", short=True) + ch('<div class="split c-top c-contact">'
          '<div><h2>Contact</h2><a class="tbc c-big" href="#">[contact email]</a></div>'
          '<div><h2>Media enquiries</h2><a class="tbc c-big" href="#">[APO Group press contact]</a></div></div>')

    def submit():
        facts = [("Time to complete","About 10 minutes once the entry PDF is ready"),("Entry fee","No"),
                 ("Format","PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB"),("Language","English or French"),("Deadline", T("15 April 2027") + ", 23:59 GMT")]
        ft = "".join(f'<li><span>{a}</span><b>{b}</b></li>' for a, b in facts)
        return '<div data-open-only>' + frame("Submit your idea", extra='<p class="c-small" style="margin-top:8px">' + T("Page intro copy TBC") + '</p>' + CD, short=True) + \
          ch(f'<ul class="c-facts">{ft}</ul><p class="c-small" style="margin:12px 0 48px">Fact labels are layout labels — wording {T("TBC")}; values are from Attachments C/D.</p><div class="c-formwrap"><div class="x-panel" data-x-form></div></div>', cls="c-formsec") + '</div>' + \
          '<div data-closed-only>' + frame("Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".", short=True) + '</div>'

    def finalists():
        cards = "".join(f'<article class="c-fin" data-fin="{i}"><span class="x-ribbon">3 finalists <span class="x-tag">label TBC</span></span><h3 class="tbc">[Name]</h3><p class="c-small">{T("[Country]")}, {T("[Challenge]")}</p><p class="c-small">{T("50-word summary approved by the finalist")}</p></article>' for i in range(10))
        return frame("Meet the 10 finalists.", short=True) + '<div data-pre-finalists>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027")) + f'</div><div data-post-finalists>' + ch(f'<div class="c-fins">{cards}</div>') + '</div>'

    def winner():
        return frame("The 2027 winner.", short=True) + '<div data-pre-winner>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027")) + '</div><div data-post-winner>' + \
          ch('<h2 class="c-name"><span class="tbc">[Winner name]</span></h2><blockquote class="x-cite c-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="c-small">Jury chair</p>') + \
          ch('<h2>Ceremony replay</h2><div class="ph c-video">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="x-play" aria-label="Play ceremony replay">▶</button></div>', light=True) + '</div>'

    return dict(prize=prize, challenges=challenges, prizes=prizes, enter=enter, dates=dates, jury=jury, faq=faq,
                about=about, rules=rules, privacy=privacy, contact=contact, submit=submit, finalists=finalists, winner=winner)
