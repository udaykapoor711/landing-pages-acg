"""02 · Sports Editorial — bespoke inner pages.
Magazine-meets-campaign: dark condensed page heads, lime scoreboard strips,
ruled editorial rows, image-led challenge entries, dark reward panel, fixture list.
All copy comes from build.py content (Attachments C/D); nothing new is written here
."""
import html

def make(C):
    T, CH, CRIT, DATES, FAQ, F = C.T, C.CH, C.CRIT, C.DATES, C.FAQ, C.FOUNDER
    iurl, icredit = C.iurl, C.icredit
    e = html.escape

    def cta(cls="btn btn-lime"): return f'<a class="{cls}" data-cta href="submit.html">Submit your idea</a>'
    COUNT = '<div class="s-count" data-open-only><b data-days>—</b><span>Submissions close in <span data-days>[X]</span> days (' + T("15 April 2027") + ')</span></div>'

    def head(no, h1, lede="", img=None, extra=""):
        img = img or {"How to Enter":"C","Key Dates":"B","An independent international jury":"F","FAQ":"A","About":"C","Meet the 10 finalists.":"F","The 2027 winner.":"I"}.get(h1) or ("D" if h1.startswith("10 challenges") else None)
        bg = f'<div class="s-bg" style="background-image:url({iurl(img)})" role="img" aria-label="{e(C.IMGS[img][1])}"></div>' if img else ""
        cr = f'<p class="s-credit">{icredit(img)}</p>' if img else ""
        n = ""
        l = f'<p class="s-lede">{lede}</p>' if lede else ""
        return f'<section class="s-head dark{" has-img" if img else ""}">{bg}<div class="wrap s-head-in">{n}<h1>{h1}</h1>{l}{extra}</div>{cr}</section>'

    def fig(k, cls=""):
        return f'<figure class="s-fig {cls}"><img src="{iurl(k,1200)}" alt="{e(C.IMGS[k][1])}" loading="lazy"><figcaption>{icredit(k)}</figcaption></figure>'

    def row(n, h2, body):
        return f'<div class="s-row"><h2>{h2}</h2><div class="s-rb">{body}</div></div>'

    CLOSING = '<section class="final"><div class="wrap"><h2>Build the future of sport in Africa.</h2>' + cta("btn") + '</div></section>'
    def hold(txt): return f'<div class="s-hold">{txt}</div>'

    # ---------------------------------------------------------------- pages
    def prize():
        score = "".join(f'<div><b>{n}</b><span>{w}</span></div>' for n, w in [("10","challenges"),("10","finalists"),("3","finalists"),("1","winner")])
        return head(None, "A global competition for Africa's sport infrastructure",
                    "The Africa Sport Infrastructure Innovation Prize is an annual global competition organised by African Collaborations Group (ACG), with strategic partner APO Group.", img="A") + \
          f'<section class="s-score"><div class="wrap s-score-in">{score}</div></section>' + \
          '<section class="sec"><div class="wrap s-feature">' + fig("C") + \
          '<p class="s-big">Each year, ACG opens 10 challenge categories at the same time. Entrants respond to one or more challenges with a concept paper of up to 10 pages or a pitch deck of up to 20 slides. An independent jury selects 10 finalists, then 3 finalists, then the winner.</p></div></section>' + \
          '<section class="sec s-tight"><div class="wrap">' + \
          row(1, "Who can enter", '<p class="lede">Anyone aged 18 or over, anywhere in the world, as an individual or in a team of up to 5. We especially welcome entries from Africa and the diaspora, from students and early-career professionals, and from companies with technologies or models ready to deploy.</p>') + \
          row(2, "What we are looking for", '<p class="lede">Ideas that are original, commercially realistic, and suited to African cities and climates. We value evidence, numbers and a clear path to implementation over polish.</p>') + \
          '</div></section>' + \
          '<section class="sec dark"><div class="wrap s-split"><div><h2>Before you enter</h2></div><div>' \
          '<p class="lede" style="margin-bottom:28px">Entering the Prize means stepping into the spotlight. Finalists and winners are showcased by APO Group to more than 450,000 journalists across 54 African markets, and the winner receives a year of free press release distribution. This is a public competition, so entries are not treated as confidential: submit ideas you are proud to see shared and talked about. You keep full ownership of your idea.</p>' \
          '<a class="btn btn-out" href="rules.html">Official Rules</a></div></div></section>' + \
          '<section class="sec"><div class="wrap"><div class="band"><div><h2>A gateway to real projects</h2></div>' \
          '<p>The Prize does not end with an announcement. ACG may invite the winner, finalists and other standout entrants to explore collaboration, partnership, investment or employment on its sport and entertainment district projects across Africa.</p></div>' + \
          fig("D", "s-wide") + '</div></section>' + CLOSING

    IMGMAP = C.IMGMAP
    def challenges():
        nav = "".join(f'<a href="#c{i+1}">{i+1}</a>' for i in range(10))
        cards = ""
        for i, (t, q) in enumerate(CH):
            n = i + 1; k = IMGMAP.get(n)
            media = (f'<img src="{iurl(k,1000)}" alt="" loading="lazy"><span class="s-mc">{icredit(k)}</span>' if k else '<span class="s-mc">Image or icon <span class="x-tag">TBC</span></span>')
            cards += (f'<article class="s-card{" s-wide-card" if n in (1,10) else ""}" id="c{n}"><div class="s-media{"" if k else " s-noimg"}">{media}<em>{n}</em></div>'
                      f'<div class="s-cb"><h2>{e(t)}</h2><blockquote>{q}</blockquote>'
                      f'<a class="btn btn-lime" data-open-only href="submit.html?c={n}">Enter this challenge</a>'
                      f'<span class="s-small" data-closed-only>{T("Closed-state behaviour TBC")}</span></div></article>')
        return head(None, "10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.") + \
          f'<nav class="s-chipnav" aria-label="Challenges"><div class="wrap">{nav}</div></nav>' + \
          f'<section class="sec"><div class="wrap s-cards">{cards}</div></section>' + CLOSING

    def prizes():
        return head(None, "Recognition that travels across a continent", img="E") + \
          '<section class="sec dark"><div class="wrap rewards"><div><h2>Winner</h2><p class="prize-amt">USD ' + T("[amount]") + '</p></div>' \
          '<ul class="rlist"><li>One year of free press release distribution by APO Group</li><li>Keynote invitation to World Football Summit Africa with flights, accommodation and registration paid by ACG</li><li>Continental media coverage</li><li>The opportunity to explore taking the idea forward with ACG</li></ul></div></section>' + \
          '<section class="sec"><div class="wrap s-podium">' \
          '<div class="s-step s-step3"><b>3</b><h2>3 finalists</h2><p class="tbc" style="display:inline-block;padding:10px">To be confirmed by ACG</p></div>' \
          '<div class="s-step s-step10"><b>10</b><h2>10 finalists</h2><ul><li>Announcement through APO Group</li><li>The chance to present virtually to the jury</li><li>Possible invitation to explore collaboration with ACG</li></ul></div></div>' \
          '<div class="wrap"><div class="s-note"><p>All prize money is paid in US dollars by bank transfer. Taxes and bank charges in the winner\'s country are the winner\'s responsibility. See the Official Rules for details.</p><a href="rules.html#r7">Official Rules</a></div></div></section>' + CLOSING

    def enter():
        steps = [
          ("Choose your challenge.", "Read the 10 challenges and pick one or more.", ""),
          ("Prepare your entry.", "A concept paper (PDF, maximum 10 pages) or a pitch deck (PDF, maximum 20 slides), in English or French.",
           '<div class="s-chips"><span>PDF ≤ 10 pages</span><span>PDF ≤ 20 slides</span><span>≤ 20 MB</span><span>EN or FR</span></div>'),
          ("Create an account.", "Register on this site as an individual or team lead.", ""),
          ("Accept the Official Rules.", "Read them, including the section on intellectual property and collaboration, and confirm your acceptance.", ""),
          ("Submit before " + T("15 April 2027") + ", 23:59 GMT.", "You will receive an email confirmation with a timestamp.", "")]
        st = "".join(f'<li class="s-play{" s-last" if i==4 else ""}"><b>{i+1}</b><h3>{h}</h3><p>{p}</p>{x}</li>' for i, (h, p, x) in enumerate(steps))
        crit = "".join(f'<tr><th scope="row">{c}</th><td class="s-bar" aria-hidden="true"><span style="width:{w*100//30}%"></span></td><td class="s-pc">{w}%</td></tr>' for c, w in CRIT)
        return head(None, "How to Enter", "", extra='<p class="s-small" style="margin-top:8px">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>') + \
          f'<section class="sec"><div class="wrap"><ol class="s-plays">{st}</ol></div></section>' + \
          '<section class="s-tips"><div class="wrap s-split"><h2>Tips for a strong entry</h2><ul><li>answer the challenge question directly;</li><li>show the numbers (revenue, costs, jobs, timelines);</li><li>explain how it works in an African city specifically;</li><li>and say what it would take to pilot.</li></ul></div></section>' + \
          f'<section class="sec dark"><div class="wrap"><h2>Judging criteria</h2><table class="s-crit"><thead><tr><th scope="col">Criterion</th><th scope="col"><span class="sr">Weight bar</span></th><th scope="col">Weight</th></tr></thead><tbody>{crit}</tbody></table>' \
          f'<div style="margin-top:40px">{cta()}</div></div></section>'

    def dates():
        lis = "".join(f'<li data-i="{i}"><span class="s-fd">{T(d)}</span><span class="s-fe">{m}</span><span class="x-st" hidden></span></li>' for i, (d, m) in enumerate(DATES))
        return head(None, "Key Dates", "", extra='<p class="s-small" style="margin-top:8px">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>' + COUNT) + \
          f'<section class="sec"><div class="wrap"><ol class="s-fix" data-tl>{lis}</ol></div></section>' + CLOSING

    def jury():
        roster = "".join(f'<li><span><strong class="tbc">[Name]</strong><span class="s-small">{T("[Title, organisation]")}</span></span><button class="btn btn-out-d" data-bio="{i}">Read full bio</button></li>' for i in range(8))
        return head(None, "An independent international jury", "The jury brings together leaders from Africa and around the world, from sport and beyond: government, governing bodies, athletes, sport management, finance, infrastructure, academia and business. Its members are drawn exclusively from ACG's Advisory Board. Jurors declare any conflict of interest and do not assess entries where one exists.") + \
          '<div data-members-pre><section class="sec"><div class="wrap">' + hold('The jury will be announced on ' + T("17 February 2027") + '.') + '</div></section></div>' \
          '<div data-members-post>' \
          '<section class="sec dark s-chair" data-chair-only><div class="wrap"><h2 class="s-name">Fatma Samoura</h2><div class="s-split"><div><p class="lede">Jury chair</p></div><div>' \
          '<p class="lede" style="margin-bottom:28px">Former Secretary General of FIFA (2016 to 2023); Senate Member of the Fédération Internationale de l’Automobile (FIA). Led FIFA’s global operations across 211 member associations for seven years. Created the FIFA Task Force for Infrastructure Development in Africa, from which ACG’s model originated.</p>' \
          '<button class="btn btn-out" data-bio="chair">Read full bio</button></div></div></div></section>' \
          '<section class="sec" data-prechair-only><div class="wrap">' + hold('Jury chair to be announced on ' + T("3 March 2027") + '.') + '</div></section>' \
          f'<section class="sec"><div class="wrap"><ol class="s-roster">{roster}</ol><p class="s-small" style="margin-top:20px">One card per confirmed juror (name, role, full bio). {T("Names, roles and bios TBC")}</p></div></section></div>' + CLOSING

    def faq():
        items = "".join(f'<details id="q{i+1}"><summary><span class="s-q">{q}</span><i aria-hidden="true"></i></summary><div class="s-a">{a}</div></details>' for i, (q, a) in enumerate(FAQ))
        return head(None, "FAQ") + f'<section class="sec"><div class="wrap s-faq">{items}</div></section>' + CLOSING

    def about():
        return head(None, "About") + \
          '<section class="sec"><div class="wrap s-orgs">' \
          '<div class="s-org s-org-g"><div class="ph">ACG logo TBC</div><h2>African Collaborations Group (ACG)</h2><p>African Collaborations Group (ACG) is a strategic project origination platform focused on bankable sport and entertainment district ecosystems across Africa. ' + T("Approved boilerplate TBC") + '</p><a href="#">ACG website <span class="x-tag">URL TBC</span></a></div>' \
          '<div class="s-org s-org-d"><div class="ph">APO Group logo TBC</div><h2>APO Group, strategic partner</h2><p>APO Group, strategic partner, is a pan-African communications consultancy trusted by leading sports organisations, including the NBA, BAL, NFL, Rugby Africa and PFL Africa. It has strategic partnerships with ANOCA and AIPS, served as FIFA’s pan-African PR agency from 2020 to 2024, and collaborated with the IOC on the Dakar 2026 Youth Olympic Games. Through Africa Newsroom, it reaches more than 450,000 journalists across 54 African markets.</p><a href="#">APO Group website <span class="x-tag">URL TBC</span></a></div>' \
          '</div></section>' + \
          '<section class="sec s-founder"><div class="wrap"><h2 class="s-name">Nicolas Pompigne-Mognard <span class="x-tag">section heading TBC</span></h2>' \
          f'<div class="s-split"><p class="s-big">{F[0]}</p><div><p class="s-pull">{F[1]}</p>' \
          f'<details class="s-more"><summary>Read more</summary><p>{F[2]}</p><p>{F[3]}</p><p>{F[4]}</p><p>{F[5]}</p></details></div></div></div></section>' + CLOSING

    def legal(h1, extra, toc, body):
        return head(None, h1, "", extra=extra) + f'<section class="sec"><div class="wrap s-legal"><nav aria-label="Sections"><ol>{toc}</ol></nav><div>{body}</div></div></section>'

    def rules():
        ids = [str(i) for i in range(1, 15)] + ["partB"]
        refs = {"3":" (Referenced from the entry form: eligibility.)","7":" (Referenced from Prizes: prize payment.)","9":" (Referenced from FAQ and entry form: licence, ownership, non-confidentiality.)"}
        lab = lambda x: "B" if x == "partB" else x
        toc = "".join(f'<li><a href="#r{x}"><b>{lab(x)}</b> {T("title TBC")}</a></li>' for x in ids)
        body = "".join(f'<section id="r{x}"><h2>{"Part B" if x=="partB" else x+"."} {T("Section title TBC")}</h2><p class="s-muted">Full text of the Official Rules — to be provided by ACG.{refs.get(x,"")}</p></section>' for x in ids)
        return legal("Official Rules", '<p class="s-small" style="margin:8px 0 20px">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="btn btn-out" href="#" aria-disabled="true">Download PDF <span class="x-tag">file TBC</span></a>', toc, body)

    def privacy():
        return legal("Privacy Policy", '<p class="s-small" style="margin-top:8px">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>',
                     f'<li><a href="#p1">{T("Section titles TBC")}</a></li>',
                     f'<section id="p1"><h2>{T("Section TBC")}</h2><p class="s-muted">Long-form text supplied by ACG.</p></section>')

    def contact():
        return head(None, "Contact") + '<section class="sec"><div class="wrap s-contact">' \
          '<div class="s-ct dark"><h2>Contact</h2><a class="tbc" href="#">[contact email]</a></div>' \
          '<div class="s-ct s-lime"><h2>Media enquiries</h2><a class="tbc" href="#">[APO Group press contact]</a></div></div></section>'

    def submit():
        facts = [("Time to complete","About 10 minutes once the entry PDF is ready"),("Entry fee","No"),
                 ("Format","PDF: concept paper ≤ 10 pages or pitch deck ≤ 20 slides, ≤ 20 MB"),("Language","English or French"),("Deadline", T("15 April 2027") + ", 23:59 GMT")]
        ft = "".join(f'<li><span>{a}</span><b>{b}</b></li>' for a, b in facts)
        return '<div data-open-only>' + head(None, "Submit your idea", "", extra='<p class="s-small" style="margin-top:8px">' + T("Page intro copy TBC") + '</p>' + COUNT) + \
          f'<section class="s-factbar"><div class="wrap"><ul>{ft}</ul><p class="s-small">Fact labels are layout labels — wording {T("TBC")}; values are from Attachments C/D.</p></div></section>' + \
          '<section class="sec"><div class="wrap s-formwrap"><div class="x-panel" data-x-form></div></div></section></div>' + \
          '<div data-closed-only>' + head(None, "Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".") + '</div>'

    def finalists():
        cards = "".join(f'<article class="s-fin" data-fin="{i}"><span class="x-ribbon">3 finalists <span class="x-tag">label TBC</span></span><h3 class="tbc">[Name]</h3><p class="s-small">{T("[Country]")}, {T("[Challenge]")}</p><p class="s-small">{T("50-word summary approved by the finalist")}</p></article>' for i in range(10))
        return head(None, "Meet the 10 finalists.") + '<section class="sec"><div class="wrap"><div data-pre-finalists>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027")) + f'</div><div data-post-finalists><div class="s-fins">{cards}</div></div></div></section>'

    def winner():
        return head(None, "The 2027 winner.") + '<div data-pre-winner><section class="sec"><div class="wrap">' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027")) + '</div></section></div>' \
          '<div data-post-winner><section class="sec dark"><div class="wrap"><p class="prize-amt s-wname"><span class="tbc">[Winner name]</span></p>' \
          '<blockquote class="x-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="s-muted-d">Jury chair</p></div></section>' \
          '<section class="sec"><div class="wrap"><h2>Ceremony replay</h2><div class="ph s-video">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="x-play" aria-label="Play ceremony replay">▶</button></div></div></section></div>'

    return dict(prize=prize, challenges=challenges, prizes=prizes, enter=enter, dates=dates, jury=jury, faq=faq,
                about=about, rules=rules, privacy=privacy, contact=contact, submit=submit, finalists=finalists, winner=winner)
