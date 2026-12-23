"""01 · Architectural Editorial — bespoke inner pages.
12-column grid, hairline rules, captioned image plates, long-form chapters,
rule-separated label lists (no portraits). Copy comes from build.py (Attachments C/D)."""
import html

def make(C):
    T, CH, CRIT, DATES, FAQ, F = C.T, C.CH, C.CRIT, C.DATES, C.FAQ, C.FOUNDER
    iurl, e = C.iurl, html.escape

    def cta(cls="btn btn-primary"): return f'<a class="{cls}" data-cta href="submit.html">Submit your idea</a>'
    def plate(k, ratio="7/6"):
        return (f'<figure class="a-plate"><img src="{iurl(k,1400)}" alt="{e(C.IMGS[k][1])}" loading="lazy" style="aspect-ratio:{ratio}">'
                f'<figcaption class="caption"><span>{e(C.IMGS[k][1])}, existing venue, not an ACG project</span><span>{e(C.IMGS[k][2])} / Unsplash, proposed <span class="x-tag">ACG approval TBC</span></span></figcaption></figure>')

    def draw(n):
        return (f'<figure class="a-plate">{C.art(f"01/{n}.svg")}<figcaption class="caption"><span>Illustrative drawing, not an ACG project</span></figcaption></figure>')
    HEAD_ART = {"Challenges":"district","How to Enter":"c7","Key Dates":"c1","Jury":"stadium","FAQ":"c2","About":"district","Contact":"c8","Finalists":"c3","Winner":"c10"}
    def head(kicker, h1, lede="", img=None, extra=""):
        l = f'<p class="sub">{lede}</p>' if lede else ""
        if not img and kicker in HEAD_ART:
            return (f'<section class="a-head a-drawn"><div class="wrap grid"><div class="a-head-copy"><h1>{h1}</h1>{l}{extra}</div>'
                    f'<div class="a-head-img">{draw(HEAD_ART[kicker])}</div></div></section>')
        if img:
            return (f'<section class="a-head"><div class="wrap grid"><div class="a-head-copy"><h1>{h1}</h1>{l}{extra}</div>'
                    f'<div class="a-head-img">{plate(img)}</div></div></section>')
        return f'<section class="a-head"><div class="wrap grid"><div class="a-head-wide"><h1>{h1}</h1>{l}{extra}</div></div></section>'

    def block(h2, body, cls=""):
        hh = f'<h2>{h2}</h2>' if h2 else ""
        return f'<section class="block {cls}"><div class="wrap grid"><div class="sec-head">{hh}</div><div class="sec-body">{body}</div></div></section>'

    CLOSING = ('<section class="closing"><div class="wrap grid"><h2>Build the future of sport in Africa.</h2>'
               f'<div class="act">{cta("btn")}</div></div></section>')
    def hold(t): return f'<p class="a-hold">{t}</p>'

    # ---------------------------------------------------------------- pages
    def prize():
        met = "".join(f'<div class="metric"><b>{n}</b><span>{w}</span></div>' for n, w in C.SCORE)
        return head("The Prize", "A global competition for Africa's sport infrastructure", C.PRIZE_INTRO, img="C") + \
          block("How it works", f'<p class="pull">{C.EACH_YEAR}</p><div class="metrics">{met}</div>') .replace("<h2>How it works</h2>", '<h2><span class="x-tag">section heading TBC</span></h2>') + \
          block("Who can enter", f'<div class="prose"><p class="a-lede">{C.WHO}</p></div>') + \
          block("What we are looking for", f'<div class="prose"><p class="a-lede">{C.LOOKING}</p></div>') + \
          block("Before you enter", f'<div class="prose"><p class="a-lede">{C.BEFORE}</p></div><a class="btn btn-ghost" href="rules.html">Official Rules</a>') + \
          f'<section class="block pano"><div class="wrap">{plate("D","21/8")}</div></section>' + \
          block("A gateway to real projects", f'<div class="prose"><p class="a-lede">{C.GATEWAY}</p></div>') + CLOSING

    def challenges():
        idx = "".join(f'<a class="entry" href="#c{i+1}"><span class="n">{i+1}</span><h3>{e(t)}</h3><p>{q}</p><span class="go">Read</span></a>' for i, (t, q) in enumerate(CH)).replace('<span class="go">Read</span>', '')
        chapters = ""
        for i, (t, q) in enumerate(CH):
            n = i + 1
            chapters += (f'<section class="block a-chapter" id="c{n}"><div class="wrap grid">'
                         f'<div class="sec-head"><h2><span class="a-num">{n}.</span> {e(t)}</h2></div>'
                         f'<div class="sec-body"><p class="pull">{q}</p>'
                         f'<a class="btn btn-primary" data-open-only href="submit.html?c={n}">Enter this challenge</a>'
                         f'<span class="a-small" data-closed-only>{T("Closed-state behaviour TBC")}</span>'
                         f'<div class="a-chplate">{draw(f"c{n}")}</div></div></div></section>')
        return head("Challenges", "10 challenges. One objective: financial sustainability.", "You may respond to one challenge or several. Each response is a separate entry.") + \
          f'<section class="a-contents"><div class="wrap"><div class="index" style="margin-top:0">{idx}</div></div></section>' + chapters + CLOSING

    def prizes():
        rw = "".join(f'<div class="reward"><span>{r}</span></div>' for r in C.WIN_REWARDS)
        ten = "".join(f'<div class="reward"><span>{r}</span></div>' for r in C.TEN_REWARDS)
        return head("Prizes", "Recognition that travels across a continent", img="E") + \
          block("Winner", f'<p class="grand">USD {T("[amount]")}</p><div class="a-rule">{rw}</div>') + \
          block("3 finalists", '<p class="tbc" style="display:inline-block;padding:12px">To be confirmed by ACG</p>') + \
          block("10 finalists", f'<div class="a-rule">{ten}</div>') + \
          block("", f'<div class="a-note"><p>{C.PAY_NOTE}</p><a href="rules.html#r7">Official Rules</a></div>', "a-notrule") + CLOSING

    def enter():
        rows = ""
        for i, (h, p) in enumerate(C.STEPS):
            h = h or C.step5()
            chips = '<span class="a-chips">' + ", ".join(C.CHIPS) + '</span>' if i == 1 else ""
            rows += f'<div class="entry a-step"><span class="n">{i+1}</span><h3>{h}</h3><p>{p}{chips}</p></div>'
        crit = "".join(f'<div class="metric a-crit"><b>{w}%</b><span>{c}<i style="width:{w*100//30}%" aria-hidden="true"></i></span></div>' for c, w in CRIT)
        tips = "".join(f'<li>{t}</li>' for t in C.TIPS)
        return head("How to Enter", "How to Enter", extra='<p class="a-small">' + T("Page headline/intro TBC — not supplied in Attachment C") + '</p>') + \
          f'<section class="block"><div class="wrap"><div class="index" style="margin-top:0">{rows}</div></div></section>' + \
          block("Tips for a strong entry", f'<ul class="a-tips">{tips}</ul>') + \
          block("Judging criteria", f'<div class="metrics">{crit}</div>{cta()}')

    def dates():
        lis = "".join(f'<li data-i="{i}"><span class="a-d">{T(d)}</span><span class="a-m">{m}</span><span class="x-st" hidden></span></li>' for i, (d, m) in enumerate(DATES))
        return head("Key Dates", "Key Dates", extra='<p class="a-small">' + T("Page intro TBC") + '<br>' + T("All dates pending ACG's revised calendar (Go-Live no later than 31 May 2027)") + '</p>'
                    '<div class="count" data-open-only><b data-days>—</b><span>Submissions close in <span data-days>[X]</span> days (' + T("15 April 2027") + ')</span></div>') + \
          f'<section class="block"><div class="wrap"><ol class="a-dates" data-tl>{lis}</ol></div></section>' + CLOSING

    def label(n, name_html, role_html, bio_attr):
        return (f'<li class="a-label"><strong>{name_html}</strong><span class="a-small">{role_html}</span>'
                f'<button class="a-link" data-bio="{bio_attr}">Read full bio</button></li>')
    def jury():
        cards = "".join(label(i+1, '<span class="tbc">[Name]</span>', T("[Title, organisation]"), i) for i in range(8))
        return head("Jury", "An independent international jury", C.JURY_INTRO) + \
          '<div data-members-pre>' + block("", hold('The jury will be announced on ' + T("17 February 2027") + '.'), "a-notrule") + '</div><div data-members-post>' + \
          f'<section class="block" data-chair-only><div class="wrap grid"><div class="sec-head"><h2 class="a-big">Fatma Samoura</h2><p class="a-small">Jury chair</p></div><div class="sec-body"><p class="pull" style="color:inherit">{C.CHAIR_BIO}</p><button class="btn btn-ghost" data-bio="chair">Read full bio</button></div></div></section>' + \
          '<div data-prechair-only>' + block("", hold('Jury chair to be announced on ' + T("3 March 2027") + '.'), "a-notrule") + '</div>' + \
          f'<section class="block"><div class="wrap"><ol class="a-labels">{cards}</ol><p class="a-small" style="margin-top:20px">One card per confirmed juror (name, role, full bio). {T("Names, roles and bios TBC")}</p></div></section></div>' + CLOSING

    def faq():
        toc = "".join(f'<li><a href="#q{i+1}">{q}</a></li>' for i, (q, a) in enumerate(FAQ))
        items = "".join(f'<details id="q{i+1}"><summary>{q}</summary><div class="a-a">{a}</div></details>' for i, (q, a) in enumerate(FAQ))
        return head("FAQ", "FAQ") + f'<section class="block"><div class="wrap a-faq"><nav aria-label="Questions"><ol>{toc}</ol></nav><div class="a-faq-items">{items}</div></div></section>' + CLOSING

    def about():
        return head("About", "About") + \
          block("African Collaborations Group (ACG)", f'<div class="ph a-logo">ACG logo TBC</div><div class="prose"><p class="a-lede">{C.ACG_TXT} {T("Approved boilerplate TBC")}</p></div><a class="a-link" href="#">ACG website <span class="x-tag">URL TBC</span></a>') + \
          block("APO Group, strategic partner", f'<div class="ph a-logo">APO Group logo TBC</div><div class="prose"><p class="a-lede">{C.APO_TXT}</p></div><a class="a-link" href="#">APO Group website <span class="x-tag">URL TBC</span></a>') + \
          block('Nicolas Pompigne-Mognard <span class="x-tag">section heading TBC</span>',
                f'<div class="prose"><p class="a-lede">{F[0]}</p></div><p class="pull">{F[1]}</p><details class="a-more"><summary>Read more</summary><div class="prose"><p>{F[2]}</p><p>{F[3]}</p><p>{F[4]}</p><p>{F[5]}</p></div></details>') + CLOSING

    def legal(h1, extra, toc, body):
        return head("Legal", h1, extra=extra) + f'<section class="block"><div class="wrap a-legal"><nav aria-label="Sections"><ol>{toc}</ol></nav><div class="prose">{body}</div></div></section>'
    def rules():
        lab = lambda x: "Part B" if x == "partB" else f"Section {x}"
        toc = "".join(f'<li><a href="#r{x}">{lab(x)} {T("title TBC")}</a></li>' for x in C.RULE_IDS)
        body = "".join(f'<section id="r{x}"><h2>{"Part B" if x=="partB" else x+"."} {T("Section title TBC")}</h2><p>Full text of the Official Rules — to be provided by ACG.{C.RULE_REFS.get(x,"")}</p></section>' for x in C.RULE_IDS)
        return legal("Official Rules", '<p class="a-small">Terms &amp; Conditions, ' + T("version / effective date TBC") + '</p><a class="btn btn-ghost" href="#" aria-disabled="true">Download PDF <span class="x-tag">file TBC</span></a>', toc, body)
    def privacy():
        return legal("Privacy Policy", '<p class="a-small">' + T("Full text to be provided by ACG; section anchors TBC") + '</p>',
                     f'<li><a href="#p1">{T("Section titles TBC")}</a></li>', f'<section id="p1"><h2>{T("Section TBC")}</h2><p>Long-form text supplied by ACG.</p></section>')

    def contact():
        return head("Contact", "Contact") + \
          block("Contact", '<a class="tbc a-biglink" href="#">[contact email]</a>') + block("Media enquiries", '<a class="tbc a-biglink" href="#">[APO Group press contact]</a>')

    def submit():
        ft = "".join(f'<div class="metric"><span>{a}</span><b class="a-fact">{b}</b></div>' for a, b in C.facts())
        return '<div data-open-only>' + head("Submit", "Submit your idea", extra='<p class="a-small">' + T("Page intro copy TBC") + '</p>') + \
          f'<section class="block"><div class="wrap grid"><aside class="a-facts"><div class="metrics">{ft}</div><p class="a-small">{C.FACTS_NOTE}</p></aside><div class="a-form"><div class="x-panel" data-x-form></div></div></div></section></div>' + \
          '<div data-closed-only>' + head("Submit", "Submissions for 2027 are now closed.", "Finalists will be announced on " + T("2 June 2027") + ".") + '</div>'

    def finalists():
        cards = "".join(f'<li class="a-label a-fin" data-fin="{i}"><span class="x-ribbon">3 finalists <span class="x-tag">label TBC</span></span><strong class="tbc">[Name]</strong><span class="a-small">{T("[Country]")}, {T("[Challenge]")}</span><span class="a-small">{T("50-word summary approved by the finalist")}</span></li>' for i in range(10))
        return head("Finalists", "Meet the 10 finalists.") + '<section class="block"><div class="wrap"><div data-pre-finalists>' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("2 June 2027")) + f'</div><div data-post-finalists><ol class="a-labels">{cards}</ol></div></div></section>'

    def winner():
        return head("Winner", "The 2027 winner.") + '<div data-pre-winner><section class="block"><div class="wrap">' + \
          hold(T("Pre-publication holding message TBC") + '. Page publishes ' + T("12 July 2027")) + '</div></section></div><div data-post-winner>' + \
          block('<span class="tbc">[Winner name]</span>', '<blockquote class="x-cite">' + T("Citation from the jury chair TBC") + '</blockquote><p class="a-small">Jury chair</p>') + \
          '<section class="block"><div class="wrap"><h2 class="a-h2">Ceremony replay</h2><figure class="a-plate"><div class="ph a-video">Ceremony video — externally hosted, link TBC<br>(click-to-load: nothing loads until played)<button class="x-play" aria-label="Play ceremony replay">▶</button></div><figcaption class="caption"><span>Ceremony replay</span><span>' + T("Hosting platform TBC") + '</span></figcaption></figure></div></section></div>'

    return dict(prize=prize, challenges=challenges, prizes=prizes, enter=enter, dates=dates, jury=jury, faq=faq,
                about=about, rules=rules, privacy=privacy, contact=contact, submit=submit, finalists=finalists, winner=winner)
