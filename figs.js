/* ============ SVG FIGURES ============
 Use inside a lesson as <div data-fig="name"></div>. Add new ones with FIGS.name=function(){...} (also allowed in chapter files). */
/* ===== SVG figures: use <div data-fig="name"></div> inside a lesson ===== */
const X=(x,y,txt,c,sz,a)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" style="fill:'+c+';font-size:'+sz+'px;font-weight:600">'+txt+'</text>';
const FIGS={
parts(){const I='var(--ink)';
 return '<figure class="fig"><svg viewBox="0 0 340 155" width="360" role="img">'+
 '<rect x="35" y="30" width="40" height="60" rx="5" fill="#2a9d3f"/><rect x="48" y="22" width="14" height="8" fill="#aaa"/>'+X(55,50,'+','#fff',16)+X(55,78,'1.5 V','#fff',11)+
 '<path d="M25,115 H44 M44,105 V125 M56,115 H85" stroke="'+I+'" stroke-width="2.5" fill="none"/><line x1="56" y1="110" x2="56" y2="120" stroke="'+I+'" stroke-width="6"/>'+X(55,150,T('Battery','ဘက်ထရီ'),I,11)+
 '<line x1="120" y1="62" x2="220" y2="62" stroke="#9aa" stroke-width="3"/><rect x="140" y="48" width="60" height="28" rx="11" fill="#d9c9a3"/><rect x="150" y="48" width="5" height="28" fill="#d62828"/><rect x="160" y="48" width="5" height="28" fill="#d62828"/><rect x="170" y="48" width="5" height="28" fill="#6b3e1f"/><rect x="186" y="48" width="5" height="28" fill="#c9a227"/>'+
 '<path d="M120,118 H135 L140,108 L150,128 L160,108 L170,128 L180,108 L190,128 L195,118 H220" stroke="'+I+'" stroke-width="2.5" fill="none"/>'+X(170,150,'Resistor','var(--ink)',11)+
 '<path d="M265,75 V52 A20,20 0 0 1 305,52 V75 Z" fill="#e63946" opacity=".9"/><rect x="261" y="75" width="48" height="5" fill="#c1272d"/><line x1="275" y1="80" x2="275" y2="98" stroke="#999" stroke-width="3"/><line x1="295" y1="80" x2="295" y2="90" stroke="#999" stroke-width="3"/>'+
 '<path d="M268,108 V132 L290,120 Z M290,108 V132 M255,120 H268 M290,120 H315" stroke="'+I+'" stroke-width="2.5" fill="none"/>'+X(285,150,T('LED (long leg = +)','LED (ခြေရှည် = +)'),I,11)+
 '</svg><figcaption>'+T('Real part (top) and its schematic symbol (bottom)','တကယ့်ပစ္စည်း (အပေါ်) နဲ့ circuit ပုံသင်္ကေတ (အောက်)')+'</figcaption></figure>';},
res(){const I='var(--ink)',B=(x,y,c)=>'<rect x="'+x+'" y="'+y+'" width="9" height="36" fill="'+c+'"/>';
 return '<figure class="fig"><svg viewBox="0 0 340 215" width="360" role="img">'+
 '<line x1="40" y1="30" x2="300" y2="30" stroke="#9aa" stroke-width="3"/><rect x="95" y="12" width="150" height="36" rx="16" fill="#d9c9a3"/>'+B(125,12,'#d62828')+B(150,12,'#d62828')+B(175,12,'#6b3e1f')+B(215,12,'#c9a227')+
 X(170,68,T('Through-hole, 4 bands: 220 Ω ±5%','Through-hole၊ ကွင်း ၄ ခု: 220 Ω ±5%'),I,11)+
 '<line x1="40" y1="100" x2="300" y2="100" stroke="#9aa" stroke-width="3"/><rect x="95" y="82" width="150" height="36" rx="16" fill="#6fa8dc"/>'+B(120,82,'#6b3e1f')+B(138,82,'#000')+B(156,82,'#000')+B(176,82,'#d62828')+B(218,82,'#6b3e1f')+
 X(170,138,T('Metal film, 5 bands: 10 kΩ ±1%','Metal film၊ ကွင်း ၅ ခု: 10 kΩ ±1%'),I,11)+
 '<rect x="130" y="152" width="80" height="34" fill="#222"/><rect x="130" y="152" width="12" height="34" fill="#bbb"/><rect x="198" y="152" width="12" height="34" fill="#bbb"/>'+X(170,175,'103','#fff',16)+
 X(170,206,T('SMD chip: 103 = 10 × 10³ = 10 kΩ','SMD chip: 103 = 10 × 10³ = 10 kΩ'),I,11)+
 '</svg><figcaption>'+T('Common resistor types','Resistor အမျိုးအစား အများသုံးများ')+'</figcaption></figure>';},
dmm(){const I='var(--ink)',K='#111',J=(x,l,c)=>'<circle cx="'+x+'" cy="285" r="11" fill="#222" stroke="'+c+'" stroke-width="3"/>'+X(x,312,l,K,10);
 return '<figure class="fig"><svg viewBox="0 0 260 335" width="260" role="img">'+
 '<rect x="40" y="5" width="180" height="325" rx="18" fill="#f2b705" stroke="#333" stroke-width="2"/><rect x="60" y="22" width="140" height="62" rx="6" fill="#a9bfa3" stroke="#555"/>'+X(176,68,'9.00',K,30,'end')+X(190,40,'V',K,11)+
 '<circle cx="130" cy="170" r="52" fill="#222"/><line x1="130" y1="170" x2="130" y2="128" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="130" cy="170" r="6" fill="#fff"/>'+
 X(130,116,'V⎓',K,12)+X(190,138,'V~',K,12)+X(200,176,'Ω',K,13)+X(180,222,'A',K,12)+X(80,222,'OFF',K,11)+X(60,138,'mV',K,11)+
 J(70,'10A','#d62828')+J(110,'mA','#d62828')+J(150,'COM','#000')+J(190,'VΩ','#d62828')+
 '</svg><figcaption>'+T('Digital multimeter: display, function dial, input jacks (black lead always in COM)','Digital multimeter: မျက်နှာပြင်၊ function dial၊ input အပေါက်များ (အနက်ကြိုး COM မှာ အမြဲထိုး)')+'</figcaption></figure>';}
};
