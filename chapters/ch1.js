/* Chapter 1: Basic electricity */
addLessons('c1',[
{id:'vir',t:{en:'Voltage, current, resistance',my:'ဗို့အား၊ လျှပ်စီးကြောင်း၊ ခုခံမှု'},b:{
en:`<p>Think of a water pipe. <b>Voltage</b> is the water pressure, <b>current</b> is how much water flows per second, and <b>resistance</b> is how narrow the pipe is.</p>
<div data-fig="parts"></div><table><tr><th>Quantity</th><th>Symbol</th><th>Unit</th><th>Water analogy</th></tr>
<tr><td>Voltage</td><td>V</td><td>Volt (V)</td><td>Pressure</td></tr>
<tr><td>Current</td><td>I</td><td>Ampere (A)</td><td>Flow rate</td></tr>
<tr><td>Resistance</td><td>R</td><td>Ohm (Ω)</td><td>Narrow pipe</td></tr>
<tr><td>Power</td><td>P</td><td>Watt (W)</td><td>Work done per second</td></tr></table>
<h3>Power</h3><div class="f">P = V × I</div>
<div class="ex"><b class="t">Example</b>A 12 V motor draws 2 A.<br>P = 12 × 2 = <b>24 W</b></div>
<h3>Unit prefixes</h3><p>1 A = 1000 mA · 1 kΩ = 1000 Ω · 1 MΩ = 1000 kΩ</p>`,
my:`<p>ရေပိုက်နဲ့ ပုံစံထုတ်ကြည့်ပါ။ <b>ဗို့အား (Voltage)</b> က ရေဖိအား၊ <b>လျှပ်စီးကြောင်း (Current)</b> က တစ်စက္ကန့်အတွင်း စီးတဲ့ ရေပမာဏ၊ <b>ခုခံမှု (Resistance)</b> က ပိုက်ကျဉ်းတာနဲ့ တူပါတယ်။</p>
<div data-fig="parts"></div><table><tr><th>ပမာဏ</th><th>သင်္ကေတ</th><th>ယူနစ်</th><th>ရေနဲ့နှိုင်းယှဉ်ရင်</th></tr>
<tr><td>ဗို့အား</td><td>V</td><td>Volt (V)</td><td>ဖိအား</td></tr>
<tr><td>လျှပ်စီးကြောင်း</td><td>I</td><td>Ampere (A)</td><td>စီးနှုန်း</td></tr>
<tr><td>ခုခံမှု</td><td>R</td><td>Ohm (Ω)</td><td>ကျဉ်းတဲ့ပိုက်</td></tr>
<tr><td>ပါဝါ</td><td>P</td><td>Watt (W)</td><td>တစ်စက္ကန့်လုပ်အား</td></tr></table>
<h3>ပါဝါ</h3><div class="f">P = V × I</div>
<div class="ex"><b class="t">ဥပမာ</b>12 V မော်တာက 2 A စားတယ်ဆိုရင်<br>P = 12 × 2 = <b>24 W</b></div>
<h3>ယူနစ် ရှေ့ဆက်များ</h3><p>1 A = 1000 mA · 1 kΩ = 1000 Ω · 1 MΩ = 1000 kΩ</p>`}},

{id:'ohm',t:{en:"Ohm's Law",my:'အုမ်ဥပဒေ (Ohm\'s Law)'},b:{
en:`<p>Current through a resistor is proportional to the voltage across it, and inversely proportional to its resistance.</p>
<div class="f">V = I × R &nbsp;&nbsp; I = V / R &nbsp;&nbsp; R = V / I</div>
<svg viewBox="0 0 160 130" width="200" role="img" aria-label="Ohm triangle"><polygon points="80,8 150,120 10,120" fill="none" stroke="var(--acc)" stroke-width="3"/><line x1="30" y1="75" x2="130" y2="75" stroke="var(--acc)" stroke-width="2"/><line x1="80" y1="75" x2="80" y2="120" stroke="var(--acc)" stroke-width="2"/><text x="72" y="60" font-size="22" font-weight="700">V</text><text x="42" y="107" font-size="22" font-weight="700">I</text><text x="95" y="107" font-size="22" font-weight="700">R</text></svg>
<p>Cover the one you want: the rest shows the formula. Cover V → I × R. Cover I → V over R.</p>
<div class="ex"><b class="t">Example</b>An LED on a 5 V supply needs 20 mA at 2 V. Resistor must drop 5 − 2 = 3 V.<br>R = V / I = 3 / 0.02 = <b>150 Ω</b></div>
<h3>Try it</h3><div data-w="ohm"></div>`,
my:`<p>ခုခံမှုတစ်ခုကို ဖြတ်စီးတဲ့ လျှပ်စီးကြောင်းဟာ ဗို့အားနဲ့ တိုက်ရိုက်အချိုးကျပြီး ခုခံမှုနဲ့ ပြောင်းပြန်အချိုးကျပါတယ်။</p>
<div class="f">V = I × R &nbsp;&nbsp; I = V / R &nbsp;&nbsp; R = V / I</div>
<svg viewBox="0 0 160 130" width="200" role="img" aria-label="Ohm triangle"><polygon points="80,8 150,120 10,120" fill="none" stroke="var(--acc)" stroke-width="3"/><line x1="30" y1="75" x2="130" y2="75" stroke="var(--acc)" stroke-width="2"/><line x1="80" y1="75" x2="80" y2="120" stroke="var(--acc)" stroke-width="2"/><text x="72" y="60" font-size="22" font-weight="700">V</text><text x="42" y="107" font-size="22" font-weight="700">I</text><text x="95" y="107" font-size="22" font-weight="700">R</text></svg>
<p>သိချင်တဲ့ အက္ခရာကို လက်နဲ့အုပ်ပါ။ ကျန်တာက ပုံသေနည်း ဖြစ်ပါတယ်။ V ကိုအုပ်ရင် I × R၊ I ကိုအုပ်ရင် V ကို R နဲ့စား။</p>
<div class="ex"><b class="t">ဥပမာ</b>5 V ရင်းမြစ်မှာ LED က 2 V၊ 20 mA လိုတယ်။ Resistor က 5 − 2 = 3 V ကို ခံရမယ်။<br>R = V / I = 3 / 0.02 = <b>150 Ω</b></div>
<h3>ကိုယ်တိုင်စမ်းကြည့်ပါ</h3><div data-w="ohm"></div>`}},

{id:'sp',t:{en:'Series and parallel',my:'Series နဲ့ Parallel'},b:{
en:`<h3>Series (one path)</h3><p>Same current through every resistor. Voltages add up.</p>
<div class="f">R<sub>total</sub> = R1 + R2 + R3</div>
<svg viewBox="0 0 300 70" width="320"><path class="w" d="M10,35 H50 L58,20 L70,50 L82,20 L94,50 L102,35 H140 L148,20 L160,50 L172,20 L184,50 L192,35 H290"/><text x="56" y="66" font-size="14">R1</text><text x="146" y="66" font-size="14">R2</text></svg>
<h3>Parallel (many paths)</h3><p>Same voltage across each. Currents add up.</p>
<div class="f">1/R<sub>total</sub> = 1/R1 + 1/R2 &nbsp;&nbsp; (two: R1×R2 / (R1+R2))</div>
<svg viewBox="0 0 300 110" width="320"><path class="w" d="M10,55 H70 V20 H110 L116,10 L128,30 L140,10 L152,30 L158,20 H200 V55 H290 M70,55 V90 H110 L116,80 L128,100 L140,80 L152,100 L158,90 H200 V55"/><text x="122" y="8" font-size="14">R1</text><text x="122" y="108" font-size="14">R2</text></svg>
<div class="ex"><b class="t">Example</b>Two 100 Ω resistors in parallel: 100×100 / 200 = <b>50 Ω</b>. Parallel is always smaller than the smallest resistor.</div>
<h3>Voltage divider</h3><div class="f">V<sub>out</sub> = V<sub>in</sub> × R2 / (R1 + R2)</div>
<div class="ex"><b class="t">Example</b>Vin = 12 V, R1 = 10 kΩ, R2 = 5 kΩ.<br>Vout = 12 × 5 / 15 = <b>4 V</b></div>
<p>Add a load and watch Vout drop:</p><div data-w="div"></div>`,
my:`<h3>Series (လမ်းတစ်လမ်းတည်း)</h3><p>Resistor အားလုံးမှာ လျှပ်စီးကြောင်း တူတယ်။ ဗို့အားတွေ ပေါင်းရတယ်။</p>
<div class="f">R<sub>total</sub> = R1 + R2 + R3</div>
<svg viewBox="0 0 300 70" width="320"><path class="w" d="M10,35 H50 L58,20 L70,50 L82,20 L94,50 L102,35 H140 L148,20 L160,50 L172,20 L184,50 L192,35 H290"/><text x="56" y="66" font-size="14">R1</text><text x="146" y="66" font-size="14">R2</text></svg>
<h3>Parallel (လမ်းများစွာ)</h3><p>တစ်ခုချင်းစီမှာ ဗို့အားတူတယ်။ လျှပ်စီးကြောင်းတွေ ပေါင်းရတယ်။</p>
<div class="f">1/R<sub>total</sub> = 1/R1 + 1/R2 &nbsp;&nbsp; (နှစ်လုံး: R1×R2 / (R1+R2))</div>
<svg viewBox="0 0 300 110" width="320"><path class="w" d="M10,55 H70 V20 H110 L116,10 L128,30 L140,10 L152,30 L158,20 H200 V55 H290 M70,55 V90 H110 L116,80 L128,100 L140,80 L152,100 L158,90 H200 V55"/><text x="122" y="8" font-size="14">R1</text><text x="122" y="108" font-size="14">R2</text></svg>
<div class="ex"><b class="t">ဥပမာ</b>100 Ω နှစ်လုံး parallel: 100×100 / 200 = <b>50 Ω</b>။ Parallel ရလဒ်က အသေးဆုံး resistor ထက် အမြဲငယ်တယ်။</div>
<h3>Voltage divider</h3><div class="f">V<sub>out</sub> = V<sub>in</sub> × R2 / (R1 + R2)</div>
<div class="ex"><b class="t">ဥပမာ</b>Vin = 12 V, R1 = 10 kΩ, R2 = 5 kΩ။<br>Vout = 12 × 5 / 15 = <b>4 V</b></div>
<p>Load ထည့်ပြီး Vout ကျသွားတာ ကြည့်ပါ။</p><div data-w="div"></div>`}},

{id:'kirch',t:{en:"Kirchhoff's laws (KCL, KVL)",my:'Kirchhoff ဥပဒေများ (KCL, KVL)'},b:{
en:`<p>Two rules that let you analyze any circuit.</p>
<h3>KCL: current law</h3><p>Current flowing into a junction equals current flowing out (like water at a pipe junction).</p>
<div class="f">ΣI<sub>in</sub> = ΣI<sub>out</sub></div>
<div class="ex"><b class="t">Example</b>I1 = 5 mA and I2 = 3 mA flow in. Then I3 out = 5 + 3 = <b>8 mA</b></div>
<p>Parallel branches: change R1 and R2 and watch the branch currents add up to the total.</p>
<div data-w="kcl"></div>
<h3>KVL: voltage law</h3><p>Going around a closed loop, the source voltage equals the sum of all voltage drops.</p>
<div class="f">V = V1 + V2 + V3</div>
<div class="ex"><b class="t">Example</b>12 V across 200 Ω + 100 Ω in series.<br>I = 12 / 300 = 40 mA<br>V1 = 0.04 × 200 = 8 V, V2 = 0.04 × 100 = 4 V<br>8 + 4 = <b>12 V ✓</b></div>
<div data-w="kvl"></div>`,
my:`<p>Circuit ဘယ်လိုပုံစံမဆို ခွဲခြမ်းစိတ်ဖြာနိုင်တဲ့ စည်းမျဉ်း နှစ်ခုပါ။</p>
<h3>KCL: လျှပ်စီးကြောင်း ဥပဒေ</h3><p>ဆုံမှတ် (junction) တစ်ခုထဲ ဝင်တဲ့ လျှပ်စီးကြောင်းနဲ့ ထွက်တဲ့ လျှပ်စီးကြောင်း ညီတယ်။ (ပိုက်ခွဲမှာ ရေဝင်တာနဲ့ ထွက်တာ ညီသလိုပါ)</p>
<div class="f">ΣI<sub>in</sub> = ΣI<sub>out</sub></div>
<div class="ex"><b class="t">ဥပမာ</b>I1 = 5 mA နဲ့ I2 = 3 mA ဝင်တယ်ဆိုရင် ထွက်တဲ့ I3 = 5 + 3 = <b>8 mA</b></div>
<p>Parallel ဘက်ခွဲတွေမှာ R1၊ R2 ကို ပြောင်းကြည့်ပြီး ဘက်ခွဲ လျှပ်စီးကြောင်းတွေ ပေါင်းလို့ စုစုပေါင်း ရတာကို ကြည့်ပါ။</p>
<div data-w="kcl"></div>
<h3>KVL: ဗို့အား ဥပဒေ</h3><p>ပိတ်ထားတဲ့ loop တစ်ပတ်မှာ ရင်းမြစ်ဗို့အားဟာ ကျသွားတဲ့ ဗို့အားအားလုံးရဲ့ ပေါင်းလဒ်နဲ့ ညီတယ်။</p>
<div class="f">V = V1 + V2 + V3</div>
<div class="ex"><b class="t">ဥပမာ</b>12 V ကို 200 Ω + 100 Ω series ဆက်ထားတယ်။<br>I = 12 / 300 = 40 mA<br>V1 = 0.04 × 200 = 8 V, V2 = 0.04 × 100 = 4 V<br>8 + 4 = <b>12 V ✓</b></div>
<div data-w="kvl"></div>`}},

{id:'ac',t:{en:'DC, AC and RMS',my:'DC, AC နဲ့ RMS'},b:{
en:`<p><b>DC</b> flows one way at a steady level (battery, USB). <b>AC</b> keeps reversing direction in a wave (wall socket).</p>
<div class="f">f = 1 / T &nbsp;&nbsp; V<sub>rms</sub> = V<sub>p</sub> / √2 ≈ 0.707 × V<sub>p</sub> &nbsp;&nbsp; V<sub>pp</sub> = 2 × V<sub>p</sub></div>
<p>f = frequency (Hz), T = time of one cycle, V<sub>p</sub> = peak voltage, V<sub>pp</sub> = peak to peak. <b>RMS</b> is the AC value that heats a resistor like the same DC voltage. Meters and mains ratings use RMS.</p>
<div class="ex"><b class="t">Example</b>Mains is 230 V (RMS). Peak = 230 × 1.414 = <b>325 V</b>. Pressing the preset shows the dashed RMS line is lower than the peak. Capacitors must be rated for the peak, not the RMS.</div>
<div data-w="ac"></div>`,
my:`<p><b>DC</b> ဆိုတာ တစ်ဖက်တည်း တည်ငြိမ်စီးတာ (ဘက်ထရီ၊ USB)။ <b>AC</b> ဆိုတာ လှိုင်းပုံစံနဲ့ ဦးတည်ရာ အမြဲပြောင်းနေတာ (ပလပ်ပေါက်)။</p>
<div class="f">f = 1 / T &nbsp;&nbsp; V<sub>rms</sub> = V<sub>p</sub> / √2 ≈ 0.707 × V<sub>p</sub> &nbsp;&nbsp; V<sub>pp</sub> = 2 × V<sub>p</sub></div>
<p>f = frequency (Hz)၊ T = တစ်ပတ်ကြာချိန်၊ V<sub>p</sub> = peak ဗို့အား၊ V<sub>pp</sub> = peak နှစ်ဖက်စလုံး ကြား။ <b>RMS</b> ဆိုတာ DC ဗို့အားနဲ့ resistor ကို အပူပေးတာ တူတဲ့ AC တန်ဖိုးပါ။ မီတာတွေနဲ့ မီးလိုင်း 230 V ဟာ RMS ပါ။</p>
<div class="ex"><b class="t">ဥပမာ</b>မီးလိုင်း 230 V (RMS) ရဲ့ peak = 230 × 1.414 = <b>325 V</b>။ Preset ခလုတ်နှိပ်ကြည့်ပါ၊ မျဉ်းပြတ် RMS က peak ထက် နိမ့်တာ မြင်ရမယ်။ Capacitor ရွေးရင် RMS မဟုတ်ဘဲ peak ကို ခံနိုင်ရမယ်။</div>
<div data-w="ac"></div>`}},

{id:'rcc',t:{en:'Resistor color code',my:'Resistor အရောင်ကုဒ်'},b:{
en:`<p>Bands on a resistor encode its value. Digits 0–9 follow this order:</p>
<p><b>Black Brown Red Orange Yellow Green Blue Violet Grey White</b></p><div data-fig="res"></div>
<div class="f">R = (band1 band2) × multiplier &nbsp; ± tolerance</div>
<p>Gold multiplier = ×0.1, silver = ×0.01. Tolerance: brown 1%, red 2%, gold 5%, silver 10%. Read from the end that has the bands closest together.</p>
<div class="ex"><b class="t">Example</b>Red, Red, Brown, Gold = 22 × 10 = <b>220 Ω ±5%</b></div>
<p>Choose the colors and see the value:</p><div data-w="rcc"></div>`,
my:`<p>Resistor ပေါ်က အရောင်ကွင်းတွေက တန်ဖိုးကို ကုဒ်ပြောင်းထားတာပါ။ ဂဏန်း 0–9 အစီအစဉ်က</p>
<p><b>Black Brown Red Orange Yellow Green Blue Violet Grey White</b></p><div data-fig="res"></div>
<div class="f">R = (band1 band2) × multiplier &nbsp; ± tolerance</div>
<p>Gold multiplier = ×0.1၊ silver = ×0.01။ Tolerance: brown 1%၊ red 2%၊ gold 5%၊ silver 10%။ ကွင်းတွေ ပိုကပ်နေတဲ့ ဘက်ကစဖတ်ပါ။</p>
<div class="ex"><b class="t">ဥပမာ</b>Red, Red, Brown, Gold = 22 × 10 = <b>220 Ω ±5%</b></div>
<p>အရောင်ရွေးပြီး တန်ဖိုးကြည့်ပါ</p><div data-w="rcc"></div>`}},

{id:'sup',t:{en:'Superposition',my:'Superposition (ထပ်ဆင့်နည်း)'},b:{
en:`<p>In a circuit made of resistors, the effect of several sources together equals the <b>sum of each source acting alone</b>.</p>
<div class="f">V = V′ + V″ + …</div>
<h3>Steps</h3><p>1. Keep one source, replace the others: a voltage source becomes a <b>wire (short)</b>, a current source becomes a <b>gap (open)</b>.<br>2. Solve with series/parallel and the divider.<br>3. Repeat for each source, then add.</p>
<div class="ex"><b class="t">Example</b>V1 = 12 V via R1 = 100 Ω, V2 = 6 V via R2 = 200 Ω, both feed a node with R3 = 300 Ω to ground.<br>V1 alone: R2‖R3 = 120 Ω, V′ = 12 × 120 / 220 = 6.55 V<br>V2 alone: R1‖R3 = 75 Ω, V″ = 6 × 75 / 275 = 1.64 V<br>Node voltage = 6.55 + 1.64 = <b>8.18 V</b></div>
<p>Works for voltage and current, but <b>not for power</b> (power depends on the square).</p>
<div data-w="sup"></div>`,
my:`<p>Resistor တွေချည်းပါတဲ့ circuit မှာ ရင်းမြစ်အများကြီး အတူရှိရင် ရလဒ်ဟာ <b>ရင်းမြစ်တစ်ခုချင်း တစ်ယောက်တည်းလုပ်တဲ့ အကျိုးသက်ရောက်မှုတွေ ပေါင်းလဒ်</b> နဲ့ ညီတယ်။</p>
<div class="f">V = V′ + V″ + …</div>
<h3>အဆင့်များ</h3><p>၁။ ရင်းမြစ်တစ်ခုကိုထား၊ ကျန်တာတွေကို အစားထိုး: ဗို့အားရင်းမြစ်က <b>ဝါယာ (short)</b>၊ လျှပ်စီးကြောင်းရင်းမြစ်က <b>ဖြတ်ထား (open)</b>။<br>၂။ Series/parallel နဲ့ divider သုံးပြီး တွက်။<br>၃။ ရင်းမြစ်တစ်ခုချင်း ထပ်လုပ်ပြီး ပေါင်း။</p>
<div class="ex"><b class="t">ဥပမာ</b>V1 = 12 V (R1 = 100 Ω ဖြတ်)၊ V2 = 6 V (R2 = 200 Ω ဖြတ်) နှစ်ခုလုံး node တစ်ခုကို ဝင်ပြီး R3 = 300 Ω နဲ့ မြေကို ဆက်ထားတယ်။<br>V1 တစ်ခုတည်း: R2‖R3 = 120 Ω, V′ = 12 × 120 / 220 = 6.55 V<br>V2 တစ်ခုတည်း: R1‖R3 = 75 Ω, V″ = 6 × 75 / 275 = 1.64 V<br>Node ဗို့အား = 6.55 + 1.64 = <b>8.18 V</b></div>
<p>ဗို့အားနဲ့ လျှပ်စီးကြောင်းမှာ သုံးလို့ရပေမဲ့ <b>ပါဝါမှာ မရပါ</b> (ပါဝါက နှစ်ထပ်ကိန်းနဲ့ ဆိုင်လို့)။</p>
<div data-w="sup"></div>`}},

{id:'thev',t:{en:"Thevenin and Norton",my:'Thevenin နဲ့ Norton'},b:{
en:`<p>Any resistor circuit, seen from two terminals, behaves like <b>one source + one resistor</b>. This makes load calculations easy.</p>
<svg viewBox="0 0 340 120" width="360" role="img" aria-label="Thevenin equivalent"><g fill="none" stroke="var(--ink)" stroke-width="2"><circle cx="20" cy="70" r="10"/><rect x="50" y="22" width="36" height="16"/><rect x="102" y="50" width="16" height="36"/><rect x="142" y="50" width="16" height="36"/><circle cx="210" cy="70" r="10"/><rect x="240" y="22" width="36" height="16"/><rect x="292" y="50" width="16" height="36"/></g><path class="w" style="stroke-width:2" d="M20,60 V30 H50 M86,30 H150 V50 M110,30 V50 M20,80 V110 H150 V86 M110,86 V110 M210,60 V30 H240 M276,30 H300 V50 M210,80 V110 H300 V86"/><text x="34" y="74" font-size="12">Vs</text><text x="58" y="17" font-size="12">R1</text><text x="122" y="72" font-size="12">R2</text><text x="162" y="72" font-size="12">RL</text><text x="185" y="75" font-size="22">⇒</text><text x="222" y="74" font-size="12">Vth</text><text x="248" y="17" font-size="12">Rth</text><text x="312" y="72" font-size="12">RL</text></svg>
<h3>Steps</h3><p>1. Remove the load RL.<br>2. <b>V<sub>th</sub></b> = voltage across the open terminals.<br>3. <b>R<sub>th</sub></b> = resistance seen from the terminals with voltage sources shorted.<br>4. Reconnect RL.</p>
<div class="f">I<sub>L</sub> = V<sub>th</sub> / (R<sub>th</sub> + R<sub>L</sub>) &nbsp;&nbsp; Norton: I<sub>n</sub> = V<sub>th</sub> / R<sub>th</sub></div>
<div class="ex"><b class="t">Example</b>Vs = 12 V, R1 = 100 Ω, R2 = 200 Ω.<br>Vth = 12 × 200 / 300 = <b>8 V</b>, Rth = 100‖200 = <b>66.7 Ω</b><br>With RL = 100 Ω: I = 8 / 166.7 = <b>48 mA</b></div>
<p><b>Maximum power transfer</b>: the load gets the most power when R<sub>L</sub> = R<sub>th</sub>. Move RL and watch.</p>
<div data-w="thev"></div>`,
my:`<p>Resistor circuit ဘယ်လောက်ရှုပ်ရှုပ် ဆုံမှတ်နှစ်ခုကနေ ကြည့်ရင် <b>ရင်းမြစ်တစ်ခု + resistor တစ်ခု</b> လို အလုပ်လုပ်တယ်။ Load တွက်ရတာ လွယ်သွားတယ်။</p>
<svg viewBox="0 0 340 120" width="360" role="img" aria-label="Thevenin equivalent"><g fill="none" stroke="var(--ink)" stroke-width="2"><circle cx="20" cy="70" r="10"/><rect x="50" y="22" width="36" height="16"/><rect x="102" y="50" width="16" height="36"/><rect x="142" y="50" width="16" height="36"/><circle cx="210" cy="70" r="10"/><rect x="240" y="22" width="36" height="16"/><rect x="292" y="50" width="16" height="36"/></g><path class="w" style="stroke-width:2" d="M20,60 V30 H50 M86,30 H150 V50 M110,30 V50 M20,80 V110 H150 V86 M110,86 V110 M210,60 V30 H240 M276,30 H300 V50 M210,80 V110 H300 V86"/><text x="34" y="74" font-size="12">Vs</text><text x="58" y="17" font-size="12">R1</text><text x="122" y="72" font-size="12">R2</text><text x="162" y="72" font-size="12">RL</text><text x="185" y="75" font-size="22">⇒</text><text x="222" y="74" font-size="12">Vth</text><text x="248" y="17" font-size="12">Rth</text><text x="312" y="72" font-size="12">RL</text></svg>
<h3>အဆင့်များ</h3><p>၁။ Load RL ကို ဖယ်။<br>၂။ <b>V<sub>th</sub></b> = ဖွင့်ထားတဲ့ ဆုံမှတ်နှစ်ခုကြား ဗို့အား။<br>၃။ <b>R<sub>th</sub></b> = ဗို့အားရင်းမြစ်တွေကို short လုပ်ပြီး ဆုံမှတ်ကကြည့်ရင် မြင်ရတဲ့ ခုခံမှု။<br>၄။ RL ပြန်ဆက်။</p>
<div class="f">I<sub>L</sub> = V<sub>th</sub> / (R<sub>th</sub> + R<sub>L</sub>) &nbsp;&nbsp; Norton: I<sub>n</sub> = V<sub>th</sub> / R<sub>th</sub></div>
<div class="ex"><b class="t">ဥပမာ</b>Vs = 12 V, R1 = 100 Ω, R2 = 200 Ω။<br>Vth = 12 × 200 / 300 = <b>8 V</b>, Rth = 100‖200 = <b>66.7 Ω</b><br>RL = 100 Ω ဆိုရင် I = 8 / 166.7 = <b>48 mA</b></div>
<p><b>အများဆုံး ပါဝါပေးခြင်း</b>: R<sub>L</sub> = R<sub>th</sub> ဖြစ်တဲ့အခါ load က ပါဝါအများဆုံးရတယ်။ RL ကို ရွှေ့ကြည့်ပါ။</p>
<div data-w="thev"></div>`}},

{id:'mm',t:{en:'Using a multimeter',my:'Multimeter သုံးနည်း'},b:{
en:`<p>The multimeter is your main tool. Know three connections:</p>
<table><tr><th>Measure</th><th>Connect</th><th>Power</th></tr>
<tr><td>Voltage (V)</td><td>Parallel (across the part)</td><td>ON</td></tr>
<tr><td>Current (A)</td><td>Series (break the circuit)</td><td>ON</td></tr>
<tr><td>Resistance (Ω)</td><td>Across the part, isolated</td><td><b>OFF</b></td></tr></table>
<div data-fig="dmm"></div><h3>Rules that save the meter (and you)</h3><p>• Ammeter in parallel = short circuit, blows the fuse.<br>• Never measure Ω on a live circuit.<br>• Red lead in the jack that matches the function (V/Ω, mA, or 10A); black in COM.<br>• Start at the highest range if unsure.<br>• Continuity (buzzer) tests wires and fuses; diode mode tests diodes and LEDs.<br>• Mains work needs a meter with a CAT III/IV rating.</p>
<p>Try each combination below. Circuit: 9 V battery + 330 Ω resistor.</p>
<div data-w="mm"></div>`,
my:`<p>Multimeter က အဓိကကိရိယာပါ။ ဆက်ပုံ သုံးမျိုး မှတ်ထားပါ။</p>
<table><tr><th>တိုင်းမယ့်အရာ</th><th>ဆက်ပုံ</th><th>ပါဝါ</th></tr>
<tr><td>ဗို့အား (V)</td><td>Parallel (ပစ္စည်းကို ဖြတ်ပြီး)</td><td>ဖွင့်</td></tr>
<tr><td>လျှပ်စီးကြောင်း (A)</td><td>Series (circuit ကိုဖြတ်ပြီး ကြားထည့်)</td><td>ဖွင့်</td></tr>
<tr><td>ခုခံမှု (Ω)</td><td>ပစ္စည်းကို ဖြတ်ပြီး၊ သီးသန့်ထုတ်ပြီး</td><td><b>ပိတ်</b></td></tr></table>
<div data-fig="dmm"></div><h3>မီတာနဲ့ ကိုယ့်ကို ကာကွယ်တဲ့ စည်းမျဉ်းများ</h3><p>• Ammeter ကို parallel ဆက်ရင် short ဖြစ်ပြီး fuse ပြတ်မယ်။<br>• မီးလာနေတဲ့ circuit မှာ Ω မတိုင်းရ။<br>• အနီကြိုးကို function နဲ့ကိုက်တဲ့ အပေါက် (V/Ω, mA, 10A)၊ အနက်ကို COM မှာထိုး။<br>• မသေချာရင် range အကြီးဆုံးကနေ စ။<br>• Continuity (buzzer) က ကြိုးနဲ့ fuse ကိုစစ်၊ diode mode က diode၊ LED ကို စစ်တယ်။<br>• မီးလိုင်းအလုပ်မှာ CAT III/IV rating ရှိတဲ့ မီတာသုံးပါ။</p>
<p>အောက်က ပေါင်းစပ်ပုံတွေကို စမ်းကြည့်ပါ။ Circuit: 9 V ဘက်ထရီ + 330 Ω resistor။</p>
<div data-w="mm"></div>`}},

{id:'osc',t:{en:'Using an oscilloscope',my:'Oscilloscope သုံးနည်း'},b:{
en:`<p>A multimeter gives one number. An oscilloscope draws <b>voltage against time</b>, so you can see shape, frequency, noise and glitches.</p>
<div class="f">V = divisions × (V/div) &nbsp;&nbsp; T = divisions × (time/div) &nbsp;&nbsp; f = 1 / T</div>
<h3>Main controls</h3><p>• <b>V/div</b>: vertical scale. • <b>Time/div</b>: horizontal scale. • <b>Trigger</b>: makes the wave hold still. • <b>Coupling</b>: DC shows everything, AC removes the DC offset. • <b>Probe ×1 / ×10</b>: with ×10, multiply the reading by 10. • Clip the probe ground to circuit ground only.</p>
<div class="ex"><b class="t">Example</b>Wave is 4 divisions peak to peak at 2 V/div: Vpp = <b>8 V</b>. One cycle spans 2 divisions at 1 ms/div: T = 2 ms, f = <b>500 Hz</b>.</div>
<p>Change the signal and the scope settings; the readout shows how to calculate from the screen.</p>
<div data-w="osc"></div>`,
my:`<p>Multimeter က ဂဏန်းတစ်ခုပဲ ပေးတယ်။ Oscilloscope က <b>အချိန်နဲ့ ဗို့အား</b> ကို ဆွဲပြတာမို့ လှိုင်းပုံ၊ frequency၊ noise၊ glitch တွေကို မြင်ရတယ်။</p>
<div class="f">V = divisions × (V/div) &nbsp;&nbsp; T = divisions × (time/div) &nbsp;&nbsp; f = 1 / T</div>
<h3>အဓိက ခလုတ်များ</h3><p>• <b>V/div</b>: ဒေါင်လိုက် စကေး။ • <b>Time/div</b>: အလျားလိုက် စကေး။ • <b>Trigger</b>: လှိုင်းကို ငြိမ်နေအောင်လုပ်။ • <b>Coupling</b>: DC က အကုန်ပြ၊ AC က DC offset ကို ဖယ်။ • <b>Probe ×1 / ×10</b>: ×10 ဆိုရင် ဖတ်ရတာကို ၁၀ နဲ့ မြှောက်။ • Probe ground clip ကို circuit ရဲ့ ground မှာပဲ ညှပ်။</p>
<div class="ex"><b class="t">ဥပမာ</b>လှိုင်းက peak to peak 4 ကွက်၊ 2 V/div ဆိုရင် Vpp = <b>8 V</b>။ 1 ms/div မှာ တစ်ပတ်က 2 ကွက်ဆိုရင် T = 2 ms, f = <b>500 Hz</b>။</div>
<p>Signal နဲ့ scope ချိန်ညှိချက်တွေကို ပြောင်းကြည့်ပါ။ Readout က မျက်နှာပြင်ကနေ ဘယ်လိုတွက်ရလဲ ပြပေးတယ်။</p>
<div data-w="osc"></div>`}}
],{
/* notes: key points and where it is used */
vir:{
en:{k:['Voltage is pressure, current is flow, resistance opposes flow.','Convert units before calculating: 20 mA = 0.02 A, 4.7 kΩ = 4700 Ω.','P = V × I tells how hot a part gets. Compare it with the part\'s watt rating.'],
 u:['Choosing a power supply and wire size','Checking whether a motor or resistor is overloaded','Reading nameplates and datasheets (V, A, W)']},
my:{k:['ဗို့အားက ဖိအား၊ လျှပ်စီးကြောင်းက စီးနှုန်း၊ ခုခံမှုက ပိတ်ဆို့မှု။','မတွက်ခင် ယူနစ်ပြောင်းပါ: 20 mA = 0.02 A, 4.7 kΩ = 4700 Ω။','P = V × I က ပစ္စည်း ဘယ်လောက်ပူမလဲ ပြတယ်။ ပစ္စည်းရဲ့ watt rating နဲ့ နှိုင်းယှဉ်ပါ။'],
 u:['Power supply နဲ့ ကြိုးအရွယ်အစား ရွေးတဲ့နေရာ','မော်တာ၊ resistor ပိုပြီး load ကျနေလားစစ်တဲ့နေရာ','Nameplate နဲ့ datasheet ဖတ်တဲ့နေရာ (V, A, W)']}},
ohm:{
en:{k:['Convert units first (mA → A, kΩ → Ω).','Double the voltage on the same R and the current doubles.','It holds for resistors, not for LEDs and diodes. Those need a series resistor.'],
 u:['LED current-limiting resistor','Finding a fault: measure V, then calculate the expected I','Heater and motor current estimates']},
my:{k:['ယူနစ်ကို အရင်ပြောင်းပါ (mA → A, kΩ → Ω)။','R တူရင် ဗို့အား ၂ ဆဆိုရင် လျှပ်စီးကြောင်းလည်း ၂ ဆ။','Resistor မှာ မှန်တယ်၊ LED နဲ့ diode မှာ မမှန်ဘူး။ အဲဒါတွေက series resistor လိုတယ်။'],
 u:['LED ကို ကာကွယ်တဲ့ resistor တွက်ခြင်း','ချို့ယွင်းချက်ရှာခြင်း: V တိုင်းပြီး ဖြစ်သင့်တဲ့ I ကို တွက်နှိုင်းယှဉ်','အပူပေးကိရိယာနဲ့ မော်တာ လျှပ်စီးကြောင်း ခန့်မှန်းခြင်း']}},
sp:{
en:{k:['Series: same current, voltages add. Parallel: same voltage, currents add.','Parallel total is always smaller than the smallest resistor.','A load on a divider output pulls the voltage down (the load is in parallel with R2).'],
 u:['Level-shifting a 5 V signal to 3.3 V for an ESP32','Measuring battery voltage with an ADC pin','Wiring many lamps or sockets in parallel','Potentiometers (volume, dimmers)']},
my:{k:['Series: လျှပ်စီးကြောင်းတူ၊ ဗို့အားပေါင်း။ Parallel: ဗို့အားတူ၊ လျှပ်စီးကြောင်းပေါင်း။','Parallel စုစုပေါင်းက အသေးဆုံး resistor ထက် အမြဲငယ်တယ်။','Divider output မှာ load ဆက်ရင် ဗို့အားကျသွားတယ် (load က R2 နဲ့ parallel ဖြစ်သွားလို့)။'],
 u:['5 V signal ကို ESP32 အတွက် 3.3 V ချခြင်း','ADC pin နဲ့ ဘက်ထရီဗို့အား တိုင်းခြင်း','မီးသီး၊ ပလပ်ပေါက်တွေကို parallel ဆက်ခြင်း','Potentiometer (အသံ၊ မီးမှိန်ခလုတ်)']}},
kirch:{
en:{k:['KCL: currents at a node add up to zero. KVL: voltages around a loop add up to zero.','Pick directions and signs first and stay consistent. A negative answer just means the opposite direction.','Check your result by confirming the sums.'],
 u:['Analyzing multi-branch circuits','Sizing a breaker or fuse from total branch current','Finding where voltage is lost along a long cable','Troubleshooting with node voltages']},
my:{k:['KCL: node တစ်ခုမှာ လျှပ်စီးကြောင်းပေါင်း သုည။ KVL: loop တစ်ပတ်မှာ ဗို့အားပေါင်း သုည။','ဦးတည်ရာနဲ့ အနေအထားကို အစကပြတ်ပြီး တသမတ်တည်း သုံးပါ။ အဖြေအနုတ်ထွက်ရင် ဦးတည်ရာ ပြောင်းပြန်ဆိုလိုတာပါ။','ရလဒ်ကို ပေါင်းလဒ်တွေနဲ့ ပြန်စစ်ပါ။'],
 u:['ဘက်ခွဲများတဲ့ circuit ခွဲခြမ်းစိတ်ဖြာခြင်း','ဘက်ခွဲ လျှပ်စီးကြောင်းပေါင်းကနေ breaker၊ fuse ရွေးခြင်း','ကြိုးရှည်မှာ ဗို့အားကျတာ ရှာခြင်း','Node ဗို့အားတိုင်းပြီး ချို့ယွင်းချက်ရှာခြင်း']}},
ac:{
en:{k:['Meters and mains ratings show RMS. Peak = 1.414 × RMS.','T = 1 / f. Mains here is 230 V at 50 Hz.','Check the AC or DC rating on switches and fuses. DC arcs are harder to break.'],
 u:['Mains power, transformers, VFD output','Audio and sensor signals','PLC panels: 24 VDC control with 230/400 VAC power','Power supplies that rectify AC into DC']},
my:{k:['မီတာနဲ့ မီးလိုင်း rating တွေက RMS ကို ပြတာ။ Peak = 1.414 × RMS။','T = 1 / f။ ကျွန်တော်တို့မှာ မီးလိုင်းက 230 V၊ 50 Hz။','Switch၊ fuse မှာ AC/DC rating ကို စစ်ပါ။ DC က မီးပွားဖြတ်ရ ပိုခက်တယ်။'],
 u:['မီးလိုင်း၊ transformer၊ VFD output','အသံနဲ့ sensor signal','PLC panel: 24 VDC control နဲ့ 230/400 VAC power','AC ကို DC ပြောင်းတဲ့ power supply']}},
rcc:{
en:{k:['Order: Black Brown Red Orange Yellow Green Blue Violet Grey White = 0 to 9.','Start reading from the end where the bands are closer together. 5-band resistors use 3 digits.','Brown and red are easy to confuse. Verify with a meter (power off).'],
 u:['Identifying resistors in repair and prototyping','Picking standard values for LED, pull-up and pull-down resistors','Reading old boards where the printing is gone']},
my:{k:['အစီအစဉ်: Black Brown Red Orange Yellow Green Blue Violet Grey White = 0 မှ 9။','ကွင်းတွေ ပိုကပ်နေတဲ့ဘက်က စဖတ်။ ကွင်း ၅ ခုပါရင် ဂဏန်း ၃ လုံး။','Brown နဲ့ red မှားလွယ်တယ်။ မီတာနဲ့ စစ်ပါ (ပါဝါပိတ်)။'],
 u:['ပြင်ဆင်ရေး၊ prototype မှာ resistor ခွဲခြားခြင်း','LED၊ pull-up၊ pull-down အတွက် စံတန်ဖိုးရွေးခြင်း','စာမရှိတော့တဲ့ အဟောင်းဘုတ်တွေ ဖတ်ခြင်း']}},
sup:{
en:{k:['Only for linear circuits (resistors, ideal sources).','Replace voltage sources with a wire and current sources with a gap.','It does not work for power. Add voltages or currents, never watts.'],
 u:['Circuits with two or more power sources','Summing circuits and R-2R DAC ladders','Mixing audio signals','Estimating how each noise source adds to an error']},
my:{k:['Linear circuit (resistor၊ အကောင်းဆုံးရင်းမြစ်) မှာပဲ သုံးလို့ရတယ်။','ဗို့အားရင်းမြစ်ကို ဝါယာနဲ့၊ လျှပ်စီးကြောင်းရင်းမြစ်ကို ဖြတ်ထားနဲ့ အစားထိုးပါ။','ပါဝါမှာ မရဘူး။ ဗို့အား၊ လျှပ်စီးကြောင်းကိုပဲ ပေါင်းပါ၊ watt မပေါင်းပါနဲ့။'],
 u:['ပါဝါရင်းမြစ် နှစ်ခုနဲ့အထက်ရှိတဲ့ circuit','Summing circuit နဲ့ R-2R DAC','အသံ signal ရောစပ်ခြင်း','Noise ရင်းမြစ်တစ်ခုချင်းက အမှားကို ဘယ်လောက်ထည့်လဲ ခန့်မှန်းခြင်း']}},
thev:{
en:{k:['Remove the load first. Vth is the open-circuit voltage, Rth is the resistance with sources off.','Max power transfer is at RL = Rth, but efficiency is only 50%, so power systems avoid it.','Norton and Thevenin are the same circuit in two forms: In = Vth / Rth.'],
 u:['Battery internal resistance (voltage sags under load)','Sensor output impedance versus ADC input','Amplifier and audio speaker matching','Power supply load regulation']},
my:{k:['Load ကို အရင်ဖယ်။ Vth က ဖွင့်ထားတဲ့ ဗို့အား၊ Rth က ရင်းမြစ်ပိတ်ထားတဲ့ ခုခံမှု။','RL = Rth မှာ ပါဝါအများဆုံးရပေမဲ့ efficiency 50% ပဲရှိလို့ ပါဝါစနစ်တွေမှာ ရှောင်တယ်။','Norton နဲ့ Thevenin က circuit တူတူ ပုံစံနှစ်မျိုးပါ: In = Vth / Rth။'],
 u:['ဘက်ထရီရဲ့ ပင်ကိုယ် ခုခံမှု (load ဆက်ရင် ဗို့အားကျတာ)','Sensor output impedance နဲ့ ADC input','Amplifier နဲ့ စပီကာ ကိုက်ညီမှု','Power supply load regulation']}},
mm:{
en:{k:['Voltage: parallel. Current: series. Resistance: parallel with power off.','Use the correct jack for current and check the fuse and range.','Do a continuity check first when troubleshooting.'],
 u:['Checking supply rails (24 VDC for PLC, 5 V and 3.3 V for boards)','Testing wires, fuses and switches for breaks','Measuring a 4–20 mA sensor loop','Finding shorts on a board, testing diodes and LEDs']},
my:{k:['ဗို့အား: parallel။ လျှပ်စီးကြောင်း: series။ ခုခံမှု: parallel နဲ့ ပါဝါပိတ်။','လျှပ်စီးကြောင်းအတွက် မှန်တဲ့ jack သုံးပြီး fuse နဲ့ range ကို စစ်ပါ။','ချို့ယွင်းချက်ရှာရင် continuity ကို အရင်စစ်ပါ။'],
 u:['Supply စစ်ခြင်း (PLC 24 VDC၊ ဘုတ်တွေမှာ 5 V, 3.3 V)','ကြိုး၊ fuse၊ switch ပြတ်မပြတ် စစ်ခြင်း','4–20 mA sensor loop တိုင်းခြင်း','ဘုတ်ပေါ် short ရှာခြင်း၊ diode နဲ့ LED စစ်ခြင်း']}},
osc:{
en:{k:['V = div × V/div, T = div × time/div, f = 1 / T.','With a ×10 probe, multiply the reading by 10.','Use the trigger to hold the wave still, and clip the ground only to circuit ground. Never probe mains directly without an isolated setup.'],
 u:['Checking PWM from an ESP32 or Arduino','Viewing UART, I2C and SPI signals','Measuring ripple and noise on a power supply','Checking MOSFET and motor driver switching']},
my:{k:['V = div × V/div, T = div × time/div, f = 1 / T။','×10 probe ဆိုရင် ဖတ်ရတာကို ၁၀ နဲ့ မြှောက်ပါ။','Trigger နဲ့ လှိုင်းကို ငြိမ်စေပြီး ground clip ကို circuit ground မှာပဲ ညှပ်ပါ။ Isolation မရှိဘဲ မီးလိုင်းကို တိုက်ရိုက်မတိုင်းပါနဲ့။'],
 u:['ESP32၊ Arduino ရဲ့ PWM စစ်ခြင်း','UART၊ I2C၊ SPI signal ကြည့်ခြင်း','Power supply ရဲ့ ripple နဲ့ noise တိုင်းခြင်း','MOSFET နဲ့ motor driver switching စစ်ခြင်း']}}
},{
/* practice: [level 0-2, question en, question my, answer en, answer my] */
vir:[
[0,"A 12 V lamp draws 0.5 A. What is its power?","12 V မီးသီးက 0.5 A စားတယ်။ ပါဝါ ဘယ်လောက်လဲ။","P = V × I = 12 × 0.5 = <b>6 W</b>","P = V × I = 12 × 0.5 = <b>6 W</b>"],
[1,"A 230 V heater is rated 2000 W. How much current does it draw?","230 V အပူပေးကိရိယာ 2000 W က လျှပ်စီးကြောင်း ဘယ်လောက်စားလဲ။","P = V × I, so I = P / V = 2000 / 230 = <b>8.7 A</b>.<br>The wire and breaker must be rated above this.","P = V × I ဖြစ်လို့ I = P / V = 2000 / 230 = <b>8.7 A</b>။<br>ကြိုးနဲ့ breaker က ဒီထက်ကြီးတာ ရွေးရမယ်။"],
[2,"A 3.7 V, 2000 mAh battery powers a 100 mA load. About how long does it last?","3.7 V၊ 2000 mAh ဘက်ထရီက 100 mA load ကို ဘယ်လောက်ကြာ မောင်းနိုင်လဲ။","Time = capacity / current = 2000 mAh / 100 mA = <b>20 hours</b>.<br>This is ideal. Real life is shorter.","အချိန် = စွမ်းရည် / လျှပ်စီးကြောင်း = 2000 mAh / 100 mA = <b>နာရီ ၂၀</b>။<br>ဒါက အကောင်းဆုံးအခြေအနေ၊ တကယ်တမ်းမှာ ပိုတိုတယ်။"]],
ohm:[
[0,"An LED needs 2 V and 10 mA. The supply is 5 V. What series resistor do you need?","LED က 2 V၊ 10 mA လိုတယ်။ Supply 5 V ဆိုရင် series resistor ဘယ်လောက်လဲ။","Resistor drops 5 − 2 = 3 V.<br>R = V / I = 3 / 0.01 = <b>300 Ω</b>. Use the nearest standard value, 330 Ω.","Resistor က 5 − 2 = 3 V ခံရမယ်။<br>R = V / I = 3 / 0.01 = <b>300 Ω</b>။ အနီးဆုံး စံတန်ဖိုး 330 Ω ကို သုံးပါ။"],
[1,"24 V is applied across a 1.2 kΩ resistor. Find the current and the power.","24 V ကို 1.2 kΩ resistor မှာ ကျရင် လျှပ်စီးကြောင်းနဲ့ ပါဝါ ရှာပါ။","I = 24 / 1200 = 0.02 A = <b>20 mA</b><br>P = V × I = 24 × 0.02 = <b>0.48 W</b><br>Choose a 1 W resistor for safety margin.","I = 24 / 1200 = 0.02 A = <b>20 mA</b><br>P = V × I = 24 × 0.02 = <b>0.48 W</b><br>လုံခြုံအောင် 1 W resistor ရွေးပါ။"],
[2,"A resistor passes 0.5 A at 6 V. What current at 15 V, and what power?","Resistor တစ်ခုက 6 V မှာ 0.5 A စီးတယ်။ 15 V မှာ လျှပ်စီးကြောင်းနဲ့ ပါဝါ ဘယ်လောက်လဲ။","R = 6 / 0.5 = 12 Ω<br>I = 15 / 12 = <b>1.25 A</b><br>P = 15 × 1.25 = <b>18.75 W</b>","R = 6 / 0.5 = 12 Ω<br>I = 15 / 12 = <b>1.25 A</b><br>P = 15 × 1.25 = <b>18.75 W</b>"]],
sp:[
[0,"100 Ω, 220 Ω and 330 Ω are in series. Total resistance?","100 Ω, 220 Ω, 330 Ω ကို series ဆက်ထားတယ်။ စုစုပေါင်း ခုခံမှု ဘယ်လောက်လဲ။","Add them: 100 + 220 + 330 = <b>650 Ω</b>","ပေါင်းရမယ်: 100 + 220 + 330 = <b>650 Ω</b>"],
[1,"100 Ω and 300 Ω are in parallel. Total resistance?","100 Ω နဲ့ 300 Ω ကို parallel ဆက်ထားတယ်။ စုစုပေါင်း ဘယ်လောက်လဲ။","R = (100 × 300) / (100 + 300) = 30000 / 400 = <b>75 Ω</b><br>Smaller than 100 Ω, as expected.","R = (100 × 300) / (100 + 300) = 30000 / 400 = <b>75 Ω</b><br>100 Ω ထက်ငယ်တယ်၊ မှန်ပါတယ်။"],
[2,"A 5 V signal must become 3.3 V for an ESP32. With R1 = 10 kΩ on top, what R2?","5 V signal ကို ESP32 အတွက် 3.3 V ချချင်တယ်။ အပေါ် R1 = 10 kΩ ဆိုရင် R2 ဘယ်လောက်လဲ။","Vout = Vin × R2 / (R1 + R2)<br>R2 = 3.3 × R1 / (5 − 3.3) = 33 / 1.7 = 19.4 kΩ<br>Use <b>20 kΩ</b> (Vout = 3.33 V).","Vout = Vin × R2 / (R1 + R2)<br>R2 = 3.3 × R1 / (5 − 3.3) = 33 / 1.7 = 19.4 kΩ<br><b>20 kΩ</b> သုံးပါ (Vout = 3.33 V)။"]],
kirch:[
[0,"At a node, 6 mA and 4 mA flow in, and 3 mA leaves on one branch. What flows out on the other branch?","Node တစ်ခုထဲ 6 mA နဲ့ 4 mA ဝင်တယ်၊ ဘက်တစ်ခုမှာ 3 mA ထွက်တယ်။ ကျန်ဘက်မှာ ဘယ်လောက်ထွက်လဲ။","KCL: in = out.<br>6 + 4 = 3 + I, so I = <b>7 mA</b>","KCL: ဝင် = ထွက်။<br>6 + 4 = 3 + I ဖြစ်လို့ I = <b>7 mA</b>"],
[1,"12 V across 1 kΩ, 2 kΩ and 3 kΩ in series. Find I and the voltage across the 3 kΩ.","12 V ကို 1 kΩ, 2 kΩ, 3 kΩ series ဆက်ထားတယ်။ I နဲ့ 3 kΩ ပေါ်က ဗို့အား ရှာပါ။","R = 6 kΩ, I = 12 / 6000 = <b>2 mA</b><br>V3 = 0.002 × 3000 = <b>6 V</b>","R = 6 kΩ, I = 12 / 6000 = <b>2 mA</b><br>V3 = 0.002 × 3000 = <b>6 V</b>"],
[2,"A 20 V source drives three series resistors. The first two drop 5 V and 8 V. The third is 100 Ω. Find the current.","20 V ရင်းမြစ်က resistor ၃ လုံး series ကို မောင်းတယ်။ ပထမ ၂ လုံး 5 V နဲ့ 8 V ကျတယ်။ တတိယက 100 Ω။ လျှပ်စီးကြောင်း ရှာပါ။","KVL: V3 = 20 − 5 − 8 = 7 V<br>I = 7 / 100 = <b>70 mA</b>","KVL: V3 = 20 − 5 − 8 = 7 V<br>I = 7 / 100 = <b>70 mA</b>"]],
ac:[
[0,"Mains is 50 Hz. What is the period T?","မီးလိုင်း 50 Hz ရဲ့ တစ်ပတ်ကြာချိန် T ဘယ်လောက်လဲ။","T = 1 / f = 1 / 50 = 0.02 s = <b>20 ms</b>","T = 1 / f = 1 / 50 = 0.02 s = <b>20 ms</b>"],
[1,"A supply is 230 V RMS. Find the peak and peak-to-peak voltage.","230 V RMS ရဲ့ peak နဲ့ peak-to-peak ဗို့အား ရှာပါ။","Vp = 230 × 1.414 = <b>325 V</b><br>Vpp = 2 × 325 = <b>650 V</b>","Vp = 230 × 1.414 = <b>325 V</b><br>Vpp = 2 × 325 = <b>650 V</b>"],
[2,"A transformer gives 12 V RMS across a 6 Ω heater. What power does it dissipate?","Transformer က 12 V RMS ကို 6 Ω အပူပေးကိရိယာမှာ ပေးတယ်။ ပါဝါ ဘယ်လောက်ဖြစ်လဲ။","With RMS you can use the DC formulas.<br>P = V² / R = 144 / 6 = <b>24 W</b>","RMS နဲ့ဆို DC ပုံသေနည်းတွေ သုံးလို့ရတယ်။<br>P = V² / R = 144 / 6 = <b>24 W</b>"]],
rcc:[
[0,"Yellow, Violet, Red, Gold. What is the value?","Yellow, Violet, Red, Gold ရဲ့ တန်ဖိုး ဘယ်လောက်လဲ။","Yellow 4, Violet 7, Red ×100<br>47 × 100 = 4700 Ω = <b>4.7 kΩ ±5%</b>","Yellow 4, Violet 7, Red ×100<br>47 × 100 = 4700 Ω = <b>4.7 kΩ ±5%</b>"],
[1,"Brown, Black, Orange, Silver. What is the value?","Brown, Black, Orange, Silver ရဲ့ တန်ဖိုး ဘယ်လောက်လဲ။","Brown 1, Black 0, Orange ×1000<br>10 × 1000 = <b>10 kΩ ±10%</b>","Brown 1, Black 0, Orange ×1000<br>10 × 1000 = <b>10 kΩ ±10%</b>"],
[2,"5 bands: Orange, Orange, Black, Brown, Brown. What is the value?","ကွင်း ၅ ခု: Orange, Orange, Black, Brown, Brown ရဲ့ တန်ဖိုး ဘယ်လောက်လဲ။","3 digits: 3, 3, 0 = 330<br>Multiplier Brown = ×10 → 3300 Ω<br>Tolerance Brown = 1%<br><b>3.3 kΩ ±1%</b>","ဂဏန်း ၃ လုံး: 3, 3, 0 = 330<br>Multiplier Brown = ×10 → 3300 Ω<br>Tolerance Brown = 1%<br><b>3.3 kΩ ±1%</b>"]],
sup:[
[0,"V1 alone gives 4 V at a node and V2 alone gives 3 V (same polarity). What is the total?","V1 တစ်ခုတည်းက node မှာ 4 V ပေးတယ်၊ V2 တစ်ခုတည်းက 3 V ပေးတယ် (polarity တူ)။ စုစုပေါင်း ဘယ်လောက်လဲ။","Add the effects: 4 + 3 = <b>7 V</b>","အကျိုးသက်ရောက်မှုတွေကို ပေါင်းပါ: 4 + 3 = <b>7 V</b>"],
[1,"V1 = 10 V via 1 kΩ and V2 = 5 V via 1 kΩ feed a node with 1 kΩ to ground. Find the node voltage.","V1 = 10 V (1 kΩ ဖြတ်) နဲ့ V2 = 5 V (1 kΩ ဖြတ်) က node တစ်ခုကို ပေးတယ်။ Node ကနေ 1 kΩ နဲ့ မြေကိုဆက်ထားတယ်။ Node ဗို့အား ရှာပါ။","V1 alone: 1k‖1k = 500 Ω, V′ = 10 × 500 / 1500 = 3.33 V<br>V2 alone: V″ = 5 × 500 / 1500 = 1.67 V<br>Total = <b>5 V</b>","V1 တစ်ခုတည်း: 1k‖1k = 500 Ω, V′ = 10 × 500 / 1500 = 3.33 V<br>V2 တစ်ခုတည်း: V″ = 5 × 500 / 1500 = 1.67 V<br>စုစုပေါင်း = <b>5 V</b>"],
[2,"Each of two sources alone pushes 1 A through a 10 Ω resistor in the same direction. Can you add the two powers to get the total?","ရင်းမြစ်နှစ်ခုစလုံးက တစ်ခုချင်း 10 Ω ကို တူညီတဲ့ဦးတည်ရာနဲ့ 1 A စီးစေတယ်။ ပါဝါနှစ်ခု ပေါင်းပြီး စုစုပေါင်းရနိုင်လား။","No. Alone: P = 1² × 10 = 10 W each, sum = 20 W.<br>Together: I = 2 A, P = 2² × 10 = <b>40 W</b>.<br>Power depends on the square, so add currents first, then find power.","မရဘူး။ တစ်ခုချင်း: P = 1² × 10 = 10 W စီ၊ ပေါင်း 20 W။<br>အတူတူ: I = 2 A, P = 2² × 10 = <b>40 W</b>။<br>ပါဝါက နှစ်ထပ်ကိန်းဖြစ်လို့ လျှပ်စီးကြောင်းကို အရင်ပေါင်းပြီးမှ ပါဝါတွက်ပါ။"]],
thev:[
[0,"Vs = 10 V, R1 = 1 kΩ in series, R2 = 1 kΩ to ground, load removed. Find Vth and Rth.","Vs = 10 V, R1 = 1 kΩ (series), R2 = 1 kΩ (မြေသို့)၊ load ဖယ်ထားတယ်။ Vth နဲ့ Rth ရှာပါ။","Vth = 10 × 1k / 2k = <b>5 V</b><br>Rth = 1k‖1k = <b>500 Ω</b>","Vth = 10 × 1k / 2k = <b>5 V</b><br>Rth = 1k‖1k = <b>500 Ω</b>"],
[1,"Connect RL = 500 Ω to that equivalent circuit. Find IL and VL.","အဲဒီ equivalent circuit မှာ RL = 500 Ω ဆက်ရင် IL နဲ့ VL ရှာပါ။","IL = 5 / (500 + 500) = <b>5 mA</b><br>VL = 0.005 × 500 = <b>2.5 V</b>","IL = 5 / (500 + 500) = <b>5 mA</b><br>VL = 0.005 × 500 = <b>2.5 V</b>"],
[2,"For which RL does this circuit deliver maximum power, and how much?","ဒီ circuit က ဘယ် RL မှာ ပါဝါအများဆုံးပေးလဲ၊ ဘယ်လောက်လဲ။","Max power at RL = Rth = <b>500 Ω</b>.<br>I = 5 / 1000 = 5 mA<br>P = I² × RL = (0.005)² × 500 = <b>12.5 mW</b>","RL = Rth = <b>500 Ω</b> မှာ ပါဝါအများဆုံး။<br>I = 5 / 1000 = 5 mA<br>P = I² × RL = (0.005)² × 500 = <b>12.5 mW</b>"]],
mm:[
[0,"How do you connect a meter to measure the voltage across a resistor?","Resistor ပေါ်က ဗို့အား တိုင်းဖို့ မီတာကို ဘယ်လိုဆက်ရလဲ။","In <b>parallel</b> with the resistor, with the circuit powered, on a V range.","Resistor နဲ့ <b>parallel</b> ဆက်ပြီး၊ circuit ကို ပါဝါပေးထားကာ V range မှာ တိုင်းပါ။"],
[1,"Measuring a resistor, the meter shows OL. What could it mean?","Resistor တိုင်းတဲ့အခါ မီတာက OL ပြတယ်။ ဘာဖြစ်နိုင်လဲ။","OL means over limit.<br>The resistor or wire may be open (broken), the probes may not touch, or the value is above the selected range.","OL ဆိုတာ ကန့်သတ်ထက်ကျော်တာ။<br>Resistor ဒါမှမဟုတ် ကြိုး ပြတ်နေတာ၊ probe မထိတာ၊ ဒါမှမဟုတ် တန်ဖိုးက ရွေးထားတဲ့ range ထက်ကြီးတာ ဖြစ်နိုင်တယ်။"],
[2,"You must measure a 3 A motor current. The mA jack is fused at 200 mA. What do you do?","3 A မော်တာ လျှပ်စီးကြောင်း တိုင်းရမယ်။ mA အပေါက်က 200 mA fuse ပါတယ်။ ဘာလုပ်ရမလဲ။","Move the red lead to the <b>10 A jack</b>, set the dial to A, and break the circuit to put the meter in series.<br>Measure briefly, as 10 A ranges have a time limit.","အနီကြိုးကို <b>10 A အပေါက်</b> ပြောင်းထိုး၊ dial ကို A ထား၊ circuit ကိုဖြတ်ပြီး မီတာကို series ကြားထည့်ပါ။<br>10 A range မှာ အချိန်ကန့်သတ်ရှိလို့ ခဏပဲတိုင်းပါ။"]],
osc:[
[0,"A wave measures 3 divisions peak to peak at 5 V/div. What is Vpp?","လှိုင်းက peak to peak 3 ကွက်၊ 5 V/div ပါ။ Vpp ဘယ်လောက်လဲ။","Vpp = 3 × 5 = <b>15 V</b>","Vpp = 3 × 5 = <b>15 V</b>"],
[1,"One cycle spans 4 divisions at 0.5 ms/div. Find T and f.","တစ်ပတ်က 4 ကွက်၊ 0.5 ms/div ပါ။ T နဲ့ f ရှာပါ။","T = 4 × 0.5 = 2 ms<br>f = 1 / 0.002 = <b>500 Hz</b>","T = 4 × 0.5 = 2 ms<br>f = 1 / 0.002 = <b>500 Hz</b>"],
[2,"With a ×10 probe, the screen shows 2.4 divisions peak to peak at 1 V/div. What is the real Vpp?","×10 probe နဲ့ မျက်နှာပြင်မှာ peak to peak 2.4 ကွက်၊ 1 V/div ပြတယ်။ တကယ့် Vpp ဘယ်လောက်လဲ။","Screen reading: 2.4 × 1 = 2.4 V<br>Probe ×10: 2.4 × 10 = <b>24 V</b>","မျက်နှာပြင်ဖတ်ချက်: 2.4 × 1 = 2.4 V<br>Probe ×10: 2.4 × 10 = <b>24 V</b>"]]
});
