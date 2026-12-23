"""04 · Swiss Athletic Typography — bespoke inner pages.
Objective 12-column grid, label | content clauses,
aligned ledgers and tables, lime only as a fill. Few, grid-aligned photographs.
Copy comes from build.py (Attachments C/D)."""
import html

NAV_NO = {"prize":"01","challenges":"02","prizes":"03","enter":"04","jury":"05","faq":"06"}

def make(C):
    T, CH, CRIT, DATES, FAQ, F = C.T, C.CH, C.CRIT, C.DATES, C.FAQ, C.FOUNDER
    iurl, icredit, e = C.iurl, C.icredit, html.escape

    def cta(cls="btn btn-a"): return f'<a class="{cls}" data-cta href="submit.html">Submit your idea</a>'
    def head(no, h1, lede="", extra=""):
        l = f'<p class="sub">{lede}</p>' if lede else ""
        big = {"10 chall": "10", "Meet the": "10", "The 2027": "1", "How to E": "5", "FAQ": "12"}.get(h1[:8])
        num = f'<div class="w-num" aria-hidden="true">{big}</div>' if big else ""
        return f'<section class="hero w-head"><div class="wrap g"><h1>{h1}</h1><div class="w-sub">{l}{extra}</div>{num}</div></section>'
    def clause(k, h2, body, cls=""):
        kk = ""
        hh = f'<h2>{h2}</h2>' if h2 else ""
        return f'<section class="sec {cls}"><div class="wrap g"><div class="label">{kk}</div><div class="content">{hh}{body}</div></div></section>'
    def fig(k, ratio="3/2"):
        return f'<figure class="w-fig"><img src="{iurl(k,1400)}" alt="{e(C.IMGS[k][1])}" loading="lazy" style="aspect-ratio:{ratio}"><figcaption>{icredit(k)}</figcaption></figure>'
    END = ('<section class="cta-end"><div class="wrap g"><h2>Build the future of sport in Africa.</h2>'
           f'<div class="a">{cta("btn btn-i")}</div></div></section>')
    def hold(t): return f'<p class="w-hold">{t}</p>'

    # ---------------------------------------------------------------- pages
    def prize():
        led = "".join(f'<div style="--n:{n}"><b>{n}</b><span>{w}</span></div>' for n, w in C.SCORE)
        return head(NAV_NO["prize"], "A global competition for Africa's sport infrastructure", C.PRIZE_INTRO) + \
          clause("1", "", f'<p class="w-lede">{C.EACH_YEAR}</p><div class="w-stages">{led}</div>') + \
          clause("", "", fig("F", "21/9"), "w-figsec") + \
          clause("2", "Who can enter", f'<div class="prose"><p>{C.WHO}</p></div>') + \
          clause("3", "What we are looking for", f'<div class="prose"><p>{C.LOOKING}</p></div>') + \
          clause("4", "Before you enter", f'<div class="prose"><p>{C.BEFORE}</p></div><a class="btn btn-i" href="rules.html">Official Rules</a>') + \
          clause("5", "A gateway to real projects", f'<div class="prose"><p>{C.GATEWAY}</p></div>') + END

    def challenges():
        rows = "".join(f'<div class="row w-crow" id="c{i+1}"><span class="n">{i+1}</span><h3>{e(t)}</h3><p>{q}</p>'
                       f'<span class="w-go"><a class="btn btn-a" data-open-only href="submit.html?c={i+1}">Enter this challenge</a><span class="w-small" data-closed-only>{T("Closed-state behaviour TBC")}</span></span></div>'
                       for i, (t, q) in enumerate(CH))
        return head(NAV_NO["challenges"], "10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.") + \
          f'<section class="sec"><div class="wrap"><div class="idx">{rows}</div></div></section>' + END

    def prizes():
        rl = "".join(f'<li>{r}</li>' for r in C.WIN_REWARDS)
        ten = "".join(f'<li>{r}</li>' for r in C.TEN_REWARDS)
        return head(NAV_NO["prizes"], "Recognition that travels across a continent") + \
          clause("1", "Winner", f'<p class="big"><span class="w-fill">USD {T("[amount]")}</span></p><ul class="rl">{rl}</ul>') + \
          clause("", "", fig("E", "21/8"), "w-figsec") + \
          clause("2", "3 finalists", '<p class="tbc" style="display:inline-block;padding:12px">To be confirmed by ACG</p>') + \
          clause("3", "10 finalists", f'<ul class="rl">{ten}</ul>') + \
          clause("", "", f'<div class="w-note"><p>{C.PAY_NOTE}</p><a href="rules.html#r7">Official Rules</a></div>') + END

    def enter():
        st = ""
        for i, (h, p) in enumerate(C.STEPS):
            h = h or C.step5()
            chips = '<p class="w-chips">' + ", ".join(C.CHIPS) + '</p>' if i == 1 else ""
            st += f'<li><span class="k">{i+1}</span><h3>{h}</h3><p>{p}</p>{chips}</li>'
        crit = "".join(f'<div class="r"><span class="v">{w}%</span><span class="w-cbar"><i style="width:{w*100//30}%"></i></span><span>{c}</span></div>' for c, w in CRIT)
        tips = "".join(f'<li>{t}</li>' for i, t in enumerate(C.TIPS))
        return head(NAV_NO["enter"], "How to Enter", extra='<p class="w-small">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>') + \
          f'<section class="sec"><div class="wrap"><ol class="w-steps">{st}</ol></div></section>' + \
          clause("", "Tips for a strong entry", f'<ul class="w-tips">{tips}</ul>') + \
          clause("", "Judging criteria", f'<div class="ledger">{crit}</div>{cta()}')

    def dates():
        rows = "".join(f'<li data-i="{i}"><span class="w-d">{T(d)}</span><span>{m}</span><span class="x-st" hidden></span></li>' for i, (d, m) in enumerate(DATES))
        cd = '<div class="cd" data-open-only><b data-days>—</b><p>Submissions close in <span data-days>[X]</span> days (' + T("15 April 2027") + ')</p></div>'
        return head(None, "Key Dates", extra='<p class="w-small">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>' + cd) + \
          f'<section class="sec"><div class="wrap"><ol class="w-dates" data-tl>{rows}</ol></div></section>' + END

    def jury():
        rows = "".join(f'<li><strong class="tbc">[Name]</strong><span>{T("[Title, organisation]")}</span><button class="w-link" data-bio="{i}">Read full bio</button></li>' for i in range(8))
        return head(NAV_NO["jury"], "An independent international jury", C.JURY_INTRO) + \
          '<div data-members-pre>' + clause("", "", hold('The jury will be announced on ' + T("17 February 2027") + '.')) + '</div><div data-members-post>' + \
          clause("", "Fatma Samoura", f'<p class="w-role">Jury chair</p><div class="prose"><p class="w-lede">{C.CHAIR_BIO}</p></div><button class="btn btn-i" data-bio="chair">Read full bio</button>', "w-chair").replace('<section class="sec w-chair">', '<section class="sec w-chair" data-chair-only>', 1) + \
          '<div data-prechair-only>' + clause("", "", hold('Jury chair to be announced on ' + T("3 March 2027") + '.')) + '</div>' + \
          f'<section class="sec"><div class="wrap"><ol class="w-list">{rows}</ol><p class="w-small" style="margin-top:16px">One row per confirmed juror (name, role, full bio). {T("Names, roles and bios TBC")}</p></div></section></div>' + END

    def faq():
        items = "".join(clause("", "", f'<h3 class="w-q" id="q{i+1}">{q}</h3><div class="prose w-ans"><p>{a}</p></div>', "w-clause") for i, (q, a) in enumerate(FAQ))
        return head(None, "FAQ") + items + END

    def about():
        return head(None, "About") + \
          clause("1", "African Collaborations Group (ACG)", f'<div class="ph w-logo">ACG logo TBC</div><div class="prose"><p>{C.ACG_TXT} {T("Approved boilerplate TBC")}</p></div><a class="w-link" href="#">ACG website <span class="x-tag">URL TBC</span></a>') + \
          clause("2", "APO Group, strategic partner", f'<div class="ph w-logo">APO Group logo TBC</div><div class="prose"><p>{C.APO_TXT}</p></div><a class="w-link" href="#">APO Group website <span class="x-tag">URL TBC</span></a>') + \
          clause("3", 'Nicolas Pompigne-Mognard <span class="x-tag">section heading TBC</span>',
                 f'<div class="prose"><p class="w-lede">{F[0]}</p><p class="w-pull">{F[1]}</p><details class="w-more"><summary>Read more</summary><p>{F[2]}</p><p>{F[3]}</p><p>{F[4]}</p><p>{F[5]}</p></details></div>') + END

    def legal(h1, extra, idx, body):
        return head(None, h1, extra=extra) + f'<nav class="w-index" aria-label="Sections"><div class="wrap">{idx}</div></nav>' + body
    def rules():
        lab = lambda x: "B" if x == "partB" else x
        idx = "".join(f'<a href="#r{x}">{lab(x)}</a>' for x in C.RULE_IDS)
        body = "".join(f'<section class="sec w-clause" id="r{x}"><div class="wrap g"><div class="label"><span class="k">{lab(x)}</span></div><div class="content"><h3 class="w-q">{"Part B" if x=="partB" else "Section "+x} {T("Section title TBC")}</h3><p class="w-muted">Full text of the Official Rules — to be provided by ACG.{C.RULE_REFS.get(x,"")}</p></div></div></section>' for x in C.RULE_IDS)
        return legal("Official Rules", '<p class="w-small">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="btn btn-i" href="#" aria-disabled="true" style="margin-top:16px">Download PDF <span class="x-tag">file TBC</span></a>', idx, body)
    def privacy():
        return legal("Privacy Policy", '<p class="w-small">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>', '<a href="#p1">1</a>',
                     f'<section class="sec w-clause" id="p1"><div class="wrap g"><div class="label"><span class="k">1</span></div><div class="content"><h3 class="w-q">{T("Section TBC")}</h3><p class="w-muted">Long-form text supplied by ACG.</p></div></div></section>')

    def contact():
        return head(None, "Contact") + '<section class="sec"><div class="wrap"><div class="ledger w-contact">' \
          '<div class="r"><span class="w-cl">Contact</span><a class="tbc v" href="#">[contact email]</a></div>' \
          '<div class="r"><span class="w-cl">Media enquiries</span><a class="tbc v" href="#">[APO Group press contact]</a></div></div></div></section>'

    def submit():
        ft = "".join(f'<div class="r"><span>{a}</span><b>{b}</b></div>' for a, b in C.facts())
        return '<div data-open-only>' + head(None, "Submit your idea", extra='<p class="w-small">' + T("Page intro copy TBC") + '</p>') + \
          f'<section class="sec"><div class="wrap g"><aside class="w-facts"><div class="ledger">{ft}</div><p class="w-small">{C.FACTS_NOTE}</p></aside><div class="w-form"><div class="x-panel" data-x-form></div></div></div></section></div>' + \
          '<div data-closed-only>' + head(None, "Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".") + '</div>'

    def finalists():
        rows = "".join(f'<li class="w-fin" data-fin="{i}"><strong class="tbc">[Name]</strong><span>{T("[Country]")}</span><span>{T("[Challenge]")}</span><span class="x-ribbon">3 finalists <span class="x-tag">label TBC</span></span><span class="w-sum">{T("50-word summary approved by the finalist")}</span></li>' for i in range(10))
        return head(None, "Meet the 10 finalists.") + '<section class="sec"><div class="wrap"><div data-pre-finalists>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027")) + f'</div><div data-post-finalists><ol class="w-list w-flist">{rows}</ol></div></div></section>'

    def winner():
        return head(None, "The 2027 winner.") + '<div data-pre-winner>' + clause("", "", hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027"))) + '</div><div data-post-winner>' + \
          clause("1", "", '<p class="big"><span class="tbc">[Winner name]</span></p><blockquote class="x-cite w-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="w-small">Jury chair</p>') + \
          clause("2", "Ceremony replay", '<div class="ph w-video">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="x-play" aria-label="Play ceremony replay">▶</button></div>') + '</div>'

    return dict(prize=prize, challenges=challenges, prizes=prizes, enter=enter, dates=dates, jury=jury, faq=faq,
                about=about, rules=rules, privacy=privacy, contact=contact, submit=submit, finalists=finalists, winner=winner)
