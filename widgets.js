/* ============ SIMULATIONS ============
 Use inside a lesson as <div data-w="name"></div>. Add new ones into WIDGETS (or WIDGETS.name=function(el){...} in a chapter file). */
/* ===== interactive widgets ===== */
const T=(e,m)=>lang==='my'?m:e;
const sl=(l,id,a,b,st,v)=>`<label>${l}<input type="range" id="${id}" min="${a}" max="${b}" step="${st}" value="${v}"><output id="o${id}"></output></label>`;
const val=(el,id)=>+el.querySelector('#'+id).value;
const out=(el,id,x)=>{el.querySelector('#'+id).textContent=x};
function wire(el,fn){el.className='wid';el.querySelectorAll('input,select').forEach(i=>i.oninput=fn);fn();}

const WIDGETS={
ohm(el){
 el.className='wid';
 el.innerHTML=`<svg viewBox="0 0 260 120" width="320" role="img" aria-label="Circuit">
 <path id="wp" class="w flow" d="M30,52 V30 H100 L108,16 L120,44 L132,16 L144,44 L152,30 H230 V90 H30 V68"/>
 <line x1="16" y1="52" x2="44" y2="52" stroke="var(--ink)" stroke-width="3"/><line x1="23" y1="68" x2="37" y2="68" stroke="var(--ink)" stroke-width="6"/>
 <text x="50" y="64" font-size="14" id="tv"></text><text x="112" y="10" font-size="14" id="tr"></text><text x="95" y="112" font-size="14" id="ti"></text></svg>
 <label>${t('v')}<input type="range" id="sv" min="1" max="24" step="1" value="9"><output id="ov"></output></label>
 <label>${t('r')}<input type="range" id="sr" min="10" max="1000" step="10" value="300"><output id="or"></output></label>
 <div class="res"><span id="ri"></span><span id="rp"></span></div>`;
 const g=s=>el.querySelector(s);
 function up(){const V=+g('#sv').value,R=+g('#sr').value,I=V/R,P=V*I;
  g('#ov').textContent=V+' V';g('#or').textContent=R+' Ω';
  g('#tv').textContent=V+'V';g('#tr').textContent=R+'Ω';
  g('#ti').textContent='I = '+(I*1000).toFixed(1)+' mA';
  g('#ri').textContent='I = '+(I*1000).toFixed(1)+' mA';
  g('#rp').textContent='P = '+(P*1000).toFixed(0)+' mW';
  const p=g('#wp');p.style.setProperty('--sp',Math.max(.2,Math.min(4,.4/I/10+.2))+'s');
  p.style.strokeWidth=2+Math.min(5,I*6);}
 el.querySelectorAll('input').forEach(i=>i.oninput=up);up();}

 ,
kcl(el){
 el.innerHTML=sl('V','cv',1,24,1,12)+sl('R1','c1',10,1000,10,200)+sl('R2','c2',10,1000,10,400)+`<div class="sb"><i id="d1" style="background:var(--acc)"></i><i id="d2" style="background:var(--acc2);color:#000"></i></div><div class="res" id="cr"></div>`;
 wire(el,()=>{const V=val(el,'cv'),a=val(el,'c1'),b=val(el,'c2'),i1=V/a*1000,i2=V/b*1000,it=i1+i2;
  out(el,'ocv',V+' V');out(el,'oc1',a+' Ω');out(el,'oc2',b+' Ω');
  const d1=el.querySelector('#d1'),d2=el.querySelector('#d2');
  d1.style.width=i1/it*100+'%';d2.style.width=i2/it*100+'%';d1.textContent='I1 '+i1.toFixed(1);d2.textContent='I2 '+i2.toFixed(1);
  out(el,'cr','I1 + I2 = '+i1.toFixed(1)+' + '+i2.toFixed(1)+' = '+it.toFixed(1)+' mA');});
},
kvl(el){
 el.innerHTML=sl('V','kv',1,24,1,12)+sl('R1','k1',10,1000,10,200)+sl('R2','k2',10,1000,10,100)+`<div class="sb"><i id="b1" style="background:var(--acc)"></i><i id="b2" style="background:var(--acc2);color:#000"></i></div><div class="res" id="kr"></div>`;
 wire(el,()=>{const V=val(el,'kv'),a=val(el,'k1'),b=val(el,'k2'),I=V/(a+b),v1=I*a,v2=I*b;
  out(el,'okv',V+' V');out(el,'ok1',a+' Ω');out(el,'ok2',b+' Ω');
  const b1=el.querySelector('#b1'),b2=el.querySelector('#b2');
  b1.style.width=v1/V*100+'%';b2.style.width=v2/V*100+'%';b1.textContent='V1 '+v1.toFixed(2);b2.textContent='V2 '+v2.toFixed(2);
  out(el,'kr','I = '+(I*1000).toFixed(1)+' mA | V1 + V2 = '+v1.toFixed(2)+' + '+v2.toFixed(2)+' = '+(v1+v2).toFixed(2)+' V');});
},
ac(el){
 el.innerHTML=`<svg viewBox="0 0 300 140" width="340"><line x1="0" y1="70" x2="300" y2="70" stroke="var(--line)"/><path id="sw" class="w"/><line id="lp" x1="0" x2="300" stroke="var(--mute)" stroke-dasharray="3 3"/><line id="lr" x1="0" x2="300" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="6 4"/><text x="4" id="tp" font-size="11"></text><text x="4" id="tq" font-size="11"></text></svg>`+sl('Peak Vp','av',5,340,1,325)+sl('f','af',10,100,1,50)+`<button id="pm">230 V RMS / 50 Hz</button><div class="res" id="ar"></div>`;
 const f=()=>{const Vp=val(el,'av'),fr=val(el,'af'),A=60*Vp/340;let d='';
  for(let i=0;i<=300;i++){d+=(i?'L':'M')+i+','+(70-A*Math.sin(2*Math.PI*fr*(i/300)*0.1)).toFixed(1);}
  el.querySelector('#sw').setAttribute('d',d);
  const lp=el.querySelector('#lp'),lr=el.querySelector('#lr');
  lp.setAttribute('y1',70-A);lp.setAttribute('y2',70-A);lr.setAttribute('y1',70-A/Math.SQRT2);lr.setAttribute('y2',70-A/Math.SQRT2);
  el.querySelector('#tp').setAttribute('y',70-A-3);el.querySelector('#tq').setAttribute('y',70-A/Math.SQRT2+13);
  out(el,'tp','Vp');out(el,'tq','Vrms');
  out(el,'oav',Vp+' V');out(el,'oaf',fr+' Hz');
  out(el,'ar','Vrms = '+(Vp/Math.SQRT2).toFixed(1)+' V | Vpp = '+2*Vp+' V | T = '+(1000/fr).toFixed(1)+' ms');};
 wire(el,f);
 el.querySelector('#pm').onclick=()=>{el.querySelector('#av').value=325;el.querySelector('#af').value=50;f()};
},
rcc(el){
 const C=[['black','#000',0],['brown','#6b3e1f',1],['red','#d62828',2],['orange','#f77f00',3],['yellow','#fcd116',4],['green','#2a9d3f',5],['blue','#2159d6',6],['violet','#7b2fbf',7],['grey','#8d8d8d',8],['white','#f5f5f5',9]];
 const M=C.slice(0,7).map(c=>[c[0],c[1],Math.pow(10,c[2])]).concat([['gold','#c9a227',.1],['silver','#b8b8b8',.01]]);
 const TL=[['brown','#6b3e1f',1],['red','#d62828',2],['gold','#c9a227',5],['silver','#b8b8b8',10]];
 const op=(a,i)=>a.map((c,k)=>'<option value="'+k+'"'+(k===i?' selected':'')+'>'+c[0]+'</option>').join('');
 el.innerHTML=`<svg viewBox="0 0 300 120" width="340"><line x1="10" y1="60" x2="290" y2="60" stroke="var(--mute)" stroke-width="4"/><rect x="50" y="25" width="200" height="70" rx="22" fill="#d9c9a3"/><rect id="s0" x="80" y="25" width="16" height="70"/><rect id="s1" x="112" y="25" width="16" height="70"/><rect id="s2" x="144" y="25" width="16" height="70"/><rect id="s3" x="212" y="25" width="16" height="70"/></svg>
 <label>${T('Band 1','ကွင်း ၁')}<select id="r0">${op(C,2)}</select></label>
 <label>${T('Band 2','ကွင်း ၂')}<select id="r1">${op(C,2)}</select></label>
 <label>${T('Multiplier','ဆ (Multiplier)')}<select id="r2">${op(M,1)}</select></label>
 <label>${T('Tolerance','Tolerance')}<select id="r3">${op(TL,2)}</select></label><div class="res" id="rr"></div>`;
 const fmt=v=>v>=1e6?+(v/1e6).toFixed(2)+' MΩ':v>=1e3?+(v/1e3).toFixed(2)+' kΩ':+v.toFixed(2)+' Ω';
 wire(el,()=>{const g=i=>+el.querySelector('#r'+i).value;
  const a=C[g(0)],b=C[g(1)],m=M[g(2)],t=TL[g(3)];
  [a,b,m,t].forEach((c,i)=>el.querySelector('#s'+i).setAttribute('fill',c[1]));
  out(el,'rr',fmt((a[2]*10+b[2])*m[2])+'  ±'+t[2]+'%');});
},

sup(el){
 el.innerHTML=sl('V1','pa',0,24,1,12)+sl('V2','pb',0,24,1,6)+sl('R3','pc',50,1000,10,300)+`<p style="margin:.3rem 0;font-size:.85rem">V1 → R1 (100 Ω) ┐ &nbsp; V2 → R2 (200 Ω) ┤ node → R3 → GND</p><div class="res" id="s1"></div><div class="res" id="s2"></div><div class="res" id="s3"></div>`;
 wire(el,()=>{const a=val(el,'pa'),b=val(el,'pb'),c=val(el,'pc'),R1=100,R2=200,par=(x,y)=>x*y/(x+y);
  const va=a*par(R2,c)/(R1+par(R2,c)),vb=b*par(R1,c)/(R2+par(R1,c)),vt=(a/R1+b/R2)/(1/R1+1/R2+1/c);
  out(el,'opa',a+' V');out(el,'opb',b+' V');out(el,'opc',c+' Ω');
  out(el,'s1',T('V1 alone (V2 shorted): ','V1 တစ်ခုတည်း (V2 short): ')+va.toFixed(2)+' V');
  out(el,'s2',T('V2 alone (V1 shorted): ','V2 တစ်ခုတည်း (V1 short): ')+vb.toFixed(2)+' V');
  out(el,'s3',T('Sum = ','ပေါင်း = ')+(va+vb).toFixed(2)+' V | '+T('Direct = ','တိုက်ရိုက် = ')+vt.toFixed(2)+' V');});
},
thev(el){
 el.innerHTML=sl('Vs','ta',1,24,1,12)+sl('R1','tb',10,1000,10,100)+sl('R2','tc',10,1000,10,200)+sl('RL','td',10,1000,10,100)+`<div class="res" id="t1"></div><div class="res" id="t2"></div><div class="msg" id="t3" style="color:var(--acc)"></div>`;
 wire(el,()=>{const Vs=val(el,'ta'),a=val(el,'tb'),b=val(el,'tc'),RL=val(el,'td');
  const Vth=Vs*b/(a+b),Rth=a*b/(a+b),I=Vth/(Rth+RL),VL=I*RL;
  out(el,'ota',Vs+' V');out(el,'otb',a+' Ω');out(el,'otc',b+' Ω');out(el,'otd',RL+' Ω');
  out(el,'t1','Vth = '+Vth.toFixed(2)+' V | Rth = '+Rth.toFixed(1)+' Ω | In = '+(Vth/Rth*1000).toFixed(1)+' mA');
  out(el,'t2','IL = '+(I*1000).toFixed(1)+' mA | VL = '+VL.toFixed(2)+' V | PL = '+(VL*I*1000).toFixed(1)+' mW');
  out(el,'t3',Math.abs(RL-Rth)/Rth<0.06?T('RL ≈ Rth: maximum power transfer ✓','RL ≈ Rth: ပါဝါ အများဆုံးရတဲ့ အချက် ✓'):'');});
},
mm(el){
 const R=[
 ['9.00 V',1,'Correct. A voltmeter goes in parallel with the part you measure.','မှန်တယ်။ Voltmeter ကို တိုင်းမယ့်ပစ္စည်းနဲ့ parallel ဆက်ရတယ်။'],
 ['9.00 V',0,'Wrong. A voltmeter in series has huge resistance, so the circuit current drops to almost zero.','မှားတယ်။ Series ဆက်တဲ့ voltmeter က ခုခံမှုအရမ်းကြီးလို့ circuit လျှပ်စီးကြောင်း သုညနီးပါး ဖြစ်သွားမယ်။'],
 ['0.00 V',0,'Power is off, so there is nothing to measure.','ပါဝါပိတ်ထားလို့ တိုင်းစရာ မရှိဘူး။'],
 ['Err',0,'Never measure resistance with power on. The reading is wrong and the meter can be damaged.','ပါဝါဖွင့်ထားတုန်း Ω မတိုင်းရ။ ဖတ်ချက်မှားပြီး မီတာပျက်နိုင်တယ်။'],
 ['Err',0,'Never measure resistance with power on. The reading is wrong and the meter can be damaged.','ပါဝါဖွင့်ထားတုန်း Ω မတိုင်းရ။ ဖတ်ချက်မှားပြီး မီတာပျက်နိုင်တယ်။'],
 ['330 Ω',1,'Correct. Power off, meter across the resistor.','မှန်တယ်။ ပါဝါပိတ်၊ မီတာကို resistor နဲ့ ဖြတ်ဆက်။'],
 ['FUSE',0,'Short circuit! An ammeter has almost zero resistance, so in parallel it blows the fuse.','Short ဖြစ်ပြီ! Ammeter ရဲ့ ခုခံမှုက သုညနီးပါးမို့ parallel ဆက်ရင် fuse ပြတ်မယ်။'],
 ['27.3 mA',1,'Correct. Break the circuit and put the ammeter in series. I = 9 / 330.','မှန်တယ်။ Circuit ကိုဖြတ်ပြီး ammeter ကို series ကြားထည့်။ I = 9 / 330။'],
 ['0.0 mA',0,'No power, so no current.','ပါဝါမရှိလို့ လျှပ်စီးကြောင်း မရှိဘူး။']];
 const op=a=>a.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('');
 el.innerHTML=`<label>${T('Function','Function')}<select id="mf">${op(['DC V','Ω','A (mA)'])}</select></label><label>${T('Connection','ဆက်ပုံ')}<select id="mc">${op([T('Parallel, power ON','Parallel၊ ပါဝါဖွင့်'),T('Series, power ON','Series၊ ပါဝါဖွင့်'),T('Across resistor, power OFF','Resistor ကိုဖြတ်၊ ပါဝါပိတ်')])}</select></label><div class="lcd" id="lc"></div><div class="msg" id="mg"></div>`;
 wire(el,()=>{const r=R[val(el,'mf')*3+val(el,'mc')],mg=el.querySelector('#mg');
  out(el,'lc',r[0]);mg.textContent=(r[1]?'✓ ':'✗ ')+T(r[2],r[3]);mg.style.color=r[1]?'var(--acc)':'#d62828';});
},
osc(el){
 el.innerHTML=`<svg viewBox="0 0 300 240" width="340"><rect width="300" height="240" rx="8" fill="#07140d"/><g id="gr" stroke="#1d4a33" stroke-width="1"></g><path id="tr" fill="none" stroke="#5dff9f" stroke-width="2"/></svg>`+sl('Vp','ov',0.5,5,0.5,2)+sl('f','of',50,2000,50,500)+`<label>V/div<select id="vd"><option>0.5</option><option>1</option><option selected>2</option></select></label><label>Time/div (ms)<select id="td"><option>0.1</option><option>0.5</option><option selected>1</option><option>2</option></select></label><div class="res" id="o1"></div><div class="res" id="o2"></div>`;
 wire(el,()=>{const Vp=val(el,'ov'),f=val(el,'of'),vd=parseFloat(el.querySelector('#vd').value),td=parseFloat(el.querySelector('#td').value);
  out(el,'oov',Vp+' V');out(el,'oof',f+' Hz');
  let g='';for(let i=0;i<=10;i++)g+='<line x1="'+i*30+'" y1="0" x2="'+i*30+'" y2="240"/>';for(let j=0;j<=8;j++)g+='<line x1="0" y1="'+j*30+'" x2="300" y2="'+j*30+'"/>';
  el.querySelector('#gr').innerHTML=g;
  let d='';for(let x=0;x<=300;x+=2){const tt=(x/30)*td/1000,y=Math.max(0,Math.min(240,120-Vp*Math.sin(2*Math.PI*f*tt)/vd*30));d+=(x?'L':'M')+x+','+y.toFixed(1);}
  el.querySelector('#tr').setAttribute('d',d);
  const T0=1000/f;
  out(el,'o1','Vpp = '+(2*Vp/vd).toFixed(1)+' div × '+vd+' V = '+2*Vp+' V');
  out(el,'o2','T = '+(T0/td).toFixed(1)+' div × '+td+' ms = '+T0.toFixed(2)+' ms → f = '+f+' Hz');});
},
div(el){
 el.innerHTML=sl('Vin','dv',1,24,1,12)+sl('R1 (kΩ)','d1',1,50,1,10)+sl('R2 (kΩ)','d2',1,50,1,5)+`<label>${T('Load','Load')}<select id="dl"><option value="0">${T('none (open)','မရှိ (open)')}</option><option value="100">100 kΩ</option><option value="10">10 kΩ</option><option value="1">1 kΩ</option></select></label><div class="sb"><i id="dq" style="background:var(--acc)"></i></div><div class="res" id="d3"></div><div class="msg" id="d4" style="color:#d62828"></div>`;
 wire(el,()=>{const V=val(el,'dv'),a=val(el,'d1'),b=val(el,'d2'),L=+el.querySelector('#dl').value;
  const open=V*b/(a+b),be=L?b*L/(b+L):b,loaded=V*be/(a+be);
  out(el,'odv',V+' V');out(el,'od1',a+' kΩ');out(el,'od2',b+' kΩ');
  const q=el.querySelector('#dq');q.style.width=loaded/V*100+'%';q.textContent=loaded.toFixed(2)+' V';
  out(el,'d3',T('Vout without load: ','Load မရှိ Vout: ')+open.toFixed(2)+' V | '+T('with load: ','Load ပါရင်: ')+loaded.toFixed(2)+' V');
  out(el,'d4',(open-loaded)/open>0.05?T('The load pulls Vout down. Use a larger load resistance or a smaller R2.','Load က Vout ကို ဆွဲချနေတယ်။ Load ခုခံမှု ပိုကြီးအောင် ဒါမှမဟုတ် R2 ပိုငယ်အောင် လုပ်ပါ။'):'');});
}

};
