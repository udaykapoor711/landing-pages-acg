"""06 · Recommended "365" — bespoke inner pages.
Restores the direction's own system: the 365-day year strip as a recurring device
(The Prize: 25 used / 340 empty; Key Dates: the 2027 calendar with each key date lit),
amber reserved for "lit" things, 4/8 splits, sticky challenge index, stepped entry,
live-status timeline. No portraits. Copy comes from build.py (Attachments C/D)."""
import html, datetime

def make(C):
    T, CH, CRIT, DATES, FAQ, F = C.T, C.CH, C.CRIT, C.DATES, C.FAQ, C.FOUNDER
    iurl, icredit, e = C.iurl, C.icredit, html.escape

    def cta(cls="btn btn-flood"): return f'<a class="{cls}" data-cta href="submit.html">Submit your idea</a>'
    def head(h1, lede="", extra=""):
        l = f'<p class="lede">{lede}</p>' if lede else ""
        pic = {"10 chall": 1, "Recognit": 7, "How to E": 5, "An indep": 4, "FAQ": 2, "About": 6, "Contact": 8, "Meet the": 3, "The 2027": 7}.get(h1[:8])
        side = f'<div class="r-headpic">{C.art(f"06/c{pic}.svg")}</div>' if pic else ""
        return f'<section class="page-head dark"><div class="wrap{" r-headgrid" if pic else ""}"><div><h1>{h1}</h1>{l}{extra}</div>{side}</div></section>'
    def cols(h2, body, cls=""):
        return f'<section class="sec {cls}"><div class="wrap cols"><h2>{h2}</h2><div>{body}</div></div></section>'
    def fig(k, ratio="4/3", cls=""):
        return f'<figure class="r-fig {cls}"><img src="{iurl(k,1400)}" alt="{e(C.IMGS[k][1])}" loading="lazy" style="aspect-ratio:{ratio}"><figcaption>{icredit(k)}</figcaption></figure>'
    CLOSING = '<section class="closing"><div class="wrap"><h2>Build the future of sport in Africa.</h2>' + cta() + '</div></section>'
    def hold(t): return f'<p class="hold">{t}</p>'

    YEAR = "".join('<i class="on"></i>' if i < 25 else "<i></i>" for i in range(365))

    # ---------------------------------------------------------------- pages
    def prize():
        score = "".join(f'<span class="k"><b>{n}</b><span>{w}</span></span>' for n, w in C.SCORE)
        return head("A global competition for Africa's sport infrastructure", C.PRIZE_INTRO) + \
          ('<section class="sec r-yearsec"><div class="wrap"><div class="year" role="img" aria-label="365 days of a year. 25 are lit: the days a standalone stadium is used. 340 are empty.">' + YEAR + '</div>'
           '<div class="year-legend"><span class="k"><span class="sw" style="background:var(--flood)"></span><b>25</b><span>days used</span></span>'
           '<span class="k"><span class="sw" style="background:#2C5A40"></span><b>340</b><span>days empty</span></span></div></div></section>') + \
          f'<section class="sec"><div class="wrap cols">{fig("C","4/5")}<div><p class="lede r-big">{C.EACH_YEAR}</p><div class="year-legend r-score">{score}</div></div></div></section>' + \
          cols("Who can enter", f'<p class="lede">{C.WHO}</p>') + \
          cols("What we are looking for", f'<p class="lede">{C.LOOKING}</p>') + \
          cols("Before you enter", f'<div><p class="lede" style="margin-bottom:16px">{C.BEFORE}</p><a class="btn btn-ghost" href="rules.html">Official Rules</a></div>') + \
          cols("A gateway to real projects", f'<p class="lede" style="margin-bottom:28px">{C.GATEWAY}</p>{fig("D","21/9")}') + CLOSING

    def challenges():
        idx = "".join(f'<li><a href="#c{i+1}"><b>{i+1}</b>{e(t)}</a></li>' for i, (t, q) in enumerate(CH))
        opts = "".join(f'<option value="{i+1}">{i+1}. {e(t)}</option>' for i, (t, q) in enumerate(CH))
        blocks = ""
        for i, (t, q) in enumerate(CH):
            n = i + 1
            img = C.art(f"06/c{n}.svg", "r-chimg")
            blocks += (f'<article class="ch-block" id="c{n}"><span class="n">{n}</span><div><h2>{e(t)}</h2><blockquote>{q}</blockquote>'
                       f'<a class="btn btn-flood" data-open-only href="submit.html?c={n}">Enter this challenge</a>'
                       f'<span class="small muted" data-closed-only>{T("Closed-state behaviour TBC")}</span>{img}</div></article>')
        return head("10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.") + \
          f'<section class="sec"><div class="wrap ch-layout"><ol class="ch-index" aria-label="Challenges">{idx}</ol><div><div class="jump"><label class="small muted" for="jump">Jump to a challenge</label><select id="jump" data-jump>{opts}</select></div>{blocks}</div></div></section>' + CLOSING

    def prizes():
        rl = "".join(f'<li>{r}</li>' for r in C.WIN_REWARDS)
        ten = "".join(f'<li>{r}</li>' for r in C.TEN_REWARDS)
        return head("Recognition that travels across a continent") + \
          f'<section class="sec r-pzimg"><div class="wrap">{fig("F","21/8")}</div></section>' + \
          f'<section class="sec dark"><div class="wrap rewards"><div><h2>Winner</h2><p class="amt">USD {T("[amount]")}</p></div><ul class="rlist">{rl}</ul></div></section>' + \
          f'<section class="sec"><div class="wrap"><div class="tiers"><div class="tier"><h3>3 finalists</h3><p class="tbc" style="display:inline-block;padding:12px">To be confirmed by ACG</p></div>' \
          f'<div class="tier"><h3>10 finalists</h3><ul>{ten}</ul></div></div><div class="note" style="margin-top:32px"><p style="margin-bottom:8px">{C.PAY_NOTE}</p><a href="rules.html#r7" style="font-weight:700">Official Rules</a></div></div></section>' + CLOSING

    def enter():
        st = ""
        for i, (h, p) in enumerate(C.STEPS):
            h = h or C.step5()
            chips = '<div class="chips">' + "".join(f'<span class="chip">{c}</span>' for c in C.CHIPS) + '</div>' if i == 1 else ""
            st += f'<li><h3>{h}</h3><p>{p}</p>{chips}</li>'
        colors = ["var(--night)", "var(--pitch)", "#4F8F6C", "#86B39A", "#B9D3C4"]; inks = ["#fff", "#fff", "#fff", "#12301F", "#12301F"]
        bar = "".join(f'<span style="width:{w}%;background:{colors[i]};color:{inks[i]}">{w}%</span>' for i, (c, w) in enumerate(CRIT))
        rows = "".join(f'<tr><td><span class="sw" style="background:{colors[i]}"></span>{c}</td><td>{w}%</td></tr>' for i, (c, w) in enumerate(CRIT))
        tips = "".join(f'<li>{t}</li>' for t in C.TIPS)
        return head("How to Enter", extra='<p class="small">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>') + \
          f'<section class="sec"><div class="wrap"><ol class="steps">{st}</ol></div></section>' + \
          cols("Tips for a strong entry", f'<ul class="tips">{tips}</ul>') + \
          cols("Judging criteria", f'<div class="wbar" role="img" aria-label="Weights: 30, 20, 20, 15, 15 percent">{bar}</div><table class="crit"><thead><tr><th>Criterion</th><th>Weight</th></tr></thead><tbody>{rows}</tbody></table><div style="margin-top:32px">{cta()}</div>')

    def dates():
        # 2027 calendar strip: every key date lit at its day of the year
        days = {}
        for i, (d, m) in enumerate(DATES):
            dt = datetime.datetime.strptime(d.split(",")[0], "%d %B %Y")
            days[dt.timetuple().tm_yday - 1] = (i, m)
        cells = "".join(f'<i class="on r-k" data-k="{days[j][0]}" title="{e(days[j][1])}"></i>' if j in days else "<i></i>" for j in range(365))
        lis = "".join(f'<li data-i="{i}"><span class="d">{T(d)}</span><span class="dot" aria-hidden="true"></span><span>{m} <span class="st x-st" hidden></span></span></li>' for i, (d, m) in enumerate(DATES))
        cd = '<div class="countdown r-cd" data-open-only><b data-days>—</b><span>Submissions close in <span data-days>[X]</span> days (' + T("15 April 2027") + ')</span></div>'
        return head("Key Dates", extra='<p class="small">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>' + cd) + \
          (f'<section class="sec r-yearsec"><div class="wrap"><div class="year r-cal" role="img" aria-label="The year 2027 as 365 days; the {len(DATES)} key dates are lit.">{cells}</div>'
           '<div class="r-months" aria-hidden="true">' + "".join(f'<span>{m}</span>' for m in ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]) + '</div></div></section>') + \
          f'<section class="sec"><div class="wrap"><ol class="tl" data-tl>{lis}</ol></div></section>' + CLOSING

    def jury():
        cards = "".join(f'<button class="jcard r-jcard" data-bio="{i}"><div class="t"><strong class="tbc">[Name]</strong><p class="small muted" style="margin:6px 0 0">{T("[Title, organisation]")}</p></div></button>' for i in range(8))
        return head("An independent international jury", C.JURY_INTRO) + \
          '<section class="sec"><div class="wrap"><div data-members-pre>' + hold('The jury will be announced on ' + T("17 February 2027") + '.') + '</div><div data-members-post>' \
          f'<div data-chair-only class="cols r-chair"><div><h2 class="r-name">Fatma Samoura</h2><p class="lede" style="margin-top:12px">Jury chair</p></div><div><p class="lede" style="margin-bottom:20px">{C.CHAIR_BIO}</p><button class="btn btn-ghost" data-bio="chair">Read full bio</button></div></div>' + \
          '<div data-prechair-only>' + hold('Jury chair to be announced on ' + T("3 March 2027") + '.') + '</div>' + \
          f'<div class="jgrid">{cards}</div><p class="small muted" style="margin-top:16px">One card per confirmed juror (name, role, full bio). {T("Names, roles and bios TBC")}</p></div></div></section>' + CLOSING

    def faq():
        items = "".join(f'<details id="q{i+1}"><summary>{q}</summary><div class="a">{a}</div></details>' for i, (q, a) in enumerate(FAQ))
        return head("FAQ") + f'<section class="sec"><div class="wrap cols"><div class="r-faqside"><p class="small muted">{len(FAQ)} questions</p>{cta("btn btn-ghost")}</div><div class="faq">{items}</div></div></section>'.replace('<p class="small muted">12 questions</p>', '') + CLOSING

    def about():
        return head("About") + \
          f'<section class="sec"><div class="wrap orgs"><div class="org"><div class="ph">ACG logo TBC</div><h2 style="font-size:26px;margin:0">African Collaborations Group (ACG)</h2><p>{C.ACG_TXT} {T("Approved boilerplate TBC")}</p><a class="small" href="#" style="font-weight:700">ACG website <span class="tag">URL TBC</span></a></div>' \
          f'<div class="org"><div class="ph">APO Group logo TBC</div><h2 style="font-size:26px;margin:0">APO Group, strategic partner</h2><p>{C.APO_TXT}</p><a class="small" href="#" style="font-weight:700">APO Group website <span class="tag">URL TBC</span></a></div></div></section>' + \
          cols('Nicolas Pompigne-Mognard <span class="tag">section heading TBC</span>',
               f'<div class="prose"><p class="lede">{F[0]}</p><div class="pullblock"><p>{F[1]}</p></div><details><summary style="cursor:pointer;font-weight:700;color:var(--pitch)">Read more</summary><p>{F[2]}</p><p>{F[3]}</p><p>{F[4]}</p><p>{F[5]}</p></details></div>') + CLOSING

    def legal(h1, extra, toc, body):
        return head(h1, extra=extra) + f'<section class="sec"><div class="wrap legal"><ol class="toc">{toc}</ol><div>{body}</div></div></section>'
    def rules():
        toc = "".join(f'<li><a href="#r{x}">{"Part B" if x=="partB" else "Section "+x} {T("title TBC")}</a></li>' for x in C.RULE_IDS)
        body = "".join(f'<section id="r{x}"><h2>{"Part B" if x=="partB" else x+"."} {T("Section title TBC")}</h2><p class="muted">Full text of the Official Rules — to be provided by ACG.{C.RULE_REFS.get(x,"")}</p></section>' for x in C.RULE_IDS)
        return legal("Official Rules", '<p class="small" style="margin-bottom:16px">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="btn btn-ghost" href="#" aria-disabled="true">Download PDF <span class="tag">file TBC</span></a>', toc, body)
    def privacy():
        return legal("Privacy Policy", '<p class="small">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>',
                     f'<li><a href="#p1">{T("Section titles TBC")}</a></li>', f'<section id="p1"><h2>{T("Section TBC")}</h2><p class="muted">Long-form text supplied by ACG.</p></section>')

    def contact():
        return head("Contact") + '<section class="sec"><div class="wrap contact"><div class="ccard"><h2>Contact</h2><a class="tbc" href="#" style="font-size:20px;font-weight:700">[contact email]</a></div>' \
          '<div class="ccard"><h2>Media enquiries</h2><a class="tbc" href="#" style="font-size:20px;font-weight:700">[APO Group press contact]</a></div></div></section>'

    def submit():
        ft = "".join(f'<li><span>{a}</span><b>{b}</b></li>' for a, b in C.facts())
        return '<div data-open-only>' + head("Submit your idea", extra='<p class="small">' + T("Page intro copy TBC") + '</p>') + \
          f'<section class="sec"><div class="wrap sub-layout"><aside><ul class="facts">{ft}</ul><p class="small muted" style="margin-top:12px">{C.FACTS_NOTE}</p></aside><div class="x-panel" data-x-form></div></div></section></div>' + \
          '<div data-closed-only>' + head("Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".") + '</div>'

    def finalists():
        cards = "".join(f'<article class="fcard r-fcard" data-fin="{i}"><div class="t"><span class="ribbon x-ribbon">3 finalists <span class="tag">label TBC</span></span><h3 class="tbc" style="display:inline-block">[Name]</h3><p class="small muted" style="margin:6px 0">{T("[Country]")}, {T("[Challenge]")}</p><p class="small" style="margin:0">{T("50-word summary approved by the finalist")}</p></div></article>' for i in range(10))
        return head("Meet the 10 finalists.") + '<section class="sec"><div class="wrap"><div data-pre-finalists>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027")) + f'</div><div data-post-finalists><div class="fgrid r-fgrid">{cards}</div></div></div></section>'

    def winner():
        return head("The 2027 winner.") + '<section class="sec"><div class="wrap"><div data-pre-winner>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027")) + '</div><div data-post-winner>' \
          '<div class="cols"><div><h2 class="r-name"><span class="tbc">[Winner name]</span></h2></div><div><blockquote class="x-cite r-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="muted">Jury chair</p></div></div>' \
          '<h2 style="margin-top:64px">Ceremony replay</h2><div class="video ph">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="play" aria-label="Play ceremony replay">▶</button></div></div></div></section>'

    return dict(prize=prize, challenges=challenges, prizes=prizes, enter=enter, dates=dates, jury=jury, faq=faq,
                about=about, rules=rules, privacy=privacy, contact=contact, submit=submit, finalists=finalists, winner=winner)
