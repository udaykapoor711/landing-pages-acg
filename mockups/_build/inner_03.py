"""03 · Contemporary Pan-African — bespoke inner pages.
Deep-green heads with an arched image frame, the track-line motif (from stadium geometry)
as section dividers, terracotta bands, lime CTAs, ruled lists instead of cards.
Copy comes from build.py (Attachments C/D)."""
import html

def make(C):
    T, CH, CRIT, DATES, FAQ, F = C.T, C.CH, C.CRIT, C.DATES, C.FAQ, C.FOUNDER
    iurl, icredit, e = C.iurl, C.icredit, html.escape

    def cta(cls="btn btn-lime"): return f'<a class="{cls}" data-cta href="submit.html">Submit your idea</a>'
    MOTIF = '<div class="motif" aria-hidden="true"></div>'
    def arch(k):
        return f'<figure class="p-arch"><img src="{iurl(k,1000)}" alt="{e(C.IMGS[k][1])}" loading="lazy"><figcaption>{icredit(k)}</figcaption></figure>'

    def head(h1, lede="", img=None, extra=""):
        l = f'<p class="sub">{lede}</p>' if lede else ""
        if img:
            return (f'<section class="hero p-head">{C.art("03/bend.svg","p-bend")}<div class="wrap hero-grid"><div class="hero-copy"><h1>{h1}</h1>{l}{extra}</div>'
                    f'<div class="hero-img">{arch(img)}</div></div></section>{MOTIF}')
        return f'<section class="hero p-head p-head-s">{C.art("03/bend.svg","p-bend")}<div class="wrap"><h1>{h1}</h1>{l}{extra}</div></section>{MOTIF}'

    def sec(inner, cls=""): return f'<section class="sec {cls}"><div class="wrap">{inner}</div></section>'
    FINAL = '<section class="final">' + C.art("03/oval.svg", "p-oval") + \
            '<div class="wrap"><h2>Build the future of sport in Africa.</h2>' + cta() + '</div></section>'
    def hold(t, dark=False): return sec(f'<p class="p-hold">{t}</p>', "on-dark" if dark else "")

    # ---------------------------------------------------------------- pages
    def prize():
        score = "".join(f'<div class="p-stat"><b>{n}</b><span>{w}</span></div>' for n, w in C.SCORE)
        return head("A global competition for Africa's sport infrastructure", C.PRIZE_INTRO, img="H") + \
          sec(f'<div class="two"><div class="p-stats">{score}</div><p class="p-big">{C.EACH_YEAR}</p></div>') + \
          sec(f'<div class="p-pair"><article class="p-card"><div class="in"><h2>Who can enter</h2><p>{C.WHO}</p></div></article>'
              f'<article class="p-card"><div class="in"><h2>What we are looking for</h2><p>{C.LOOKING}</p></div></article></div>', "p-tight") + \
          sec(f'<div class="two"><h2>Before you enter</h2><div><p class="p-big" style="margin-bottom:28px">{C.BEFORE}</p><a class="btn btn-line" href="rules.html">Official Rules</a></div></div>', "on-dark") + \
          sec(f'<div class="terra-band"><h2>A gateway to real projects</h2><div><p>{C.GATEWAY}</p></div></div>'
              f'<figure class="p-wide"><img src="{iurl("D",1600)}" alt="{e(C.IMGS["D"][1])}" loading="lazy"><figcaption>{icredit("D")}</figcaption></figure>') + FINAL

    def challenges():
        nav = "".join(f'<a href="#c{i+1}">{i+1}</a>' for i in range(10))
        cards = ""
        for i, (t, q) in enumerate(CH):
            n = i + 1
            media = C.art(f"03/c{n}.svg")
            cards += (f'<article class="p-card p-ch" id="c{n}">{media}<div class="in">'
                      f'<h2><span class="p-n">{n}</span> {e(t)}</h2><p class="p-q">{q}</p>'
                      f'<a class="btn btn-lime" data-open-only href="submit.html?c={n}">Enter this challenge</a>'
                      f'<span class="p-small" data-closed-only>{T("Closed-state behaviour TBC")}</span></div></article>')
        return head("10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.", img="I") + \
          f'<nav class="p-pills" aria-label="Challenges"><div class="wrap">{nav}</div></nav>' + sec(f'<div class="p-chgrid">{cards}</div>') + FINAL

    def prizes():
        rw = "".join(f'<div>{r}</div>' for r in C.WIN_REWARDS)
        ten = "".join(f'<li>{r}</li>' for r in C.TEN_REWARDS)
        return head("Recognition that travels across a continent", img="E") + \
          sec(f'<div class="rw" style="margin-top:0"><div class="hero-r"><h2>Winner</h2><span class="amt">USD {T("[amount]")}</span></div>{rw}</div>', "on-dark") + \
          sec(f'<div class="p-pair"><article class="p-card"><div class="in"><h2>3 finalists</h2><p class="tbc" style="display:inline-block;padding:12px">To be confirmed by ACG</p></div></article>'
              f'<article class="p-card"><div class="in"><h2>10 finalists</h2><ul class="p-list">{ten}</ul></div></article></div>'
              f'<div class="p-note"><p>{C.PAY_NOTE}</p><a href="rules.html#r7">Official Rules</a></div>') + FINAL

    def enter():
        st = ""
        for i, (h, p) in enumerate(C.STEPS):
            h = h or C.step5()
            chips = '<div class="p-chips">' + "".join(f'<span>{c}</span>' for c in C.CHIPS) + '</div>' if i == 1 else ""
            st += f'<li><span class="p-dot">{i+1}</span><div><h3>{h}</h3><p>{p}</p>{chips}</div></li>'
        cols = ["#FFFFFF", "#E96B35", "#E7FF43", "#9BC2B0", "#F2A47E"]; inks = ["#131513"] * 5
        seg = "".join(f'<span style="flex:{w};background:{cols[i]};color:{inks[i]}">{w}%</span>' for i, (c, w) in enumerate(CRIT))
        rows = "".join(f'<li><i style="background:{cols[i]}"></i><span>{c}</span><b>{w}%</b></li>' for i, (c, w) in enumerate(CRIT))
        tips = "".join(f'<li>{t}</li>' for t in C.TIPS)
        return head("How to Enter", extra='<p class="p-small">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>') + \
          sec(f'<ol class="p-track">{st}</ol>') + \
          sec(f'<div class="terra-band"><h2>Tips for a strong entry</h2><ul class="p-tips">{tips}</ul></div>', "p-tight") + \
          sec(f'<h2>Judging criteria</h2><div class="p-seg" role="img" aria-label="Weights: 30, 20, 20, 15, 15 percent">{seg}</div><ul class="p-crit">{rows}</ul><div style="margin-top:36px">{cta()}</div>', "on-dark")

    def dates():
        lis = "".join(f'<li data-i="{i}"><span class="p-lane" aria-hidden="true"></span><div><span class="p-d">{T(d)}</span><span class="p-m">{m}</span><span class="x-st" hidden></span></div></li>' for i, (d, m) in enumerate(DATES))
        cd = '<div class="count" data-open-only><b data-days>—</b><span>Submissions close in <span data-days>[X]</span> days (' + T("15 April 2027") + ')</span></div>'
        return head("Key Dates", extra='<p class="p-small" style="margin-bottom:24px">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>' + cd) + \
          sec(f'<ol class="p-tl" data-tl>{lis}</ol>') + FINAL

    def jury():
        cards = "".join(f'<li class="p-card"><div class="in"><strong class="tbc">[Name]</strong><span class="p-small">{T("[Title, organisation]")}</span><button class="p-link" data-bio="{i}">Read full bio</button></div></li>' for i in range(8))
        return head("An independent international jury", C.JURY_INTRO) + \
          '<div data-members-pre>' + hold('The jury will be announced on ' + T("17 February 2027") + '.') + '</div><div data-members-post>' + \
          sec(f'<div class="p-chair"><div class="p-archpanel" aria-hidden="true"><div class="motif lime"></div><div class="motif lime"></div><div class="motif lime"></div></div>'
              f'<div><h2 class="p-name">Fatma Samoura</h2><p class="p-big" style="margin:-8px 0 20px">Jury chair</p><p class="p-big" style="margin-bottom:28px">{C.CHAIR_BIO}</p><button class="btn btn-line" data-bio="chair">Read full bio</button></div></div>', "on-dark").replace('<section class="sec on-dark">', '<section class="sec on-dark" data-chair-only>', 1) + \
          '<div data-prechair-only>' + hold('Jury chair to be announced on ' + T("3 March 2027") + '.') + '</div>' + \
          sec(f'<ol class="p-jgrid">{cards}</ol><p class="p-small" style="margin-top:20px">One card per confirmed juror (name, role, full bio). {T("Names, roles and bios TBC")}</p>') + '</div>' + FINAL

    def faq():
        items = "".join(f'<details id="q{i+1}"><summary>{q}</summary><div class="p-a">{a}</div></details>' for i, (q, a) in enumerate(FAQ))
        return head("FAQ") + sec(f'<div class="p-faq">{items}</div>') + FINAL

    def about():
        return head("About") + \
          sec(f'<div class="p-pair"><article class="p-org"><div class="ph p-logo">ACG logo TBC</div><h2>African Collaborations Group (ACG)</h2><p>{C.ACG_TXT} {T("Approved boilerplate TBC")}</p><a class="p-link" href="#">ACG website <span class="x-tag">URL TBC</span></a></article>'
              f'<article class="p-org"><div class="ph p-logo">APO Group logo TBC</div><h2>APO Group, strategic partner</h2><p>{C.APO_TXT}</p><a class="p-link" href="#">APO Group website <span class="x-tag">URL TBC</span></a></article></div>', "on-dark") + \
          sec(f'<div class="two"><h2>Nicolas Pompigne-Mognard <span class="x-tag">section heading TBC</span></h2><div class="prose"><p class="p-big">{F[0]}</p>'
              f'<blockquote class="p-pull">{F[1]}</blockquote><details class="p-more"><summary>Read more</summary><p>{F[2]}</p><p>{F[3]}</p><p>{F[4]}</p><p>{F[5]}</p></details></div></div>') + FINAL

    def legal(h1, extra, toc, body):
        return head(h1, extra=extra) + sec(f'<div class="p-legal"><nav aria-label="Sections"><ol>{toc}</ol></nav><div class="p-paper">{body}</div></div>')
    def rules():
        toc = "".join(f'<li><a href="#r{x}">{"Part B" if x=="partB" else "Section "+x} {T("title TBC")}</a></li>' for x in C.RULE_IDS)
        body = "".join(f'<section id="r{x}"><h2>{"Part B" if x=="partB" else x+"."} {T("Section title TBC")}</h2><p>Full text of the Official Rules — to be provided by ACG.{C.RULE_REFS.get(x,"")}</p></section>' for x in C.RULE_IDS)
        return legal("Official Rules", '<p class="p-small" style="margin-bottom:20px">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="btn btn-line" href="#" aria-disabled="true">Download PDF <span class="x-tag">file TBC</span></a>', toc, body)
    def privacy():
        return legal("Privacy Policy", '<p class="p-small">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>',
                     f'<li><a href="#p1">{T("Section titles TBC")}</a></li>', f'<section id="p1"><h2>{T("Section TBC")}</h2><p>Long-form text supplied by ACG.</p></section>')

    def contact():
        return head("Contact") + sec('<div class="p-pair"><article class="p-ct p-ct-g"><div class="in"><h2>Contact</h2><a class="tbc p-biglink" href="#">[contact email]</a></div></article>'
                                     '<article class="p-ct p-ct-t"><div class="in"><h2>Media enquiries</h2><a class="tbc p-biglink" href="#">[APO Group press contact]</a></div></article></div>')

    def submit():
        ft = "".join(f'<li><span>{a}</span><b>{b}</b></li>' for a, b in C.facts())
        return '<div data-open-only>' + head("Submit your idea", extra='<p class="p-small">' + T("Page intro copy TBC") + '</p>') + \
          sec(f'<ul class="p-facts">{ft}</ul><p class="p-small" style="margin:12px 0 40px">{C.FACTS_NOTE}</p><div class="p-formwrap">{MOTIF}<div class="x-panel" data-x-form></div></div>') + '</div>' + \
          '<div data-closed-only>' + head("Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".") + '</div>'

    def finalists():
        cards = "".join(f'<article class="p-card p-fin" data-fin="{i}"><div class="in"><span class="x-ribbon">3 finalists <span class="x-tag">label TBC</span></span><h3 class="tbc">[Name]</h3><p class="p-small">{T("[Country]")}, {T("[Challenge]")}</p><p class="p-small">{T("50-word summary approved by the finalist")}</p></div></article>' for i in range(10))
        return head("Meet the 10 finalists.") + '<div data-pre-finalists>' + hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027")) + \
          '</div><div data-post-finalists>' + sec(f'<div class="p-fgrid">{cards}</div>') + '</div>'

    def winner():
        return head("The 2027 winner.") + '<div data-pre-winner>' + hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027")) + '</div><div data-post-winner>' + \
          sec('<h2 class="p-name"><span class="tbc">[Winner name]</span></h2><blockquote class="x-cite p-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="p-small">Jury chair</p>', "on-dark") + \
          sec('<h2>Ceremony replay</h2><div class="ph p-video">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="x-play" aria-label="Play ceremony replay">▶</button></div>') + '</div>'

    return dict(prize=prize, challenges=challenges, prizes=prizes, enter=enter, dates=dates, jury=jury, faq=faq,
                about=about, rules=rules, privacy=privacy, contact=contact, submit=submit, finalists=finalists, winner=winner)
