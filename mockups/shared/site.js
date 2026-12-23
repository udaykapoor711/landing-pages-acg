/* Shared behaviour for all six multi-page mockups.
   Content strings below are verbatim from Attachments C and D. */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const PAGE=document.body.dataset.page||'index';

/* ---------- Prototype state (persists across pages) ---------- */
const STATES=['Submissions open, jury not yet announced','Open, jury members published','Open, jury chair published','Submissions closed','10 finalists published','3 finalists highlighted','Winner published'];
let S=0; try{S=+(localStorage.getItem('acg-mock-state')||0)||0}catch(e){}
const isOpen=()=>S<=2;

const proto=document.createElement('div');
proto.className='x-proto';proto.setAttribute('role','region');proto.setAttribute('aria-label','Prototype controls (not part of the site)');
proto.innerHTML=`<span><b>${document.body.dataset.dirname||'Mockup'}</b>, prototype controls</span>
<label>Site state <select id="x-state">${STATES.map((s,i)=>`<option value="${i}">${s}</option>`).join('')}</select></label>
<a href="../index.html">All directions</a>
<span class="x-key"><i>dashed</i> = TBC / not yet confirmed by ACG; all dates pending revised calendar</span>`;
document.body.prepend(proto);
const fr=document.createElement('div');fr.className='x-fr-note';fr.setAttribute('role','status');
fr.innerHTML='Version française — traduction fournie par ACG <span class="x-tag">FR copy TBC</span>, showing English copy';
proto.after(fr);
const sel=$('#x-state');sel.value=S;
sel.addEventListener('change',()=>{S=+sel.value;try{localStorage.setItem('acg-mock-state',S)}catch(e){}apply()});

/* ---------- Countdown ---------- */
const days=Math.max(0,Math.ceil((Date.UTC(2027,3,15,23,59)-Date.now())/864e5));

function apply(){
  const cta=[['Submit your idea','submit.html'],['Submit your idea','submit.html'],['Submit your idea','submit.html'],['Label TBC (closed)','dates.html'],['See the finalists','finalists.html'],['See the finalists','finalists.html'],['See the winner','winner.html']][S];
  $$('[data-cta]').forEach(a=>{a.textContent=cta[0];a.setAttribute('href',cta[1]);a.classList.toggle('tbc',S===3)});
  const vis=(sel,show)=>$$(sel).forEach(e=>e.hidden=!show);
  vis('[data-open-only]',isOpen());vis('[data-closed-only]',!isOpen());
  vis('[data-chair-only]',S>=2);vis('[data-prechair-only]',S<2);
  vis('[data-members-post]',S>=1);vis('[data-members-pre]',S<1);
  vis('[data-post-finalists]',S>=4);vis('[data-pre-finalists]',S<4);
  vis('[data-post-winner]',S>=6);vis('[data-pre-winner]',S<6);
  $$('[data-days]').forEach(e=>e.textContent=days);
  $$('[data-tl] li').forEach(li=>{const i=+li.dataset.i;li.classList.toggle('past',i<=S);li.classList.toggle('next',i===S+1);
    const st=li.querySelector('.x-st');if(st){st.hidden=!(i<=S||i===S+1);st.textContent=i<=S?'Done':'Next'}});
  $$('[data-fin]').forEach(c=>c.classList.toggle('top',S>=5&&+c.dataset.fin<3));
}

/* ---------- Mobile drawer ---------- */
const NAV=[['The Prize','prize.html'],['Challenges','challenges.html'],['Prizes','prizes.html'],['How to Enter','enter.html'],['Jury','jury.html'],['FAQ','faq.html'],['Log in','submit.html']];
const header=$('header');
const menuBtn=$('header button.menu, header button.menu-btn');
if(header&&menuBtn){
  const d=document.createElement('nav');d.className='x-drawer';d.id='x-drawer';d.setAttribute('aria-label','Mobile');
  d.innerHTML=NAV.map(([l,h])=>`<a href="${h}" ${h===PAGE+'.html'&&l!=='Log in'?'aria-current="page"':''}>${l}</a>`).join('')+'<a href="#" data-lang-fr lang="fr">Français</a>';
  header.appendChild(d);
  menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-controls','x-drawer');
  menuBtn.addEventListener('click',()=>{const o=d.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o)});
}

/* ---------- Language switch (FR copy not yet supplied) ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('a,button');if(!t||!t.closest('header,footer,.x-drawer'))return;
  const txt=t.textContent.trim();
  const toFr=txt==='FR'||txt==='Français'||t.hasAttribute('data-lang-fr'), toEn=txt==='EN'||txt==='English';
  if(!toFr&&!toEn)return;
  e.preventDefault();document.body.classList.toggle('x-fr',toFr);document.documentElement.lang=toFr?'fr':'en';
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.lang==='fr')===toFr));
});

/* ---------- Cookie banner ---------- */
const ck=document.createElement('div');ck.className='x-cookie';ck.setAttribute('role','dialog');ck.setAttribute('aria-label','Cookie preferences');
ck.innerHTML=`<p><strong>Cookies</strong> <span class="x-tag">copy TBC</span></p>
<p class="x-small" style="margin-top:6px;color:#555">Essential cookies always on; analytics cookies only after consent; choice changeable at any time. <span class="tbc">Banner wording TBC</span></p>
<div class="x-row"><button class="x-btn x-btn-sec" data-ck>Reject <span class="x-tag">TBC</span></button><button class="x-btn x-btn-brand" data-ck>Accept <span class="x-tag">TBC</span></button></div>`;
document.body.appendChild(ck);
try{if(sessionStorage.getItem('acg-ck'))ck.hidden=true}catch(e){}
$$('[data-ck]',ck).forEach(b=>b.addEventListener('click',()=>{ck.hidden=true;try{sessionStorage.setItem('acg-ck',1)}catch(e){}}));
$$('[data-cookie-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();ck.hidden=false}));

/* ---------- Jury bio modal ---------- */
if($('[data-bio]')){
  const dlg=document.createElement('dialog');dlg.className='x-dialog';
  dlg.innerHTML='<div style="position:relative"><button class="x-dlg-x" aria-label="Close">×</button><div class="x-dlg"></div></div>';
  document.body.appendChild(dlg);
  $('.x-dlg-x',dlg).onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-bio]');if(!b)return;const chair=b.dataset.bio==='chair';
    $('.x-dlg',dlg).innerHTML=`<div class="x-ph">${chair?'Chair portrait TBC':'Photo TBC'}</div><div><h2 class="x-h" style="font-size:28px;margin:0 0 6px">${chair?'Fatma Samoura':'<span class="tbc">[Name]</span>'}</h2><p class="x-muted" style="margin:0 0 16px">${chair?'Jury Chair':'<span class="tbc">[Title, organisation]</span>'}</p><p class="x-main" style="background:none"><span class="tbc">Full bio TBC — supplied by ACG</span></p></div>`;
    dlg.showModal()});
}

/* ---------- Challenges page: jump select ---------- */
const jump=$('[data-jump]');if(jump)jump.addEventListener('change',()=>{location.hash='c'+jump.value});

/* ---------- Entry form (Attachment D) ---------- */
const CH=['Revenue Innovation','Technology & Smart Districts','Entertainment Programming','Job Creation & Local Economy','Financial Innovation','Hospitality & Tourism Integration','Youth & Talent Development','Broadcast, Media & Content','Sustainability & Climate Resilience','Naming Rights, Sponsorship & Brand Partnerships'];
const COUNTRIES='<option value="">Select</option><option>All countries — list TBC</option>';
const STEPS=[
 {t:'Account',f:[
  {l:'Email address',type:'email',req:1,h:'Verified by one-time code before continuing'},
  {l:'Password',type:'password',req:1,h:'Minimum 10 characters'},
  {l:'Preferred language',type:'select',req:1,o:['English','Français'],h:'Sets the language of the form and emails'}],
  extra:'<p class="x-small x-muted" style="margin:-4px 0 18px">Optional: sign in with Google or LinkedIn <span class="x-tag">button labels TBC</span></p>'},
 {t:'About you',f:[
  {l:'First name',type:'text',req:1},{l:'Last name',type:'text',req:1},
  {l:'Date of birth',type:'date',req:1,h:"Must be 18 or over on <span class='tbc'>15 January 2027</span>; block if under 18"},
  {l:'Country of residence',type:'country',req:1},{l:'Nationality',type:'country',req:1},
  {l:'City',type:'text',req:1},{l:'Phone (with country code)',type:'tel',req:1},
  {l:'Organisation (if any)',type:'text'},{l:'Role or title',type:'text'},
  {l:'Which best describes you?',type:'select',req:1,o:['Entrepreneur','Architect or designer','Urban planner','Technologist','Sport business professional','Academic or researcher','Student','Other']},
  {l:'LinkedIn profile',type:'url'},
  {l:'How did you hear about the Prize?',type:'select',req:1,o:['APO Group / news media','Social media','University or academic network','World Football Summit','Sport industry network','Colleague or friend','Other'],h:'For channel reporting'}]},
 {t:'Team',custom:'team'},{t:'Your entry',custom:'entry'},{t:'Declarations',custom:'decl'},{t:'Review and submit',custom:'review'}];
const DECL=[
 ['I have read and accept the Official Rules of the Africa Sport Infrastructure Innovation Prize.',1],
 ['I understand that I keep ownership of my submission, that I grant ACG a limited licence to review, judge and promote it, and that ACG remains free to develop similar ideas and concepts, as set out in section 9.',1],
 ['I understand my submission is not treated as confidential, and I have not included confidential information or trade secrets.',1],
 ["This submission is my (or my team's) original work, I have the right to grant the licence, and it does not infringe anyone else's rights.",1],
 ['I am 18 or over and eligible under section 3 of the Official Rules.',1],
 ['I have read the Privacy Policy.',1],
 ['Optional: ACG may contact me about partnership, collaboration, investment or job opportunities.',0],
 ['Optional: I would like to receive news about the Prize and future editions.',0]];
const form={step:0,data:{},team:'Individual',org:'No',members:1,decl:DECL.map(()=>false),challenge:new URLSearchParams(location.search).get('c')||''};

function field(f,i){const id='x'+i+f.l.replace(/\W/g,'').slice(0,14);const v=form.data[f.l]||'';
  const lab=`<label for="${id}">${f.l}${f.req?'':' <span class="x-opt">(optional)</span>'}</label>`;const hint=f.h?`<p class="x-hint">${f.h}</p>`:'';let input;
  if(f.type==='select')input=`<select id="${id}" data-k="${f.l}"><option value="">Select</option>${f.o.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;
  else if(f.type==='country')input=`<select id="${id}" data-k="${f.l}">${COUNTRIES}</select>`;
  else if(f.type==='textarea')input=`<textarea id="${id}" data-k="${f.l}" data-words="${f.words||''}">${v}</textarea>${f.words?'<p class="x-counter" data-count></p>':''}`;
  else input=`<input id="${id}" type="${f.type}" data-k="${f.l}" value="${v}" ${f.max?`maxlength="${f.max}"`:''}>${f.max?'<p class="x-counter" data-count></p>':''}`;
  return `<div class="x-field">${lab}${input}${hint}</div>`}
const radios=(name,label,opts,cur,note)=>`<fieldset class="x-field"><legend>${label}</legend><div class="x-radios">${opts.map(o=>`<label><input type="radio" name="${name}" value="${o}" ${o===cur?'checked':''}> ${o}</label>`).join('')}</div>${note?`<p class="x-hint">${note}</p>`:''}</fieldset>`;
function count(i){const c=i.parentElement.querySelector('[data-count]');if(!c)return;if(i.dataset.words){const w=i.value.trim()?i.value.trim().split(/\s+/).length:0;c.textContent=`${w} / ${i.dataset.words} words`;c.style.color=w>+i.dataset.words?'#B42318':''}else c.textContent=`${i.value.length} / ${i.maxLength} characters`}

function renderForm(el){
  const st=STEPS[form.step];let body='';
  if(st.f)body=st.f.map(field).join('')+(st.extra||'');
  else if(st.custom==='team'){
    body=radios('team','Are you entering as an individual or a team?',['Individual','Team'],form.team,'Shows team fields if Team');
    if(form.team==='Team'){body+=field({l:'Team name',type:'text',req:1},0)+'<p style="font-weight:600;margin:0 0 8px">Team members (up to 4 besides you)</p>'+Array.from({length:form.members},(_,i)=>`<div class="x-member"><div class="x-field"><label>Full name</label><input type="text"></div><div class="x-field"><label>Email</label><input type="email"></div><div class="x-field"><label>Country</label><select>${COUNTRIES}</select></div><button class="x-btn x-btn-sec" type="button" data-rm aria-label="Remove member ${i+1}">Remove</button></div>`).join('')+`<button class="x-btn x-btn-sec" type="button" data-add ${form.members>=4?'disabled':''}>+ Add member</button> <span class="x-small x-muted">${form.members} of 4 · <span class="tbc">button labels TBC</span></span><div style="height:24px"></div>`}
    body+=radios('org','Entering on behalf of a company or organisation?',['Yes','No'],form.org,'If Yes, show next field');
    if(form.org==='Yes')body+='<label class="x-check"><input type="checkbox"> I am authorised to accept the Official Rules on behalf of this organisation</label>';
  }else if(st.custom==='entry'){
    body='<p class="x-note x-small" style="margin:0 0 20px">One form submission per challenge. To enter another challenge, the entrant starts a new entry from their dashboard; Steps 1 to 3 are prefilled. <span class="x-tag">entrant-facing wording TBC</span></p>';
    body+=`<div class="x-field"><label for="xch">Challenge</label><select id="xch" data-k="Challenge"><option value="">Select</option>${CH.map((c,i)=>`<option value="${i+1}" ${form.challenge==i+1?'selected':''}>${i+1}. ${c}</option>`).join('')}</select><p class="x-hint">Hide challenges this account has already entered${form.challenge?' · preselected from “Enter this challenge”':''}</p></div>`;
    body+=field({l:'Entry title',type:'text',req:1,max:100,h:'Maximum 100 characters'},1);
    body+=field({l:'Summary of your idea',type:'textarea',req:1,words:150,h:'Maximum 150 words; may be used in finalist announcements'},2);
    body+=radios('fmt','Entry format',['Concept paper (max 10 pages)','Pitch deck (max 20 slides)'],form.data.fmt||'');
    body+='<div class="x-field"><p style="font-weight:600;margin:0 0 6px">Upload your entry</p><div class="x-warn" role="note">Do not upload confidential information or trade secrets. Submissions are not treated as confidential. See section 9 of the <a href="rules.html#r9">Official Rules</a>.</div><div class="x-drop"><p style="font-weight:700">PDF only, maximum 20 MB</p><p class="x-small x-muted">Check page count against format; reject if over · malware scan · <span class="tbc">upload UI copy and error messages TBC</span></p><button type="button" class="x-btn x-btn-sec" style="margin-top:12px">Choose file <span class="x-tag">TBC</span></button></div></div>';
    body+=field({l:'Language of entry',type:'select',req:1,o:['English','French']},3);
    body+=field({l:'Stage of development',type:'select',req:1,o:['Idea or concept','Research completed','Prototype or pilot','Operating elsewhere']},4);
    body+=field({l:'Has this idea been implemented or piloted anywhere? If so, where?',type:'textarea',words:100,h:'Maximum 100 words'},5);
    body+=field({l:'Supporting link (video, website, demo)',type:'url'},6);
  }else if(st.custom==='decl'){
    const req=DECL.filter(d=>d[1]).length,done=DECL.filter((d,i)=>d[1]&&form.decl[i]).length;
    body=`<p style="margin:0 0 16px"><a href="rules.html" style="font-weight:700">Official Rules</a></p><p class="x-small x-muted" style="margin:0 0 10px">${done} of ${req} required confirmed</p>`+DECL.map((d,i)=>`<label class="x-check"><input type="checkbox" data-decl="${i}" ${form.decl[i]?'checked':''}><span>${d[0]}</span></label>`).join('');
  }else{
    const ok=DECL.every((d,i)=>!d[1]||form.decl[i]);
    body=`<div class="x-review">${STEPS.slice(0,5).map((s,i)=>`<h3>${s.t}<button type="button" data-goto="${i}">Edit</button></h3><dl>${s.f?s.f.slice(0,4).map(f=>`<dt>${f.l}</dt><dd>${form.data[f.l]||'—'}</dd>`).join(''):'<dt>Answers</dt><dd class="x-muted">Read-only summary</dd>'}</dl>`).join('')}</div>
    <p class="x-small x-muted" style="margin:20px 0 12px">Entries cannot be edited after submission. Entrants can withdraw an entry before <span class="tbc">15 April 2027</span> from their dashboard; withdrawn entries are removed from judging. <span class="x-tag">entrant-facing wording TBC</span></p>
    <button class="x-btn x-btn-cta" type="button" data-submit ${ok?'':'disabled'} style="width:100%">Submit my entry</button>${ok?'':'<p class="x-hint">Submit stays disabled until all required declarations are ticked.</p>'}`;
  }
  el.innerHTML=`<span class="x-autosave">Draft autosaved <span class="x-tag">copy TBC</span></span><p class="x-stepnow">Step ${form.step+1} of 6</p><h2 class="x-h" style="font-size:28px;margin:0 0 20px">${st.t}</h2>
  <ol class="x-stepper">${STEPS.map((s,i)=>`<li class="${i<form.step?'done':i===form.step?'cur':''}"><button type="button" data-goto="${i}" ${i===form.step?'aria-current="step"':''}><span class="x-l">${i+1} ${s.t}</span><span class="x-m">${i+1}</span></button></li>`).join('')}</ol>
  ${body}${form.step<5?`<div class="x-form-nav"><button class="x-btn x-btn-sec" type="button" data-prev ${form.step===0?'disabled':''}>Back <span class="x-tag">TBC</span></button><button class="x-btn x-btn-brand" type="button" data-next>Continue <span class="x-tag">TBC</span></button></div>`:''}`;
  $$('[data-k]',el).forEach(i=>{count(i);i.addEventListener('input',()=>{form.data[i.dataset.k]=i.value;if(i.dataset.k==='Challenge')form.challenge=i.value;count(i)})});
  $$('input[name=team]',el).forEach(r=>r.onchange=()=>{form.team=r.value;renderForm(el)});
  $$('input[name=org]',el).forEach(r=>r.onchange=()=>{form.org=r.value;renderForm(el)});
  $$('input[name=fmt]',el).forEach(r=>r.onchange=()=>{form.data.fmt=r.value});
  const add=$('[data-add]',el);if(add)add.onclick=()=>{form.members=Math.min(4,form.members+1);renderForm(el)};
  $$('[data-rm]',el).forEach(b=>b.onclick=()=>{form.members=Math.max(1,form.members-1);renderForm(el)});
  $$('[data-decl]',el).forEach(c=>c.onchange=()=>{form.decl[+c.dataset.decl]=c.checked;renderForm(el)});
  $$('[data-goto]',el).forEach(b=>b.onclick=()=>{form.step=+b.dataset.goto;renderForm(el);el.scrollIntoView({block:'start'})});
  const n=$('[data-next]',el);if(n)n.onclick=()=>{form.step++;renderForm(el);el.scrollIntoView({block:'start'})};
  const p=$('[data-prev]',el);if(p)p.onclick=()=>{form.step--;renderForm(el)};
  const sb=$('[data-submit]',el);if(sb)sb.onclick=()=>{el.innerHTML=`<p class="x-stepnow">Submitted</p><h2 class="x-h" style="font-size:28px;margin:0 0 12px"><span class="tbc">Success screen copy TBC</span></h2><p class="x-muted" style="margin:0 0 24px">Confirmation email (verbatim, Attachment D):</p>
    <div class="x-email"><p><strong>Subject:</strong> Your entry to the Africa Sport Infrastructure Innovation Prize is confirmed</p><hr style="border:none;border-top:1px solid #ddd;margin:14px 0"><p>Dear [First name],</p><p>Thank you for entering the Africa Sport Infrastructure Innovation Prize.</p><ul><li>Entry reference: [ID]</li><li>Challenge: [Challenge name]</li><li>Entry title: [Title]</li><li>Submitted: [date and time, GMT]</li><li>Official Rules accepted: version [number], [date and time, GMT]</li></ul><p>A copy of the Official Rules you accepted is attached. The 10 finalists will be announced on <span class="tbc">2 June 2027</span>. All entrants will be notified of the outcome by email.</p><p>The Africa Sport Infrastructure Innovation Prize team</p></div>`};
}
const fm=$('[data-x-form]');if(fm)renderForm(fm);

apply();
})();
