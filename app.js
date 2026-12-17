/* ============ APP (navigation, progress, language, theme) ============ */
function notes(id){const n=NOTES[id];if(!n)return '';const x=n[lang]||n.en;
 return '<div class="note"><h3>'+t('nk')+'</h3><ul>'+x.k.map(i=>'<li>'+i+'</li>').join('')+'</ul><h3>'+t('nu')+'</h3><ul>'+x.u.map(i=>'<li>'+i+'</li>').join('')+'</ul></div>';}
function practice(id){const P=PRACTICE[id];if(!P)return '';const lv=[t('e'),t('m'),t('h')],my=lang==='my';
 return '<div class="prac"><h3>'+t('pr')+'</h3>'+P.map(x=>'<details class="pq"><summary><span class="lv l'+x[0]+'">'+lv[x[0]]+'</span><span>'+(my?x[2]:x[1])+'</span></summary><div class="ans"><b>'+t('an')+'</b><br>'+(my?x[4]:x[3])+'</div></details>').join('')+'</div>';}

/* detailed explanation: closed until tapped; stays open while the same lesson is re-rendered */
let openMore='';
function moreBox(id){const d=DETAILS[id];if(!d)return '';
 return '<details class="more"'+(openMore===id?' open':'')+'><summary>'+t('more')+'</summary><div>'+(d[lang]||d.en)+'</div></details>';}

/* ===== state ===== */
const $=s=>document.querySelector(s);
const ld=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let lang=ld('lang',/^my/.test(navigator.language)?'my':'en');
let theme=ld('theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
let fs=ld('fs',17);
let done=ld('done',{});
const flat=CH.flatMap(c=>c.lessons.map(l=>({c,l})));
let cur=ld('cur',flat[0].l.id);
if(!flat.some(x=>x.l.id===cur))cur=flat[0].l.id;
const t=k=>UI[lang][k];
const L=o=>o[lang]||o.en;

function applyPrefs(){
 document.documentElement.dataset.theme=theme;
 document.documentElement.style.fontSize=fs+'px';
 document.documentElement.lang=lang;document.body.className=lang;
 $('#ttl').textContent=t('ttl');$('#tl').textContent=t('tl');
 $('#th').textContent=theme==='dark'?t('light'):t('dark');
 $('#lg').textContent=t('lg');
}
function pct(ls){return ls.length?Math.round(ls.filter(l=>done[l.id]).length/ls.length*100):0}

function renderNav(){
 $('#nav').innerHTML=CH.map(c=>{
  const open=c.lessons.some(l=>l.id===cur)||c===CH[0];
  return `<details ${open?'open':''}><summary><span>${L(c.t)}</span><small>${c.lessons.length?pct(c.lessons)+'%':''}</small></summary>
  ${c.lessons.length?`<div class="bar" style="margin:.3rem 0 .4rem"><i style="width:${pct(c.lessons)}%"></i></div>`+
   c.lessons.map(l=>`<label class="cb ${l.id===cur?'cur':''}"><input type="checkbox" data-id="${l.id}" ${done[l.id]?'checked':''}><span data-go="${l.id}">${L(l.t)}</span></label>`).join('')
  :`<div class="soon">${t('soon')}</div>`}</details>`}).join('');
 const all=flat.map(x=>x.l);const p=pct(all);
 $('#tb').style.width=p+'%';$('#tp').textContent=p+'%';
}
function renderMain(){
 const i=flat.findIndex(x=>x.l.id===cur),{l}=flat[i];
 $('#main').innerHTML=`<button id="bk" class="bk">☰ ${t('les')}</button><h2>${L(l.t)}</h2>${L(l.b)}${moreBox(l.id)}${notes(l.id)}${practice(l.id)}
 <div class="pn"><button id="pv" ${i?'':'disabled'}>← ${t('prev')}</button>
 <button id="mk" class="${done[l.id]?'done':''}">${done[l.id]?t('marked'):t('mark')}</button>
 <button id="nx" ${i<flat.length-1?'':'disabled'}>${t('next')} →</button></div>`;
 $('#main').querySelectorAll('[data-fig]').forEach(e=>{e.innerHTML=FIGS[e.dataset.fig]()});
 $('#main').querySelectorAll('[data-w]').forEach(e=>WIDGETS[e.dataset.w](e));
 const mb=$('#main').querySelector('.more');if(mb)mb.ontoggle=()=>{openMore=mb.open?l.id:''};
 $('#bk').onclick=()=>jumpTo($('#nav'));
 $('#mk').onclick=()=>toggle(l.id);
 $('#pv').onclick=()=>go(flat[i-1].l.id);$('#nx').onclick=()=>go(flat[i+1].l.id);
}
function toggle(id){done[id]=!done[id];sv('done',done);renderNav();renderMain()}
function jumpTo(el){scrollTo({top:el.getBoundingClientRect().top+scrollY-$('header').offsetHeight-8,behavior:'smooth'})}
function go(id){cur=id;sv('cur',id);renderNav();renderMain();jumpTo($('#main'))}
function all(){applyPrefs();renderNav();renderMain()}

$('#nav').addEventListener('click',e=>{
 const cb=e.target.closest('input[data-id]');if(cb){e.stopPropagation();toggle(cb.dataset.id);return}
 const s=e.target.closest('[data-go]');if(s){e.preventDefault();go(s.dataset.go)}
});
$('#th').onclick=()=>{theme=theme==='dark'?'light':'dark';sv('theme',theme);applyPrefs()};
$('#lg').onclick=()=>{lang=lang==='en'?'my':'en';sv('lang',lang);all()};
$('#fp').onclick=()=>{fs=Math.min(28,fs+2);sv('fs',fs);applyPrefs()};
$('#fm').onclick=()=>{fs=Math.max(13,fs-2);sv('fs',fs);applyPrefs()};
all();
