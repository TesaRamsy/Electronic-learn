/* Chapter 2: Passive components
 Lessons: rtype, cap, rc, ind, imp, rlc, xfmr, relay, prot
 New widgets: rpow, capsp, rcw, rlw, xw, rlcw, xfw, rlyw, brk
 New figures: rkinds, caps, inds, rlcs, xfmr, rly, prot
 Widgets and figures for this chapter are defined at the bottom of this file (inside a block, so no new globals). */
addLessons('c2',[
{id:'rtype',t:{en:'Resistor types and power rating',my:'Resistor အမျိုးအစားနဲ့ ပါဝါ Rating'},b:{
en:`<p>Every resistor limits current, but they are built differently for accuracy, power and size.</p>
<div data-fig="rkinds"></div>
<table><tr><th>Type</th><th>Typical use</th></tr>
<tr><td>Carbon film</td><td>Cheap, ±5%, general use</td></tr>
<tr><td>Metal film</td><td>±1%, low noise, measurement and sensors</td></tr>
<tr><td>Wirewound / cement</td><td>2 W to 50 W and more: current shunts, load and brake resistors</td></tr>
<tr><td>SMD chip</td><td>On boards. 0603 ≈ 0.1 W, 0805 ≈ 0.125 W, 1206 ≈ 0.25 W</td></tr>
<tr><td>Potentiometer / trimmer</td><td>Adjustable: knobs and calibration</td></tr></table>
<h3>Power rating</h3><p>A resistor turns electrical energy into heat. If the heat is more than its rating, it changes value, smokes or burns.</p>
<div class="f">P = V × I = I² × R = V² / R</div>
<p>Rule: choose a rating at least <b>2 ×</b> the calculated power. Standard sizes: 1/8, 1/4, 1/2, 1, 2, 3, 5 W.</p>
<div class="ex"><b class="t">Example</b>12 V across 100 Ω.<br>P = 12² / 100 = 144 / 100 = 1.44 W<br>2 × 1.44 = 2.88 W → use a <b>3 W</b> resistor.</div>
<p>Change V, R and the rating and watch the load on the resistor:</p>
<div data-w="rpow"></div>`,
my:`<p>Resistor အားလုံးက လျှပ်စီးကြောင်းကို ကန့်သတ်ပေမဲ့ တိကျမှု၊ ပါဝါ၊ အရွယ်အစားအလိုက် ပုံစံမတူအောင် လုပ်ထားကြတယ်။</p>
<div data-fig="rkinds"></div>
<table><tr><th>အမျိုးအစား</th><th>အများအားဖြင့် သုံးတဲ့နေရာ</th></tr>
<tr><td>Carbon film</td><td>ဈေးပေါ၊ ±5%၊ အထွေထွေသုံး</td></tr>
<tr><td>Metal film</td><td>±1%၊ noise နည်း၊ တိုင်းတာရေးနဲ့ sensor</td></tr>
<tr><td>Wirewound / cement</td><td>2 W ကနေ 50 W နဲ့အထက်: current shunt၊ load နဲ့ brake resistor</td></tr>
<tr><td>SMD chip</td><td>ဘုတ်ပေါ်မှာ။ 0603 ≈ 0.1 W, 0805 ≈ 0.125 W, 1206 ≈ 0.25 W</td></tr>
<tr><td>Potentiometer / trimmer</td><td>ချိန်လို့ရ: ခလုတ်လှည့်နဲ့ calibration</td></tr></table>
<h3>ပါဝါ Rating</h3><p>Resistor က လျှပ်စစ်စွမ်းအင်ကို အပူအဖြစ် ပြောင်းတယ်။ အပူက rating ထက်များရင် တန်ဖိုးပြောင်းသွားမယ်၊ မီးခိုးထွက်မယ်၊ ဒါမှမဟုတ် မီးလောင်မယ်။</p>
<div class="f">P = V × I = I² × R = V² / R</div>
<p>စည်းမျဉ်း: တွက်ရတဲ့ ပါဝါရဲ့ အနည်းဆုံး <b>၂ ဆ</b> rating ကို ရွေးပါ။ စံအရွယ်တွေ: 1/8, 1/4, 1/2, 1, 2, 3, 5 W။</p>
<div class="ex"><b class="t">ဥပမာ</b>100 Ω ပေါ်မှာ 12 V ကျတယ်။<br>P = 12² / 100 = 144 / 100 = 1.44 W<br>2 × 1.44 = 2.88 W → <b>3 W</b> resistor သုံးပါ။</div>
<p>V၊ R နဲ့ rating ကို ပြောင်းပြီး resistor ပေါ်က ဝန်ကို ကြည့်ပါ။</p>
<div data-w="rpow"></div>`}},

{id:'cap',t:{en:'Capacitors',my:'Capacitor'},b:{
en:`<p>A capacitor is two metal plates separated by an insulator. It <b>stores charge</b>, like a small tank that fills and empties very fast.</p>
<div data-fig="caps"></div>
<div class="f">Q = C × V &nbsp;&nbsp; E = ½ × C × V²</div>
<p>Q = charge (coulomb), C = capacitance (farad, F), E = energy (joule). One farad is huge, so we use µF (10⁻⁶ F), nF (10⁻⁹ F) and pF (10⁻¹² F).</p>
<h3>Reading and choosing</h3><p>• Ceramic code: 2 digits + number of zeros, in pF. 104 = 10 × 10⁴ pF = 100 nF.<br>• Electrolytic is <b>polarized</b>. The stripe marks −. Connected backwards it can swell or burst.<br>• Voltage rating at least <b>1.5 ×</b> the highest voltage it will see (on AC, use the peak).</p>
<h3>Series and parallel (the opposite of resistors)</h3>
<div class="f">Parallel: C = C1 + C2 &nbsp;&nbsp; Series: C = C1 × C2 / (C1 + C2)</div>
<div class="ex"><b class="t">Example</b>1000 µF charged to 12 V.<br>Q = 0.001 × 12 = 0.012 C<br>E = ½ × 0.001 × 12² = <b>0.072 J</b></div>
<p>In series, the smaller capacitor takes the bigger share of the voltage:</p>
<div data-w="capsp"></div>
<p><b>Safety:</b> large capacitors stay charged after the power is off. The DC bus of a VFD or a power supply can hold a dangerous voltage for minutes. Wait the time printed on the label, then measure before you touch.</p>`,
my:`<p>Capacitor ဆိုတာ insulator တစ်ခုခြားထားတဲ့ သတ္တုပြား နှစ်ချပ်ပါ။ <b>လျှပ်စစ်ဓာတ်ကို သိုလှောင်</b> တယ်၊ အမြန်ဖြည့်ပြီး အမြန်ထုတ်လို့ရတဲ့ ရေကန်သေးသေးလေးလိုပါပဲ။</p>
<div data-fig="caps"></div>
<div class="f">Q = C × V &nbsp;&nbsp; E = ½ × C × V²</div>
<p>Q = ဓာတ်ပမာဏ (coulomb)၊ C = capacitance (farad, F)၊ E = စွမ်းအင် (joule)။ 1 F က အရမ်းကြီးလို့ µF (10⁻⁶ F)၊ nF (10⁻⁹ F)၊ pF (10⁻¹² F) ကို သုံးကြတယ်။</p>
<h3>ဖတ်နည်းနဲ့ ရွေးနည်း</h3><p>• Ceramic ကုဒ်: ဂဏန်း ၂ လုံး + သုည အရေအတွက်၊ pF နဲ့။ 104 = 10 × 10⁴ pF = 100 nF။<br>• Electrolytic မှာ <b>polarity ရှိတယ်</b>။ အစင်းက − ဘက်ကို ပြတယ်။ ပြောင်းပြန်ဆက်ရင် ဖောင်းလာမယ်၊ ပေါက်ကွဲနိုင်တယ်။<br>• Voltage rating က ခံရမယ့် အမြင့်ဆုံးဗို့အားရဲ့ အနည်းဆုံး <b>၁.၅ ဆ</b> ရှိရမယ် (AC ဆိုရင် peak ကိုယူ)။</p>
<h3>Series နဲ့ parallel (resistor နဲ့ ပြောင်းပြန်)</h3>
<div class="f">Parallel: C = C1 + C2 &nbsp;&nbsp; Series: C = C1 × C2 / (C1 + C2)</div>
<div class="ex"><b class="t">ဥပမာ</b>1000 µF ကို 12 V အထိ အားသွင်းထားတယ်။<br>Q = 0.001 × 12 = 0.012 C<br>E = ½ × 0.001 × 12² = <b>0.072 J</b></div>
<p>Series ဆက်ရင် capacitor အငယ်က ဗို့အား ပိုများများ ခံရတယ်။</p>
<div data-w="capsp"></div>
<p><b>ဘေးကင်းရေး:</b> Capacitor ကြီးတွေက ပါဝါပိတ်ပြီးတာတောင် အားကျန်နေတယ်။ VFD ဒါမှမဟုတ် power supply ရဲ့ DC bus မှာ အန္တရာယ်ရှိတဲ့ ဗို့အား မိနစ်နဲ့ချီ ကျန်နိုင်တယ်။ Label မှာရေးထားတဲ့ အချိန်စောင့်ပြီး မထိခင် မီတာနဲ့ တိုင်းပါ။</p>`}},

{id:'rc',t:{en:'RC time constant',my:'RC Time Constant'},b:{
en:`<p>A capacitor charging through a resistor does not fill instantly. The speed is set by the <b>time constant τ</b> (tau).</p>
<div class="f">τ = R × C</div>
<div class="f">Charging: V<sub>C</sub> = V × (1 − e<sup>−t/τ</sup>) &nbsp;&nbsp; Discharging: V<sub>C</sub> = V × e<sup>−t/τ</sup></div>
<table><tr><th>Time</th><th>Charging</th><th>Discharging</th></tr>
<tr><td>1τ</td><td>63%</td><td>37%</td></tr><tr><td>2τ</td><td>86%</td><td>14%</td></tr>
<tr><td>3τ</td><td>95%</td><td>5%</td></tr><tr><td>5τ</td><td>99%</td><td>1%</td></tr></table>
<p>After about <b>5τ</b> the capacitor counts as full (or empty). This is how reset delays, button debouncing and RC filters work.</p>
<div class="ex"><b class="t">Example</b>R = 10 kΩ, C = 100 µF, V = 5 V.<br>τ = 10 000 × 0.0001 = <b>1 s</b><br>After 1 s: 0.632 × 5 = <b>3.16 V</b>. Full after about <b>5 s</b>.</div>
<p>Move the orange dot with the t / τ slider to read the voltage at any time:</p>
<div data-w="rcw"></div>`,
my:`<p>Resistor ကနေတစ်ဆင့် အားသွင်းတဲ့ capacitor က ချက်ချင်း မပြည့်ဘူး။ မြန်နှုန်းကို <b>time constant τ</b> (tau) က သတ်မှတ်တယ်။</p>
<div class="f">τ = R × C</div>
<div class="f">အားသွင်း: V<sub>C</sub> = V × (1 − e<sup>−t/τ</sup>) &nbsp;&nbsp; အားထုတ်: V<sub>C</sub> = V × e<sup>−t/τ</sup></div>
<table><tr><th>အချိန်</th><th>အားသွင်း</th><th>အားထုတ်</th></tr>
<tr><td>1τ</td><td>63%</td><td>37%</td></tr><tr><td>2τ</td><td>86%</td><td>14%</td></tr>
<tr><td>3τ</td><td>95%</td><td>5%</td></tr><tr><td>5τ</td><td>99%</td><td>1%</td></tr></table>
<p><b>5τ</b> လောက်ကြာရင် ပြည့်ပြီ (ဒါမှမဟုတ် ကုန်ပြီ) လို့ သတ်မှတ်တယ်။ Reset delay၊ ခလုတ် debounce၊ RC filter တွေ ဒီနည်းနဲ့ အလုပ်လုပ်တာပါ။</p>
<div class="ex"><b class="t">ဥပမာ</b>R = 10 kΩ, C = 100 µF, V = 5 V။<br>τ = 10 000 × 0.0001 = <b>1 s</b><br>1 s ကြာရင်: 0.632 × 5 = <b>3.16 V</b>။ <b>5 s</b> လောက်မှာ ပြည့်တယ်။</div>
<p>t / τ slider နဲ့ လိမ္မော်ရောင်အစက်ကို ရွှေ့ပြီး အချိန်တိုင်းမှာ ဗို့အားကို ဖတ်ကြည့်ပါ။</p>
<div data-w="rcw"></div>`}},

{id:'ind',t:{en:'Inductors and RL circuits',my:'Inductor နဲ့ RL Circuit'},b:{
en:`<p>An inductor is a coil of wire. Current through it builds a <b>magnetic field</b> that stores energy. It resists any <b>change</b> in current.</p>
<div data-fig="inds"></div>
<div class="f">V = L × ΔI / Δt &nbsp;&nbsp; E = ½ × L × I²</div>
<p>L = inductance in henry (H); mH and µH are common. A fast change in current (big ΔI / Δt) makes a big voltage.</p>
<h3>RL time constant</h3>
<div class="f">τ = L / R &nbsp;&nbsp; I = (V / R) × (1 − e<sup>−t/τ</sup>)</div>
<p>The current rises the same way a capacitor's voltage does: 63% at 1τ, full after about 5τ.</p>
<div class="ex"><b class="t">Example</b>L = 100 mH, R = 10 Ω, V = 12 V.<br>τ = 0.1 / 10 = <b>10 ms</b>, final I = 12 / 10 = <b>1.2 A</b><br>E = ½ × 0.1 × 1.2² = <b>0.072 J</b></div>
<div data-w="rlw"></div>
<h3>The switch-off spike</h3><p>When a transistor or contact turns a coil off, the current is forced to drop almost instantly, so V = L × ΔI / Δt becomes very large. This spike kills transistors and burns contacts. Put a <b>flyback diode</b> across every DC relay, solenoid and contactor coil (cathode to +). It gives the current a path to fade away safely.</p>`,
my:`<p>Inductor ဆိုတာ ကြိုးကို ကွိုင်လိပ်ထားတာပါ။ ဖြတ်စီးတဲ့ လျှပ်စီးကြောင်းက <b>သံလိုက်စက်ကွင်း</b> ဖြစ်စေပြီး စွမ်းအင် သိုလှောင်တယ်။ လျှပ်စီးကြောင်း <b>ပြောင်းလဲတာ</b> ကို ဆန့်ကျင်တယ်။</p>
<div data-fig="inds"></div>
<div class="f">V = L × ΔI / Δt &nbsp;&nbsp; E = ½ × L × I²</div>
<p>L = inductance၊ henry (H) နဲ့ တိုင်းတယ်၊ mH နဲ့ µH ကို အများသုံးတယ်။ လျှပ်စီးကြောင်း မြန်မြန်ပြောင်းရင် (ΔI / Δt ကြီးရင်) ဗို့အား အများကြီး ထွက်တယ်။</p>
<h3>RL time constant</h3>
<div class="f">τ = L / R &nbsp;&nbsp; I = (V / R) × (1 − e<sup>−t/τ</sup>)</div>
<p>လျှပ်စီးကြောင်းက capacitor ဗို့အား တက်သလိုပဲ တက်တယ်: 1τ မှာ 63%၊ 5τ လောက်မှာ ပြည့်တယ်။</p>
<div class="ex"><b class="t">ဥပမာ</b>L = 100 mH, R = 10 Ω, V = 12 V။<br>τ = 0.1 / 10 = <b>10 ms</b>, နောက်ဆုံး I = 12 / 10 = <b>1.2 A</b><br>E = ½ × 0.1 × 1.2² = <b>0.072 J</b></div>
<div data-w="rlw"></div>
<h3>ပိတ်လိုက်ချိန် spike</h3><p>Transistor ဒါမှမဟုတ် contact က ကွိုင်ကို ပိတ်လိုက်ရင် လျှပ်စီးကြောင်းက ချက်ချင်းနီးပါး ကျရတာမို့ V = L × ΔI / Δt က အရမ်းကြီးသွားတယ်။ ဒီ spike က transistor ကို ပျက်စေပြီး contact ကို မီးလောင်စေတယ်။ DC relay၊ solenoid၊ contactor ကွိုင်တိုင်းမှာ <b>flyback diode</b> ကို ဖြတ်ဆက်ပါ (cathode ကို + ဘက်)။ လျှပ်စီးကြောင်း ဘေးကင်းစွာ လျော့ကျသွားဖို့ လမ်းပေးတာပါ။</p>`}},

{id:'imp',t:{en:'Reactance and impedance',my:'Reactance နဲ့ Impedance'},b:{
en:`<p>Capacitors and inductors also oppose AC, but how much depends on the <b>frequency</b>. This opposition is called <b>reactance X</b>, measured in ohms.</p>
<div class="f">X<sub>L</sub> = 2π f L &nbsp;&nbsp; X<sub>C</sub> = 1 / (2π f C)</div>
<table><tr><th>Part</th><th>DC (f = 0)</th><th>High f</th><th>Current vs voltage</th></tr>
<tr><td>R</td><td>R</td><td>R</td><td>In phase</td></tr>
<tr><td>L</td><td>≈ short</td><td>Blocks</td><td>Lags by 90°</td></tr>
<tr><td>C</td><td>Open (blocks)</td><td>≈ short</td><td>Leads by 90°</td></tr></table>
<p>Memory trick: <b>ELI the ICE man</b>. In L, voltage (E) comes before current (I). In C, current comes before voltage.</p>
<h3>Impedance</h3><p>Resistance and reactance together make the <b>impedance Z</b>. They are 90° apart, so they add like the sides of a right triangle.</p>
<div class="f">Z = √(R² + X²) &nbsp;&nbsp; I = V / Z</div>
<div class="ex"><b class="t">Example</b>At 50 Hz, 100 µF: X<sub>C</sub> = 1 / (2π × 50 × 0.0001) = <b>31.8 Ω</b><br>At 50 Hz, 100 mH: X<sub>L</sub> = 2π × 50 × 0.1 = <b>31.4 Ω</b><br>40 Ω in series with that 100 mH: Z = √(40² + 31.4²) = <b>50.9 Ω</b></div>
<p>Pick a part and change the frequency. The current is drawn scaled to fit, so watch its shift, not its height:</p>
<div data-w="xw"></div>`,
my:`<p>Capacitor နဲ့ inductor တွေကလည်း AC ကို ဆန့်ကျင်တယ်၊ ဒါပေမဲ့ ဘယ်လောက်ဆန့်ကျင်မလဲက <b>frequency</b> ပေါ်မူတည်တယ်။ ဒီဆန့်ကျင်မှုကို <b>reactance X</b> လို့ခေါ်ပြီး ohm နဲ့ တိုင်းတယ်။</p>
<div class="f">X<sub>L</sub> = 2π f L &nbsp;&nbsp; X<sub>C</sub> = 1 / (2π f C)</div>
<table><tr><th>ပစ္စည်း</th><th>DC (f = 0)</th><th>f မြင့်</th><th>လျှပ်စီးကြောင်း နဲ့ ဗို့အား</th></tr>
<tr><td>R</td><td>R</td><td>R</td><td>Phase တူ</td></tr>
<tr><td>L</td><td>≈ short</td><td>ပိတ်ဆို့</td><td>90° နောက်ကျ</td></tr>
<tr><td>C</td><td>Open (ပိတ်ဆို့)</td><td>≈ short</td><td>90° ရှေ့ရောက်</td></tr></table>
<p>မှတ်နည်း: <b>ELI the ICE man</b>။ L မှာ ဗို့အား (E) က လျှပ်စီးကြောင်း (I) ထက် အရင်လာတယ်။ C မှာ လျှပ်စီးကြောင်းက ဗို့အားထက် အရင်လာတယ်။</p>
<h3>Impedance</h3><p>Resistance နဲ့ reactance ပေါင်းရင် <b>impedance Z</b> ရတယ်။ နှစ်ခုက 90° ကွာလို့ ထောင့်မှန်တြိဂံရဲ့ အနားတွေလို ပေါင်းရတယ်။</p>
<div class="f">Z = √(R² + X²) &nbsp;&nbsp; I = V / Z</div>
<div class="ex"><b class="t">ဥပမာ</b>50 Hz မှာ 100 µF: X<sub>C</sub> = 1 / (2π × 50 × 0.0001) = <b>31.8 Ω</b><br>50 Hz မှာ 100 mH: X<sub>L</sub> = 2π × 50 × 0.1 = <b>31.4 Ω</b><br>အဲဒီ 100 mH နဲ့ 40 Ω series: Z = √(40² + 31.4²) = <b>50.9 Ω</b></div>
<p>ပစ္စည်းရွေးပြီး frequency ကို ပြောင်းကြည့်ပါ။ လျှပ်စီးကြောင်းလှိုင်းကို အရွယ်ညှိဆွဲထားလို့ အမြင့်ကို မကြည့်ဘဲ ရွေ့သွားတာကို ကြည့်ပါ။</p>
<div data-w="xw"></div>`}},

{id:'rlc',t:{en:'RLC resonance',my:'RLC Resonance'},b:{
en:`<p>X<sub>L</sub> rises with frequency and X<sub>C</sub> falls. At one frequency they are equal and cancel each other: <b>resonance</b>.</p>
<div class="f">f<sub>0</sub> = 1 / (2π √(L × C))</div>
<div data-fig="rlcs"></div>
<p>• <b>Series RLC</b> at f<sub>0</sub>: Z = R only, so the current is <b>maximum</b>.<br>• <b>Parallel LC</b> at f<sub>0</sub>: the impedance is <b>maximum</b>, so it blocks that frequency.</p>
<h3>Sharpness: the Q factor</h3>
<div class="f">Q = (1 / R) × √(L / C) &nbsp;&nbsp; Bandwidth = f<sub>0</sub> / Q</div>
<p>A small R gives a high Q: a narrow, sharp peak. A large R gives a wide, flat one.</p>
<div class="ex"><b class="t">Example</b>L = 10 mH, C = 100 nF, R = 10 Ω.<br>f<sub>0</sub> = 1 / (2π × √(0.01 × 0.0000001)) = <b>5.03 kHz</b><br>Q = (1 / 10) × √(0.01 / 0.0000001) = <b>31.6</b>, bandwidth = 5033 / 31.6 = <b>159 Hz</b></div>
<p>Series RLC on 1 V. The graph shows current as a share of its maximum:</p>
<div data-w="rlcw"></div>`,
my:`<p>Frequency တက်ရင် X<sub>L</sub> တက်ပြီး X<sub>C</sub> ကျတယ်။ Frequency တစ်ခုမှာ နှစ်ခုညီပြီး အချင်းချင်း ချေဖျက်သွားတယ်: ဒါကို <b>resonance</b> လို့ခေါ်တယ်။</p>
<div class="f">f<sub>0</sub> = 1 / (2π √(L × C))</div>
<div data-fig="rlcs"></div>
<p>• <b>Series RLC</b> က f<sub>0</sub> မှာ: Z = R ပဲကျန်လို့ လျှပ်စီးကြောင်း <b>အများဆုံး</b>။<br>• <b>Parallel LC</b> က f<sub>0</sub> မှာ: impedance <b>အများဆုံး</b> ဖြစ်လို့ အဲဒီ frequency ကို ပိတ်ဆို့တယ်။</p>
<h3>ချွန်ထက်မှု: Q factor</h3>
<div class="f">Q = (1 / R) × √(L / C) &nbsp;&nbsp; Bandwidth = f<sub>0</sub> / Q</div>
<p>R ငယ်ရင် Q မြင့်တယ်: peak က ကျဉ်းပြီး ချွန်တယ်။ R ကြီးရင် ကျယ်ပြီး ပြားတယ်။</p>
<div class="ex"><b class="t">ဥပမာ</b>L = 10 mH, C = 100 nF, R = 10 Ω။<br>f<sub>0</sub> = 1 / (2π × √(0.01 × 0.0000001)) = <b>5.03 kHz</b><br>Q = (1 / 10) × √(0.01 / 0.0000001) = <b>31.6</b>, bandwidth = 5033 / 31.6 = <b>159 Hz</b></div>
<p>1 V ပေးထားတဲ့ series RLC ပါ။ Graph က လျှပ်စီးကြောင်းကို အများဆုံးတန်ဖိုးရဲ့ အချိုးအနေနဲ့ ပြတယ်။</p>
<div data-w="rlcw"></div>`}},

{id:'xfmr',t:{en:'Transformers',my:'Transformer'},b:{
en:`<p>A transformer is two coils on one iron core. AC in the primary makes a changing magnetic field, which induces a voltage in the secondary. The two sides are <b>not connected by wire</b> (galvanic isolation).</p>
<div data-fig="xfmr"></div>
<div class="f">V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> &nbsp;&nbsp; I<sub>s</sub> / I<sub>p</sub> = N<sub>p</sub> / N<sub>s</sub></div>
<p>In an ideal transformer, power in = power out: V<sub>p</sub> × I<sub>p</sub> = V<sub>s</sub> × I<sub>s</sub>. Fewer secondary turns means step-down: lower voltage, higher current. Size is given in <b>VA</b>.</p>
<div class="ex"><b class="t">Example</b>230 V primary with 1150 turns, secondary with 60 turns.<br>V<sub>s</sub> = 230 × 60 / 1150 = <b>12 V</b><br>With a 12 Ω load: I<sub>s</sub> = 1 A, P = 12 VA, I<sub>p</sub> = 12 / 230 = <b>52 mA</b></div>
<p><b>AC only.</b> On DC the field does not change, so there is no output, and the primary acts like a plain piece of wire: it draws a huge current and burns.</p>
<div data-w="xfw"></div>
<p><b>Safety:</b> the primary is at mains voltage, which can kill. Wire transformers only under the supervision of a qualified person and follow your local electrical regulations. Isolation only protects you if the transformer is rated and installed as an isolating transformer.</p>`,
my:`<p>Transformer ဆိုတာ သံ core တစ်ခုပေါ်မှာ ကွိုင်နှစ်ခု ပတ်ထားတာပါ။ Primary ထဲက AC က ပြောင်းလဲနေတဲ့ သံလိုက်စက်ကွင်းကို ဖြစ်စေပြီး secondary မှာ ဗို့အား ထွက်လာစေတယ်။ ဘက်နှစ်ဖက်ကို <b>ကြိုးနဲ့ မဆက်ထားဘူး</b> (galvanic isolation)။</p>
<div data-fig="xfmr"></div>
<div class="f">V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> &nbsp;&nbsp; I<sub>s</sub> / I<sub>p</sub> = N<sub>p</sub> / N<sub>s</sub></div>
<p>အကောင်းဆုံး transformer မှာ ဝင်ပါဝါ = ထွက်ပါဝါ: V<sub>p</sub> × I<sub>p</sub> = V<sub>s</sub> × I<sub>s</sub>။ Secondary အပတ်နည်းရင် step-down: ဗို့အားနည်း၊ လျှပ်စီးကြောင်းများ။ အရွယ်အစားကို <b>VA</b> နဲ့ ပြောတယ်။</p>
<div class="ex"><b class="t">ဥပမာ</b>230 V primary က အပတ် 1150၊ secondary က အပတ် 60။<br>V<sub>s</sub> = 230 × 60 / 1150 = <b>12 V</b><br>12 Ω load ဆက်ရင်: I<sub>s</sub> = 1 A, P = 12 VA, I<sub>p</sub> = 12 / 230 = <b>52 mA</b></div>
<p><b>AC မှာပဲ အလုပ်လုပ်တယ်။</b> DC မှာ စက်ကွင်း မပြောင်းလို့ output မထွက်ဘူး၊ primary က ရိုးရိုးကြိုးတစ်ချောင်းလို ဖြစ်သွားပြီး လျှပ်စီးကြောင်း အများကြီးစားကာ မီးလောင်တယ်။</p>
<div data-w="xfw"></div>
<p><b>ဘေးကင်းရေး:</b> Primary က မီးလိုင်းဗို့အားဖြစ်လို့ အသက်အန္တရာယ် ရှိတယ်။ Transformer ဆက်တာကို ကျွမ်းကျင်သူ ကြီးကြပ်မှုအောက်မှာပဲ လုပ်ပြီး ဒေသတွင်း လျှပ်စစ်စည်းမျဉ်းတွေကို လိုက်နာပါ။ Isolating transformer အဖြစ် rating ရှိပြီး မှန်မှန်တပ်ဆင်ထားမှသာ isolation က ကာကွယ်ပေးတယ်။</p>`}},

{id:'relay',t:{en:'Switches and relays',my:'Switch နဲ့ Relay'},b:{
en:`<p><b>Switches</b> are named by poles (separate circuits) and throws (positions). <b>NO</b> = normally open, <b>NC</b> = normally closed, <b>COM</b> = common.</p>
<table><tr><th>Name</th><th>Meaning</th></tr>
<tr><td>SPST</td><td>1 circuit, on or off</td></tr>
<tr><td>SPDT</td><td>1 circuit, COM goes to NO or to NC</td></tr>
<tr><td>DPDT</td><td>2 SPDT switches that move together</td></tr></table>
<h3>Relay</h3><p>A relay is a switch moved by an electromagnet. A small coil current controls a big load, and the two circuits stay isolated.</p>
<div data-fig="rly"></div>
<div class="f">I<sub>coil</sub> = V<sub>coil</sub> / R<sub>coil</sub></div>
<div class="ex"><b class="t">Example</b>5 V relay with a 70 Ω coil.<br>I = 5 / 70 = <b>71 mA</b>. That is far too much for an ESP32 or Arduino pin, so drive the coil through a transistor with a flyback diode, or use a ready-made relay module.</div>
<p>Contact ratings differ for AC and DC, for example 10 A 250 VAC but only 10 A 30 VDC, because a DC arc does not stop by itself.</p>
<p>A relay switches on at its <b>pull-in</b> voltage but only releases at a much lower <b>drop-out</b> voltage. Typical for a 12 V relay: pull-in at most 9 V (75%), drop-out at least 1.2 V (10%). Slide the coil voltage up, then back down:</p>
<div data-w="rlyw"></div>`,
my:`<p><b>Switch</b> တွေကို pole (သီးခြား circuit အရေအတွက်) နဲ့ throw (အနေအထား အရေအတွက်) နဲ့ နာမည်ပေးတယ်။ <b>NO</b> = ပုံမှန်ဖွင့် (normally open)၊ <b>NC</b> = ပုံမှန်ပိတ် (normally closed)၊ <b>COM</b> = common။</p>
<table><tr><th>နာမည်</th><th>အဓိပ္ပာယ်</th></tr>
<tr><td>SPST</td><td>Circuit ၁ ခု၊ ဖွင့် ဒါမှမဟုတ် ပိတ်</td></tr>
<tr><td>SPDT</td><td>Circuit ၁ ခု၊ COM က NO ဒါမှမဟုတ် NC ကို သွားဆက်</td></tr>
<tr><td>DPDT</td><td>အတူတူ ရွှေ့တဲ့ SPDT ၂ ခု</td></tr></table>
<h3>Relay</h3><p>Relay ဆိုတာ လျှပ်စစ်သံလိုက်က ရွှေ့ပေးတဲ့ switch ပါ။ ကွိုင်ထဲက လျှပ်စီးကြောင်း နည်းနည်းနဲ့ load ကြီးကြီးကို ထိန်းနိုင်ပြီး circuit နှစ်ခုက သီးခြားစီ ရှိနေတယ်။</p>
<div data-fig="rly"></div>
<div class="f">I<sub>coil</sub> = V<sub>coil</sub> / R<sub>coil</sub></div>
<div class="ex"><b class="t">ဥပမာ</b>70 Ω ကွိုင်ပါတဲ့ 5 V relay။<br>I = 5 / 70 = <b>71 mA</b>။ ESP32 ဒါမှမဟုတ် Arduino pin အတွက် အရမ်းများတယ်။ ဒါကြောင့် ကွိုင်ကို flyback diode ပါတဲ့ transistor နဲ့ မောင်းပါ၊ ဒါမှမဟုတ် အသင့်လုပ်ထားတဲ့ relay module သုံးပါ။</div>
<p>Contact rating က AC နဲ့ DC မတူဘူး၊ ဥပမာ 10 A 250 VAC ဖြစ်ပေမဲ့ 10 A 30 VDC ပဲ ရတယ်။ DC မီးပွား (arc) က သူ့အလိုလို မငြိမ်းလို့ပါ။</p>
<p>Relay က <b>pull-in</b> ဗို့အားမှာ ဖွင့်ပေမဲ့ အများကြီး နိမ့်တဲ့ <b>drop-out</b> ဗို့အားမှပဲ ပြန်လွှတ်တယ်။ 12 V relay ပုံမှန်တန်ဖိုး: pull-in အများဆုံး 9 V (75%)၊ drop-out အနည်းဆုံး 1.2 V (10%)။ ကွိုင်ဗို့အားကို တင်ကြည့်ပြီး ပြန်ချကြည့်ပါ။</p>
<div data-w="rlyw"></div>`}},

{id:'prot',t:{en:'Fuses and circuit breakers',my:'Fuse နဲ့ Circuit Breaker'},b:{
en:`<p>Too much current overheats wires and starts fires. A fuse or breaker is a deliberate weak point that disconnects first.</p>
<div data-fig="prot"></div>
<h3>Fuse</h3><p>A thin wire that melts. <b>F</b> = fast (electronics), <b>T</b> = time-delay, slow (motors, transformers, anything with an inrush). Replace a blown fuse with the same current, voltage and type, never a bigger one.</p>
<h3>Miniature circuit breaker (MCB)</h3><p>It has two trip parts: a <b>thermal</b> part for overload (slow) and a <b>magnetic</b> part for short circuits (instant). It can be reset. The curve letter tells how big a surge it accepts before tripping instantly:</p>
<table><tr><th>Curve</th><th>Instant trip</th><th>Use</th></tr>
<tr><td>B</td><td>3–5 × I<sub>n</sub></td><td>Lighting, sockets, resistive loads</td></tr>
<tr><td>C</td><td>5–10 × I<sub>n</sub></td><td>Motors, transformers, general</td></tr>
<tr><td>D</td><td>10–20 × I<sub>n</sub></td><td>Very high inrush</td></tr></table>
<h3>RCD (residual current device)</h3><p>It compares the current in live and neutral. If they differ by 30 mA (current leaking through a person or to earth), it trips. It protects people, not cables. An <b>RCBO</b> is an RCD and an MCB in one.</p>
<div class="f">I<sub>load</sub> ≤ I<sub>n</sub> (breaker) ≤ cable rating</div>
<div class="ex"><b class="t">Example</b>2000 W heater on 230 V, running for hours.<br>I = 2000 / 230 = 8.7 A. A common rule for continuous loads is × 1.25: 8.7 × 1.25 = 10.9 A → <b>16 A</b> breaker.<br>The cable must be rated for at least 16 A.</div>
<p>The breaker protects the <b>cable</b>, so the cable must carry at least the breaker's current. Try a motor: set the start surge to 6 and compare curves B and C:</p>
<div data-w="brk"></div>
<p><b>Safety:</b> work on distribution boards only with the supply isolated and locked off, under the supervision of a qualified electrician, following your local electrical regulations. Cable sizes depend on the installation method and the local code.</p>`,
my:`<p>လျှပ်စီးကြောင်း အရမ်းများရင် ကြိုးတွေ ပူပြီး မီးလောင်တယ်။ Fuse ဒါမှမဟုတ် breaker ဆိုတာ အရင်ဆုံး ဖြတ်တောက်ဖို့ တမင်ထည့်ထားတဲ့ အားနည်းချက်ပါ။</p>
<div data-fig="prot"></div>
<h3>Fuse</h3><p>အရည်ပျော်သွားမယ့် ကြိုးပါးလေးပါ။ <b>F</b> = မြန် (electronics)၊ <b>T</b> = time-delay၊ နှေး (မော်တာ၊ transformer၊ စဖွင့်ချိန် လျှပ်စီးများတဲ့အရာ)။ ပြတ်သွားရင် current၊ voltage၊ အမျိုးအစား တူတာနဲ့ပဲ လဲပါ၊ ပိုကြီးတာ ဘယ်တော့မှ မထည့်ပါနဲ့။</p>
<h3>Miniature circuit breaker (MCB)</h3><p>Trip လုပ်တဲ့ အပိုင်း နှစ်ခုပါတယ်: load ပိုတာအတွက် <b>thermal</b> အပိုင်း (နှေး) နဲ့ short circuit အတွက် <b>magnetic</b> အပိုင်း (ချက်ချင်း)။ ပြန် reset လုပ်လို့ရတယ်။ Curve စာလုံးက ချက်ချင်း trip မဖြစ်ခင် surge ဘယ်လောက်ခံနိုင်လဲ ပြတယ်။</p>
<table><tr><th>Curve</th><th>ချက်ချင်း trip</th><th>သုံးတဲ့နေရာ</th></tr>
<tr><td>B</td><td>3–5 × I<sub>n</sub></td><td>မီး၊ ပလပ်ပေါက်၊ resistive load</td></tr>
<tr><td>C</td><td>5–10 × I<sub>n</sub></td><td>မော်တာ၊ transformer၊ အထွေထွေ</td></tr>
<tr><td>D</td><td>10–20 × I<sub>n</sub></td><td>စဖွင့်ချိန် လျှပ်စီး အရမ်းများတာ</td></tr></table>
<h3>RCD (residual current device)</h3><p>Live နဲ့ neutral ထဲက လျှပ်စီးကြောင်းကို နှိုင်းယှဉ်တယ်။ 30 mA ကွာရင် (လူကိုဖြတ်ပြီး ဒါမှမဟုတ် မြေကို ယိုစီးနေရင်) trip ဖြစ်တယ်။ လူကို ကာကွယ်တာ၊ ကြိုးကို မဟုတ်ဘူး။ <b>RCBO</b> ဆိုတာ RCD နဲ့ MCB ပေါင်းထားတာ။</p>
<div class="f">I<sub>load</sub> ≤ I<sub>n</sub> (breaker) ≤ ကြိုး rating</div>
<div class="ex"><b class="t">ဥပမာ</b>230 V မှာ နာရီပေါင်းများစွာ ဖွင့်ထားမယ့် 2000 W အပူပေးကိရိယာ။<br>I = 2000 / 230 = 8.7 A။ အချိန်ကြာကြာ ဖွင့်ထားတဲ့ load အတွက် × 1.25 လုပ်လေ့ရှိတယ်: 8.7 × 1.25 = 10.9 A → <b>16 A</b> breaker။<br>ကြိုးက အနည်းဆုံး 16 A ခံနိုင်ရမယ်။</div>
<p>Breaker က <b>ကြိုး</b> ကို ကာကွယ်တာမို့ ကြိုးက breaker ရဲ့ current ကို အနည်းဆုံး ခံနိုင်ရမယ်။ မော်တာတစ်လုံး စမ်းကြည့်ပါ: start surge ကို 6 ထားပြီး curve B နဲ့ C ကို နှိုင်းယှဉ်ပါ။</p>
<div data-w="brk"></div>
<p><b>ဘေးကင်းရေး:</b> Distribution board ကို ပါဝါဖြတ်ပြီး lock-off လုပ်ထားမှပဲ ကျွမ်းကျင်တဲ့ လျှပ်စစ်ပညာရှင် ကြီးကြပ်မှုအောက်မှာ ဒေသတွင်း လျှပ်စစ်စည်းမျဉ်းအတိုင်း လုပ်ပါ။ ကြိုးအရွယ်က တပ်ဆင်ပုံနဲ့ ဒေသတွင်း code ပေါ်မူတည်တယ်။</p>`}}
],{
/* notes: key points and where it is used */
rtype:{
en:{k:['P = V × I = I² × R = V² / R. Choose a rating at least 2 × the calculated power.','Metal film for accuracy, wirewound for power, SMD size sets the power (0805 ≈ 0.125 W).','A hot resistor drifts in value. Leave space around power resistors for air flow.'],
 u:['LED indicator resistors on 24 V PLC panels','Current shunt resistors in meters and BMS boards','VFD brake resistors that burn off motor energy','Pull-up and pull-down resistors on MCU inputs']},
my:{k:['P = V × I = I² × R = V² / R။ တွက်ရတဲ့ ပါဝါရဲ့ အနည်းဆုံး ၂ ဆ rating ကို ရွေးပါ။','တိကျဖို့ metal film၊ ပါဝါအတွက် wirewound၊ SMD မှာ အရွယ်က ပါဝါကို သတ်မှတ်တယ် (0805 ≈ 0.125 W)။','ပူနေတဲ့ resistor က တန်ဖိုး ပြောင်းတယ်။ ပါဝါ resistor ပတ်လည်မှာ လေဝင်ဖို့ နေရာချန်ပါ။'],
 u:['24 V PLC panel ပေါ်က LED indicator resistor','မီတာနဲ့ BMS ဘုတ်ထဲက current shunt resistor','မော်တာစွမ်းအင်ကို အပူအဖြစ် ဖြုန်းတဲ့ VFD brake resistor','MCU input တွေရဲ့ pull-up နဲ့ pull-down resistor']}},
cap:{
en:{k:['Q = C × V and E = ½ × C × V². Energy grows with the square of the voltage.','Electrolytics are polarized: stripe = −. Pick a voltage rating at least 1.5 × the working voltage.','Parallel capacitors add. In series the total is smaller than the smallest.'],
 u:['100 nF decoupling capacitor at every IC supply pin (ESP32, sensors)','Bulk capacitors after a rectifier to smooth DC','Run capacitors on single-phase motors and fans','DC bus capacitors in VFDs and 24 V power supplies']},
my:{k:['Q = C × V နဲ့ E = ½ × C × V²။ စွမ်းအင်က ဗို့အားရဲ့ နှစ်ထပ်ကိန်းနဲ့ တိုးတယ်။','Electrolytic မှာ polarity ရှိတယ်: အစင်း = −။ Voltage rating ကို အလုပ်လုပ်ဗို့အားရဲ့ အနည်းဆုံး ၁.၅ ဆ ရွေးပါ။','Parallel ဆိုရင် ပေါင်းရတယ်။ Series ဆိုရင် စုစုပေါင်းက အငယ်ဆုံးထက်တောင် ငယ်တယ်။'],
 u:['IC supply pin တိုင်းမှာ 100 nF decoupling capacitor (ESP32, sensor)','Rectifier နောက်မှာ DC ကို ချောမွေ့စေတဲ့ bulk capacitor','Single-phase မော်တာနဲ့ ပန်ကာရဲ့ run capacitor','VFD နဲ့ 24 V power supply ထဲက DC bus capacitor']}},
rc:{
en:{k:['τ = R × C. Units: Ω × F = seconds (kΩ × µF = ms).','63% after 1τ, about full after 5τ. Discharge falls to 37% after 1τ.','A bigger R or C means a slower circuit.'],
 u:['Power-on reset delay on an MCU EN or RESET pin','Button debouncing before a digital input','RC low-pass filter to turn PWM into a steady voltage','Filtering noise on analog sensor inputs']},
my:{k:['τ = R × C။ ယူနစ်: Ω × F = စက္ကန့် (kΩ × µF = ms)။','1τ မှာ 63%၊ 5τ လောက်မှာ ပြည့်တယ်။ အားထုတ်ရင် 1τ မှာ 37% ကျန်တယ်။','R ဒါမှမဟုတ် C ကြီးရင် circuit နှေးတယ်။'],
 u:['MCU EN ဒါမှမဟုတ် RESET pin မှာ power-on reset delay','Digital input မရောက်ခင် ခလုတ် debounce','PWM ကို တည်ငြိမ်တဲ့ ဗို့အားပြောင်းတဲ့ RC low-pass filter','Analog sensor input မှာ noise စစ်ထုတ်ခြင်း']}},
ind:{
en:{k:['An inductor resists changes in current. τ = L / R.','Energy E = ½ × L × I² is released when the current is switched off.','Always fit a flyback diode across DC coils (cathode to +).'],
 u:['Flyback diodes on relay, solenoid and contactor coils driven by PLC outputs','Power inductors in buck and boost converters','Ferrite chokes on cables against EMI','Motor and solenoid windings']},
my:{k:['Inductor က လျှပ်စီးကြောင်း ပြောင်းတာကို ဆန့်ကျင်တယ်။ τ = L / R။','လျှပ်စီးကြောင်း ဖြတ်လိုက်ရင် စွမ်းအင် E = ½ × L × I² ထွက်လာတယ်။','DC ကွိုင်တိုင်းမှာ flyback diode ကို အမြဲတပ်ပါ (cathode ကို + ဘက်)။'],
 u:['PLC output နဲ့ မောင်းတဲ့ relay၊ solenoid၊ contactor ကွိုင်မှာ flyback diode','Buck နဲ့ boost converter ထဲက power inductor','EMI ကာကွယ်ဖို့ ကြိုးပေါ်က ferrite choke','မော်တာနဲ့ solenoid winding']}},
imp:{
en:{k:['X<sub>L</sub> = 2π f L rises with f. X<sub>C</sub> = 1 / (2π f C) falls with f.','A capacitor blocks DC and passes high frequencies. An inductor does the opposite.','Z = √(R² + X²): add at right angles, not straight.'],
 u:['Bypass capacitors that short high-frequency noise to ground','Speaker crossovers and simple filters','Why an AC coil burns if connected to the same DC voltage','Power factor of motors (inductive loads)']},
my:{k:['X<sub>L</sub> = 2π f L က f နဲ့ တက်တယ်။ X<sub>C</sub> = 1 / (2π f C) က f နဲ့ ကျတယ်။','Capacitor က DC ကို ပိတ်ပြီး frequency မြင့်တာကို ဖြတ်ခွင့်ပေးတယ်။ Inductor က ပြောင်းပြန်။','Z = √(R² + X²): တိုက်ရိုက်မပေါင်းဘဲ ထောင့်မှန်ပုံစံ ပေါင်းပါ။'],
 u:['High-frequency noise ကို မြေကို short လုပ်ပေးတဲ့ bypass capacitor','စပီကာ crossover နဲ့ ရိုးရိုး filter','AC ကွိုင်ကို တူညီတဲ့ DC ဗို့အားနဲ့ ဆက်ရင် ဘာလို့ မီးလောင်လဲ','မော်တာ (inductive load) ရဲ့ power factor']}},
rlc:{
en:{k:['At f<sub>0</sub> = 1 / (2π √(LC)), X<sub>L</sub> = X<sub>C</sub> and they cancel.','Series RLC: minimum Z, maximum current. Parallel LC: maximum Z.','Q = (1/R) × √(L/C). High Q = sharp peak, bandwidth = f<sub>0</sub> / Q.'],
 u:['RFID and NFC antennas tuned to 13.56 MHz','Antenna matching for LoRa and WiFi modules','Wireless phone chargers (Qi)','Power factor capacitor banks, which need detuning reactors to avoid resonance with harmonics']},
my:{k:['f<sub>0</sub> = 1 / (2π √(LC)) မှာ X<sub>L</sub> = X<sub>C</sub> ဖြစ်ပြီး ချေဖျက်သွားတယ်။','Series RLC: Z အနည်းဆုံး၊ လျှပ်စီးကြောင်း အများဆုံး။ Parallel LC: Z အများဆုံး။','Q = (1/R) × √(L/C)။ Q မြင့် = peak ချွန်၊ bandwidth = f<sub>0</sub> / Q။'],
 u:['13.56 MHz ကို ချိန်ထားတဲ့ RFID နဲ့ NFC antenna','LoRa နဲ့ WiFi module ရဲ့ antenna matching','ကြိုးမဲ့ ဖုန်းအားသွင်းစက် (Qi)','Harmonic နဲ့ resonance မဖြစ်အောင် detuning reactor လိုတဲ့ power factor capacitor bank']}},
xfmr:{
en:{k:['V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>. Current changes the opposite way.','Works on AC only. DC on the primary burns it.','Rated in VA. With no load, the secondary reads a little above its label.'],
 u:['Control transformers in PLC and motor panels (400 V or 230 V to 24 VAC)','Current transformers (CT) for energy metering','Isolation transformers on test benches','Small ferrite transformers inside switching supplies and chargers']},
my:{k:['V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>။ လျှပ်စီးကြောင်းက ပြောင်းပြန် ပြောင်းတယ်။','AC မှာပဲ အလုပ်လုပ်တယ်။ Primary ကို DC ပေးရင် မီးလောင်တယ်။','VA နဲ့ rating ပေးတယ်။ Load မရှိရင် secondary က label ထက် နည်းနည်း ပိုပြတယ်။'],
 u:['PLC နဲ့ မော်တာ panel ထဲက control transformer (400 V ဒါမှမဟုတ် 230 V ကနေ 24 VAC)','စွမ်းအင်တိုင်းဖို့ current transformer (CT)','Test bench မှာ isolation transformer','Switching supply နဲ့ charger ထဲက ferrite transformer သေးသေး']}},
relay:{
en:{k:['COM goes to NC at rest and to NO when the coil is on.','Coil current = V / R. Most relays need more than an MCU pin can give: use a transistor and a flyback diode.','Check the contact rating for AC and DC separately. DC ratings are much lower at high voltage.'],
 u:['PLC relay output modules switching lamps, valves and contactors','ESP32 relay modules for pumps and lights','Emergency stop and safety circuits use NC contacts, so a broken wire means stop','Limit switches and push buttons on machines']},
my:{k:['ပုံမှန်အချိန် COM က NC နဲ့ ဆက်ထားပြီး ကွိုင်ဖွင့်ရင် NO နဲ့ ဆက်တယ်။','ကွိုင်လျှပ်စီးကြောင်း = V / R။ Relay အများစုက MCU pin ပေးနိုင်တာထက် ပိုလိုတယ်: transistor နဲ့ flyback diode သုံးပါ။','Contact rating ကို AC နဲ့ DC သီးခြားစီ စစ်ပါ။ ဗို့အားမြင့်ရင် DC rating က အများကြီး နိမ့်တယ်။'],
 u:['မီး၊ valve၊ contactor ကို ဖွင့်ပိတ်တဲ့ PLC relay output module','ရေစုပ်စက်နဲ့ မီးအတွက် ESP32 relay module','Emergency stop နဲ့ safety circuit က NC contact သုံးတယ်၊ ကြိုးပြတ်ရင် ရပ်သွားအောင်','စက်တွေပေါ်က limit switch နဲ့ push button']}},
prot:{
en:{k:['The breaker protects the cable: load current ≤ breaker rating ≤ cable rating.','MCB curve B, C or D sets how much start-up surge it tolerates.','An RCD (30 mA) protects people from shock; an MCB protects against overcurrent.'],
 u:['MCBs for each circuit in PLC and control panels','Fused terminals on 24 VDC PLC outputs and sensor supplies','30 mA RCDs on socket circuits','Resettable PTC fuses on USB ports and dev boards']},
my:{k:['Breaker က ကြိုးကို ကာကွယ်တယ်: load လျှပ်စီးကြောင်း ≤ breaker rating ≤ ကြိုး rating။','MCB curve B, C, D က စဖွင့်ချိန် surge ဘယ်လောက်ခံနိုင်လဲ သတ်မှတ်တယ်။','RCD (30 mA) က လူကို ဓာတ်လိုက်တာက ကာကွယ်တယ်၊ MCB က လျှပ်စီးကြောင်းပိုတာက ကာကွယ်တယ်။'],
 u:['PLC နဲ့ control panel ထဲက circuit တစ်ခုချင်းအတွက် MCB','24 VDC PLC output နဲ့ sensor supply မှာ fuse terminal','ပလပ်ပေါက် circuit မှာ 30 mA RCD','USB port နဲ့ dev board ပေါ်က resettable PTC fuse']}}
},{
/* practice: [level 0-2, question en, question my, answer en, answer my] */
rtype:[
[0,"5 V is across a 220 Ω resistor. What power does it dissipate, and is a 1/4 W resistor enough?","220 Ω resistor ပေါ်မှာ 5 V ကျတယ်။ ပါဝါ ဘယ်လောက်ဖြစ်လဲ၊ 1/4 W resistor လုံလောက်လား။","P = V² / R = 25 / 220 = 0.114 W<br>2 × 0.114 = 0.23 W, which is below 0.25 W.<br><b>Yes, 1/4 W is enough.</b>","P = V² / R = 25 / 220 = 0.114 W<br>2 × 0.114 = 0.23 W ဖြစ်လို့ 0.25 W အောက်မှာ ရှိတယ်။<br><b>လုံလောက်တယ်၊ 1/4 W သုံးလို့ရတယ်။</b>"],
[1,"0.1 A flows through a 47 Ω resistor. Which power rating do you choose?","47 Ω resistor ကို 0.1 A ဖြတ်စီးတယ်။ ပါဝါ rating ဘယ်လောက် ရွေးမလဲ။","P = I² × R = 0.1² × 47 = 0.47 W<br>2 × 0.47 = 0.94 W → <b>1 W</b>","P = I² × R = 0.1² × 47 = 0.47 W<br>2 × 0.47 = 0.94 W → <b>1 W</b>"],
[2,"A panel indicator LED (2 V, 20 mA) runs from 24 V DC. Find the series resistor and its power rating.","Panel indicator LED (2 V, 20 mA) ကို 24 V DC နဲ့ မောင်းတယ်။ Series resistor နဲ့ သူ့ရဲ့ ပါဝါ rating ကို ရှာပါ။","R = (24 − 2) / 0.02 = 22 / 0.02 = <b>1.1 kΩ</b><br>P = 22 × 0.02 = 0.44 W<br>2 × 0.44 = 0.88 W → <b>1 W</b> (a 1/2 W part would run too hot)","R = (24 − 2) / 0.02 = 22 / 0.02 = <b>1.1 kΩ</b><br>P = 22 × 0.02 = 0.44 W<br>2 × 0.44 = 0.88 W → <b>1 W</b> (1/2 W ဆိုရင် အရမ်းပူမယ်)"]],
cap:[
[0,"A ceramic capacitor is marked 473. What is its value?","Ceramic capacitor ပေါ်မှာ 473 လို့ ရေးထားတယ်။ တန်ဖိုး ဘယ်လောက်လဲ။","47 followed by 3 zeros, in pF: 47 000 pF = <b>47 nF</b>","47 နောက်မှာ သုည ၃ လုံး၊ pF နဲ့: 47 000 pF = <b>47 nF</b>"],
[1,"100 µF and 220 µF. Find the total in parallel and in series.","100 µF နဲ့ 220 µF ရှိတယ်။ Parallel နဲ့ series စုစုပေါင်း ရှာပါ။","Parallel: 100 + 220 = <b>320 µF</b><br>Series: 100 × 220 / 320 = <b>68.8 µF</b> (smaller than 100 µF)","Parallel: 100 + 220 = <b>320 µF</b><br>Series: 100 × 220 / 320 = <b>68.8 µF</b> (100 µF ထက်ငယ်တယ်)"],
[2,"A 4700 µF capacitor sits on a 24 V supply. How much energy does it store, and which standard voltage rating (25, 35, 50, 63 V) do you choose?","4700 µF capacitor ကို 24 V supply မှာ တပ်ထားတယ်။ စွမ်းအင် ဘယ်လောက် သိုလှောင်ထားလဲ၊ စံ voltage rating (25, 35, 50, 63 V) ထဲက ဘယ်ဟာ ရွေးမလဲ။","E = ½ × 0.0047 × 24² = 0.5 × 0.0047 × 576 = <b>1.35 J</b><br>Rating ≥ 1.5 × 24 = 36 V, so 35 V is just too low → <b>50 V</b>","E = ½ × 0.0047 × 24² = 0.5 × 0.0047 × 576 = <b>1.35 J</b><br>Rating ≥ 1.5 × 24 = 36 V ဖြစ်လို့ 35 V က နည်းနည်းလိုတယ် → <b>50 V</b>"]],
rc:[
[0,"R = 1 kΩ and C = 1000 µF. Find τ and the time to charge fully.","R = 1 kΩ နဲ့ C = 1000 µF။ τ နဲ့ အပြည့်အားသွင်းဖို့ကြာချိန် ရှာပါ။","τ = 1000 × 0.001 = <b>1 s</b><br>Full after 5τ = <b>5 s</b>","τ = 1000 × 0.001 = <b>1 s</b><br>5τ = <b>5 s</b> မှာ ပြည့်တယ်"],
[1,"12 V charges 22 µF through 47 kΩ. Find τ and the capacitor voltage after one τ.","12 V က 47 kΩ ကနေတစ်ဆင့် 22 µF ကို အားသွင်းတယ်။ τ နဲ့ τ တစ်ခုကြာရင် capacitor ဗို့အား ရှာပါ။","τ = 47 000 × 0.000022 = <b>1.03 s</b><br>V<sub>C</sub> = 0.632 × 12 = <b>7.58 V</b>","τ = 47 000 × 0.000022 = <b>1.03 s</b><br>V<sub>C</sub> = 0.632 × 12 = <b>7.58 V</b>"],
[2,"A chip starts when its reset pin reaches 2.0 V. The pin has 10 kΩ to 3.3 V and 1 µF to ground. How long after power-on does it start?","Chip တစ်ခုက reset pin 2.0 V ရောက်မှ စအလုပ်လုပ်တယ်။ Pin ကနေ 3.3 V ကို 10 kΩ၊ မြေကို 1 µF ဆက်ထားတယ်။ ပါဝါဖွင့်ပြီး ဘယ်လောက်ကြာမှ စမလဲ။","τ = 10 000 × 0.000001 = 10 ms<br>2.0 = 3.3 × (1 − e<sup>−t/τ</sup>) → e<sup>−t/τ</sup> = 1.3 / 3.3 = 0.394<br>t = τ × ln(3.3 / 1.3) = 10 ms × 0.93 = <b>9.3 ms</b>","τ = 10 000 × 0.000001 = 10 ms<br>2.0 = 3.3 × (1 − e<sup>−t/τ</sup>) → e<sup>−t/τ</sup> = 1.3 / 3.3 = 0.394<br>t = τ × ln(3.3 / 1.3) = 10 ms × 0.93 = <b>9.3 ms</b>"]],
ind:[
[0,"L = 50 mH and R = 5 Ω. What is τ?","L = 50 mH နဲ့ R = 5 Ω။ τ ဘယ်လောက်လဲ။","τ = L / R = 0.05 / 5 = 0.01 s = <b>10 ms</b>","τ = L / R = 0.05 / 5 = 0.01 s = <b>10 ms</b>"],
[1,"A 24 V solenoid coil has R = 48 Ω and L = 0.48 H. Find the final current and the time to reach it.","24 V solenoid ကွိုင်က R = 48 Ω၊ L = 0.48 H။ နောက်ဆုံး လျှပ်စီးကြောင်းနဲ့ အဲဒီကို ရောက်ဖို့ကြာချိန် ရှာပါ။","I = 24 / 48 = <b>0.5 A</b><br>τ = 0.48 / 48 = 10 ms, full after 5τ = <b>50 ms</b>","I = 24 / 48 = <b>0.5 A</b><br>τ = 0.48 / 48 = 10 ms၊ 5τ = <b>50 ms</b> မှာ ပြည့်တယ်"],
[2,"That coil carries 0.5 A and a transistor cuts it off in 1 µs with no diode. Find the stored energy and the theoretical spike voltage.","အဲဒီကွိုင်ထဲ 0.5 A စီးနေတုန်း diode မပါဘဲ transistor က 1 µs အတွင်း ဖြတ်လိုက်တယ်။ သိုလှောင်စွမ်းအင်နဲ့ သီအိုရီအရ spike ဗို့အား ရှာပါ။","E = ½ × 0.48 × 0.5² = <b>0.06 J</b><br>V = L × ΔI / Δt = 0.48 × 0.5 / 0.000001 = <b>240 000 V</b> in theory.<br>In reality the voltage rises until something arcs or the transistor breaks down. A flyback diode limits it to about 0.7 V above the supply.","E = ½ × 0.48 × 0.5² = <b>0.06 J</b><br>V = L × ΔI / Δt = 0.48 × 0.5 / 0.000001 = သီအိုရီအရ <b>240 000 V</b>။<br>တကယ်တမ်းမှာ မီးပွားထွက်တာ ဒါမှမဟုတ် transistor ပျက်တာအထိ ဗို့အားတက်တယ်။ Flyback diode က supply ထက် 0.7 V လောက်ပဲ ကျော်အောင် ကန့်သတ်ပေးတယ်။"]],
imp:[
[0,"What is the reactance of a 10 mH inductor at 1 kHz?","10 mH inductor ရဲ့ 1 kHz မှာ reactance ဘယ်လောက်လဲ။","X<sub>L</sub> = 2π × 1000 × 0.01 = <b>62.8 Ω</b>","X<sub>L</sub> = 2π × 1000 × 0.01 = <b>62.8 Ω</b>"],
[1,"Find the reactance of a 1 µF capacitor at 50 Hz and at 5 kHz.","1 µF capacitor ရဲ့ reactance ကို 50 Hz နဲ့ 5 kHz မှာ ရှာပါ။","50 Hz: X<sub>C</sub> = 1 / (2π × 50 × 0.000001) = <b>3183 Ω</b><br>5 kHz: X<sub>C</sub> = 1 / (2π × 5000 × 0.000001) = <b>31.8 Ω</b><br>100 × the frequency gives 1/100 of the reactance.","50 Hz: X<sub>C</sub> = 1 / (2π × 50 × 0.000001) = <b>3183 Ω</b><br>5 kHz: X<sub>C</sub> = 1 / (2π × 5000 × 0.000001) = <b>31.8 Ω</b><br>Frequency ၁၀၀ ဆ ဆိုရင် reactance က ၁၀၀ ပုံ ၁ ပုံ။"],
[2,"A 230 V, 50 Hz contactor coil has R = 30 Ω and L = 127 mH. Find its current. What current would flow on 230 V DC?","230 V, 50 Hz contactor ကွိုင်က R = 30 Ω၊ L = 127 mH။ လျှပ်စီးကြောင်း ရှာပါ။ 230 V DC ပေးရင် လျှပ်စီးကြောင်း ဘယ်လောက်စီးမလဲ။","X<sub>L</sub> = 2π × 50 × 0.127 = 39.9 Ω ≈ 40 Ω<br>Z = √(30² + 40²) = 50 Ω, I = 230 / 50 = <b>4.6 A</b><br>On DC only R limits: I = 230 / 30 = <b>7.7 A</b>, so the coil overheats and burns.","X<sub>L</sub> = 2π × 50 × 0.127 = 39.9 Ω ≈ 40 Ω<br>Z = √(30² + 40²) = 50 Ω, I = 230 / 50 = <b>4.6 A</b><br>DC မှာ R တစ်ခုတည်းက ကန့်သတ်တယ်: I = 230 / 30 = <b>7.7 A</b>၊ ဒါကြောင့် ကွိုင်ပူပြီး မီးလောင်တယ်။"]],
rlc:[
[0,"L = 1 mH and C = 1 µF. What is the resonant frequency?","L = 1 mH နဲ့ C = 1 µF။ Resonant frequency ဘယ်လောက်လဲ။","f<sub>0</sub> = 1 / (2π × √(0.001 × 0.000001)) = 1 / (2π × 0.0000316) = <b>5.03 kHz</b>","f<sub>0</sub> = 1 / (2π × √(0.001 × 0.000001)) = 1 / (2π × 0.0000316) = <b>5.03 kHz</b>"],
[1,"A series RLC with R = 20 Ω is driven at resonance by 10 V. What current flows?","R = 20 Ω ပါတဲ့ series RLC ကို resonance မှာ 10 V နဲ့ မောင်းတယ်။ လျှပ်စီးကြောင်း ဘယ်လောက်လဲ။","At f<sub>0</sub>, X<sub>L</sub> and X<sub>C</sub> cancel, so Z = R.<br>I = 10 / 20 = <b>0.5 A</b>","f<sub>0</sub> မှာ X<sub>L</sub> နဲ့ X<sub>C</sub> ချေဖျက်သွားလို့ Z = R။<br>I = 10 / 20 = <b>0.5 A</b>"],
[2,"You need f<sub>0</sub> = 1 kHz with C = 1 µF and R = 5 Ω. Find L, Q and the bandwidth.","C = 1 µF၊ R = 5 Ω နဲ့ f<sub>0</sub> = 1 kHz လိုချင်တယ်။ L၊ Q နဲ့ bandwidth ရှာပါ။","L = 1 / ((2π f<sub>0</sub>)² × C) = 1 / (6283² × 0.000001) = <b>25.3 mH</b><br>Q = (1 / 5) × √(0.0253 / 0.000001) = <b>31.8</b><br>Bandwidth = 1000 / 31.8 = <b>31.4 Hz</b>","L = 1 / ((2π f<sub>0</sub>)² × C) = 1 / (6283² × 0.000001) = <b>25.3 mH</b><br>Q = (1 / 5) × √(0.0253 / 0.000001) = <b>31.8</b><br>Bandwidth = 1000 / 31.8 = <b>31.4 Hz</b>"]],
xfmr:[
[0,"A transformer has a 10 : 1 turns ratio and 230 V on the primary. What is the secondary voltage?","Turns ratio 10 : 1 ရှိတဲ့ transformer ရဲ့ primary မှာ 230 V ပေးထားတယ်။ Secondary ဗို့အား ဘယ်လောက်လဲ။","V<sub>s</sub> = 230 × 1 / 10 = <b>23 V</b>","V<sub>s</sub> = 230 × 1 / 10 = <b>23 V</b>"],
[1,"A 230 V to 24 V transformer supplies 2 A. Find the power and the primary current (ideal).","230 V ကနေ 24 V transformer က 2 A ပေးတယ်။ ပါဝါနဲ့ primary လျှပ်စီးကြောင်း (ideal) ရှာပါ။","P = 24 × 2 = <b>48 VA</b><br>I<sub>p</sub> = 48 / 230 = <b>0.21 A</b>","P = 24 × 2 = <b>48 VA</b><br>I<sub>p</sub> = 48 / 230 = <b>0.21 A</b>"],
[2,"You need 12 V from 230 V. The primary has 920 turns. How many secondary turns? For a 24 VA load, find I<sub>s</sub> and I<sub>p</sub>.","230 V ကနေ 12 V လိုတယ်။ Primary က အပတ် 920။ Secondary အပတ် ဘယ်လောက်လိုလဲ။ 24 VA load အတွက် I<sub>s</sub> နဲ့ I<sub>p</sub> ရှာပါ။","N<sub>s</sub> = 920 × 12 / 230 = <b>48 turns</b><br>I<sub>s</sub> = 24 / 12 = <b>2 A</b><br>I<sub>p</sub> = 24 / 230 = <b>0.104 A</b>","N<sub>s</sub> = 920 × 12 / 230 = <b>အပတ် 48</b><br>I<sub>s</sub> = 24 / 12 = <b>2 A</b><br>I<sub>p</sub> = 24 / 230 = <b>0.104 A</b>"]],
relay:[
[0,"What does SPDT mean?","SPDT ဆိုတာ ဘာလဲ။","<b>Single pole, double throw</b>: one circuit, where COM connects either to NC or to NO.","<b>Single pole, double throw</b>: circuit တစ်ခုတည်း၊ COM က NC ဒါမှမဟုတ် NO တစ်ခုခုနဲ့ ဆက်တယ်။"],
[1,"A 24 V relay coil measures 1.2 kΩ. Find the coil current and power.","24 V relay ကွိုင်ကို တိုင်းတော့ 1.2 kΩ ရတယ်။ ကွိုင်လျှပ်စီးကြောင်းနဲ့ ပါဝါ ရှာပါ။","I = 24 / 1200 = <b>20 mA</b><br>P = 24 × 0.02 = <b>0.48 W</b>","I = 24 / 1200 = <b>20 mA</b><br>P = 24 × 0.02 = <b>0.48 W</b>"],
[2,"A relay is rated 10 A 250 VAC and 10 A 30 VDC. Can it switch a 3 A load on 110 VDC?","Relay တစ်ခုက 10 A 250 VAC နဲ့ 10 A 30 VDC rating ရှိတယ်။ 110 VDC မှာ 3 A load ကို ဖွင့်ပိတ်လို့ရလား။","<b>No.</b> The DC rating only covers up to 30 V. A DC arc does not cross zero, so it keeps burning when the contacts open. At 110 VDC a relay like this can often break less than 1 A (check the DC load curve in the datasheet).<br>Use a relay or contactor rated for 110 VDC.","<b>မရဘူး။</b> DC rating က 30 V အထိပဲ ရှိတယ်။ DC arc က သုညကို မဖြတ်လို့ contact ဖွင့်လိုက်တာတောင် ဆက်လောင်နေတယ်။ 110 VDC မှာ ဒီလို relay က 1 A အောက်ပဲ ဖြတ်နိုင်လေ့ရှိတယ် (datasheet ထဲက DC load curve ကို စစ်ပါ)။<br>110 VDC rating ရှိတဲ့ relay ဒါမှမဟုတ် contactor သုံးပါ။"]],
prot:[
[0,"A 2200 W kettle runs on 230 V. What current does it draw?","2200 W ရေနွေးအိုးကို 230 V နဲ့ သုံးတယ်။ လျှပ်စီးကြောင်း ဘယ်လောက်စားလဲ။","I = P / V = 2200 / 230 = <b>9.6 A</b>","I = P / V = 2200 / 230 = <b>9.6 A</b>"],
[1,"A 230 V circuit feeds a 1500 W heater, an 800 W fridge and 200 W of lights for long periods. Which breaker (6, 10, 16, 20, 25 A) do you choose?","230 V circuit တစ်ခုက 1500 W အပူပေးကိရိယာ၊ 800 W ရေခဲသေတ္တာ၊ 200 W မီး တွေကို အချိန်ကြာကြာ ပေးတယ်။ Breaker (6, 10, 16, 20, 25 A) ဘယ်ဟာ ရွေးမလဲ။","Total P = 1500 + 800 + 200 = 2500 W<br>I = 2500 / 230 = 10.9 A, × 1.25 = 13.6 A<br>→ <b>16 A</b> breaker, with cable rated for at least 16 A.","စုစုပေါင်း P = 1500 + 800 + 200 = 2500 W<br>I = 2500 / 230 = 10.9 A, × 1.25 = 13.6 A<br>→ <b>16 A</b> breaker၊ ကြိုးက အနည်းဆုံး 16 A ခံနိုင်ရမယ်။"],
[2,"A motor runs at 4 A and draws 7 × that at start. You use a 6 A MCB. Curve B or C?","မော်တာတစ်လုံးက ပုံမှန် 4 A စားပြီး စတက်ချိန်မှာ အဲဒီရဲ့ ၇ ဆ စားတယ်။ 6 A MCB သုံးမယ်။ Curve B လား C လား။","4 × 1.25 = 5 A → 6 A breaker<br>Surge = 7 × 4 = 28 A = 28 / 6 = 4.7 × I<sub>n</sub><br>B trips instantly at 3–5 × I<sub>n</sub>, so it may trip on every start.<br>C needs 5–10 × I<sub>n</sub>, so 4.7 × does not trip it → <b>curve C</b>.","4 × 1.25 = 5 A → 6 A breaker<br>Surge = 7 × 4 = 28 A = 28 / 6 = 4.7 × I<sub>n</sub><br>B က 3–5 × I<sub>n</sub> မှာ ချက်ချင်း trip ဖြစ်လို့ စတက်တိုင်း trip ဖြစ်နိုင်တယ်။<br>C က 5–10 × I<sub>n</sub> လိုလို့ 4.7 × မှာ trip မဖြစ်ဘူး → <b>curve C</b>။"]]
});

/* ===== Chapter 2 widgets and figures (inside a block: no new globals) ===== */
{
/* number with SI prefix: fu(0.0123,'A') -> "12.3 mA" */
const fu=(v,u)=>{if(!isFinite(v))return '∞ '+u;const a=Math.abs(v);if(a===0)return '0 '+u;
 for(const [m,p] of [[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']])if(a>=m*0.9995)return +(v/m).toPrecision(3)+' '+p+u;
 return +(v/1e-12).toPrecision(3)+' p'+u;};
const IK='var(--ink)',MU='var(--mute)',SK='stroke="var(--ink)" stroke-width="2.5" fill="none"';
const ln=(x1,y1,x2,y2,st)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+(st||'stroke="var(--line)"')+'/>';
const msgc=(el,id,txt,ok)=>{const m=el.querySelector('#'+id);m.textContent=txt;m.style.color=ok===1?'var(--acc)':ok===0?'#d62828':'#b7791f';};
/* exponential curve over 0..5τ. dec=1 for decay. k = probe point in τ */
const ep=(top,tau,unit,dec,k)=>{const x0=46,y0=12,W=270,H=120,f=s=>dec?Math.exp(-s):1-Math.exp(-s);
 let g='';for(let i=0;i<=5;i++){const x=x0+i*W/5;g+=ln(x,y0,x,y0+H)+X(x,y0+H+14,i?i+'τ':'0',MU,10)+(i?X(x,y0+H+27,fu(i*tau,'s'),MU,9):'');}
 const yl=y0+H-(dec?.368:.632)*H;let d='';
 for(let i=0;i<=100;i++)d+=(i?'L':'M')+(x0+i*W/100).toFixed(1)+','+(y0+H-f(i/20)*H).toFixed(1);
 return '<svg viewBox="0 0 330 165" width="340" role="img">'+g+ln(x0,y0+H,x0+W,y0+H,'stroke="var(--mute)"')+ln(x0,y0,x0+W,y0,'stroke="var(--mute)" stroke-dasharray="4 3"')+
 ln(x0,yl,x0+W,yl,'stroke="var(--acc2)" stroke-dasharray="4 3"')+X(x0+W-2,yl-4,dec?'37%':'63%','var(--acc2)',10,'end')+
 '<path class="w" d="'+d+'"/><circle cx="'+(x0+k*W/5).toFixed(1)+'" cy="'+(y0+H-f(k)*H).toFixed(1)+'" r="5" fill="var(--acc2)"/>'+
 X(x0-4,y0+4,fu(top,unit),IK,10,'end')+X(x0-4,y0+H+4,'0',IK,10,'end')+'</svg>';};

Object.assign(WIDGETS,{
rpow(el){
 const RT=[[0.125,'1/8 W'],[0.25,'1/4 W'],[0.5,'1/2 W'],[1,'1 W'],[2,'2 W'],[3,'3 W'],[5,'5 W']];
 el.innerHTML=sl('V','qv',1,48,1,12)+sl('R','qr',10,2000,10,100)+'<label>Rating<select id="qw">'+RT.map((r,i)=>'<option value="'+i+'"'+(i===3?' selected':'')+'>'+r[1]+'</option>').join('')+'</select></label>'+
 '<div class="sb"><i id="qb"></i></div><div class="res" id="q1"></div><div class="msg" id="q2"></div>';
 wire(el,()=>{const V=val(el,'qv'),R=val(el,'qr'),r=RT[val(el,'qw')],I=V/R,P=V*V/R,k=P/r[0];
  out(el,'oqv',V+' V');out(el,'oqr',R+' Ω');
  const b=el.querySelector('#qb');b.style.width=Math.min(100,k*100)+'%';b.style.background=k<=.5?'var(--acc)':k<=1?'var(--acc2)':'#d62828';
  b.textContent=Math.round(k*100)+'% '+T('of rating','rating ရဲ့');
  out(el,'q1','I = '+fu(I,'A')+' | P = V² / R = '+fu(P,'W'));
  if(k<=.5)msgc(el,'q2',T('✓ Safe: below half of the rating.','✓ စိတ်ချရ: rating ရဲ့ တစ်ဝက်အောက်။'),1);
  else if(k<=1)msgc(el,'q2',T('⚠ It works but runs hot. Choose the next size up.','⚠ အလုပ်လုပ်ပေမဲ့ ပူမယ်။ နောက်တစ်ဆင့်ကြီးတာ ရွေးပါ။'),2);
  else msgc(el,'q2',T('✗ Overloaded: the resistor will burn.','✗ Load ပိုနေတယ်: resistor မီးလောင်မယ်။'),0);});
},
capsp(el){
 el.innerHTML=sl('C1 (µF)','ka',1,1000,1,100)+sl('C2 (µF)','kb',1,1000,1,220)+sl('V','kc',1,50,1,12)+
 '<div class="res" id="k1"></div><p style="margin:.4rem 0 0;font-size:.85rem">'+T('Series: voltage on each capacitor','Series: capacitor တစ်ခုချင်းပေါ်က ဗို့အား')+'</p><div class="sb"><i id="kd" style="background:var(--acc)"></i><i id="ke" style="background:var(--acc2);color:#000"></i></div><div class="res" id="k2"></div>';
 wire(el,()=>{const a=val(el,'ka'),b=val(el,'kb'),V=val(el,'kc'),p=a+b,s=a*b/(a+b),v1=V*b/(a+b),v2=V*a/(a+b);
  out(el,'oka',a+' µF');out(el,'okb',b+' µF');out(el,'okc',V+' V');
  out(el,'k1',T('Parallel','Parallel')+' = '+fu(p*1e-6,'F')+' | '+T('Series','Series')+' = '+fu(s*1e-6,'F'));
  const d=el.querySelector('#kd'),e=el.querySelector('#ke');d.style.width=v1/V*100+'%';e.style.width=v2/V*100+'%';
  d.textContent='C1 '+v1.toFixed(1)+' V';e.textContent='C2 '+v2.toFixed(1)+' V';
  out(el,'k2','E '+T('parallel','parallel')+' = ½ C V² = '+fu(0.5*p*1e-6*V*V,'J')+' | E '+T('series','series')+' = '+fu(0.5*s*1e-6*V*V,'J'));});
},
rcw(el){
 el.innerHTML='<div id="rcg"></div>'+sl('V','rcv',1,24,1,5)+sl('R (kΩ)','rca',1,100,1,10)+sl('C (µF)','rcb',10,1000,10,100)+
 '<label>'+T('Mode','အခြေအနေ')+'<select id="rcm"><option value="0">'+T('Charging','အားသွင်း')+'</option><option value="1">'+T('Discharging','အားထုတ်')+'</option></select></label>'+
 sl('t / τ','rct',0,5,0.1,1)+'<div class="res" id="rc1"></div><div class="res" id="rc2"></div>';
 wire(el,()=>{const V=val(el,'rcv'),R=val(el,'rca')*1e3,C=val(el,'rcb')*1e-6,m=val(el,'rcm'),k=val(el,'rct'),tau=R*C,vc=m?V*Math.exp(-k):V*(1-Math.exp(-k));
  out(el,'orcv',V+' V');out(el,'orca',val(el,'rca')+' kΩ');out(el,'orcb',val(el,'rcb')+' µF');out(el,'orct',k.toFixed(1)+' τ');
  el.querySelector('#rcg').innerHTML=ep(V,tau,'V',m,k);
  out(el,'rc1','τ = R × C = '+fu(tau,'s')+' | 5τ = '+fu(5*tau,'s'));
  out(el,'rc2','t = '+fu(k*tau,'s')+' → Vc = '+vc.toFixed(2)+' V ('+Math.round(vc/V*100)+'%)');});
},
rlw(el){
 el.innerHTML='<div id="lgr"></div>'+sl('V','lv',1,24,1,12)+sl('R (Ω)','lr',1,100,1,10)+sl('L (mH)','ll',10,1000,10,100)+sl('t / τ','lt',0,5,0.1,1)+
 '<div class="res" id="l1"></div><div class="res" id="l2"></div>';
 wire(el,()=>{const V=val(el,'lv'),R=val(el,'lr'),L=val(el,'ll')*1e-3,k=val(el,'lt'),tau=L/R,If=V/R,i=If*(1-Math.exp(-k));
  out(el,'olv',V+' V');out(el,'olr',R+' Ω');out(el,'oll',val(el,'ll')+' mH');out(el,'olt',k.toFixed(1)+' τ');
  el.querySelector('#lgr').innerHTML=ep(If,tau,'A',0,k);
  out(el,'l1','τ = L / R = '+fu(tau,'s')+' | '+T('Final','နောက်ဆုံး')+' I = '+fu(If,'A')+' | E = ½ L I² = '+fu(0.5*L*If*If,'J'));
  out(el,'l2','t = '+fu(k*tau,'s')+' → I = '+fu(i,'A'));});
},
xw(el){
 el.innerHTML='<div id="xg"></div><label>'+T('Part','ပစ္စည်း')+'<select id="xp"><option value="0">R</option><option value="1" selected>L</option><option value="2">C</option></select></label>'+
 sl('f','xf',1,5,0.05,1.7)+sl('R (Ω)','xr',1,1000,1,100)+sl('L (mH)','xl',1,1000,1,100)+sl('C (µF)','xc',1,1000,1,100)+'<div class="res" id="x1"></div><div class="msg" id="x2"></div>';
 const sh=(id,on)=>{el.querySelector('#'+id).parentElement.style.display=on?'':'none'};
 wire(el,()=>{const p=val(el,'xp'),f=Math.pow(10,val(el,'xf')),R=val(el,'xr'),L=val(el,'xl')*1e-3,C=val(el,'xc')*1e-6;
  sh('xr',p===0);sh('xl',p===1);sh('xc',p===2);
  out(el,'oxf',fu(f,'Hz'));out(el,'oxr',R+' Ω');out(el,'oxl',val(el,'xl')+' mH');out(el,'oxc',val(el,'xc')+' µF');
  const X0=p===0?R:p===1?2*Math.PI*f*L:1/(2*Math.PI*f*C),ph=p===0?0:p===1?-Math.PI/2:Math.PI/2;
  let dv='',di='';for(let i=0;i<=150;i++){const th=i/150*4*Math.PI,x=(10+i*2).toFixed(1);dv+=(i?'L':'M')+x+','+(60-40*Math.sin(th)).toFixed(1);di+=(i?'L':'M')+x+','+(60-28*Math.sin(th+ph)).toFixed(1);}
  el.querySelector('#xg').innerHTML='<svg viewBox="0 0 320 120" width="340" role="img">'+ln(10,60,310,60,'stroke="var(--mute)"')+
   '<path d="'+dv+'" stroke="var(--ink)" stroke-width="2" fill="none"/><path d="'+di+'" stroke="var(--acc)" stroke-width="3" fill="none"/>'+
   X(14,14,'V',IK,12,'start')+X(30,14,'I','var(--acc)',12,'start')+'</svg>';
  out(el,'x1',(p===0?'R':p===1?'XL':'XC')+' = '+fu(X0,'Ω')+' | I = 10 V / '+(p===0?'R':'X')+' = '+fu(10/X0,'A'));
  msgc(el,'x2',p===0?T('Current is in phase with voltage. R does not change with f.','လျှပ်စီးကြောင်းနဲ့ ဗို့အား phase တူတယ်။ R က f နဲ့ မပြောင်းဘူး။'):
   p===1?T('Current lags voltage by 90°. Higher f → higher XL → less current.','လျှပ်စီးကြောင်းက ဗို့အားထက် 90° နောက်ကျတယ်။ f မြင့် → XL မြင့် → လျှပ်စီးကြောင်းနည်း။'):
   T('Current leads voltage by 90°. Higher f → lower XC → more current.','လျှပ်စီးကြောင်းက ဗို့အားထက် 90° ရှေ့ရောက်တယ်။ f မြင့် → XC နိမ့် → လျှပ်စီးကြောင်းများ။'),1);});
},
rlcw(el){
 el.innerHTML='<div id="zg"></div>'+sl('R (Ω)','zr',1,200,1,10)+sl('L (mH)','zl',1,100,1,10)+sl('C (nF)','zc',10,1000,10,100)+'<div class="res" id="z1"></div><div class="res" id="z2"></div>';
 wire(el,()=>{const R=val(el,'zr'),L=val(el,'zl')*1e-3,C=val(el,'zc')*1e-9,f0=1/(2*Math.PI*Math.sqrt(L*C)),Q=Math.sqrt(L/C)/R;
  out(el,'ozr',R+' Ω');out(el,'ozl',val(el,'zl')+' mH');out(el,'ozc',val(el,'zc')+' nF');
  const x0=20,W=290,y0=12,H=106,a=2,b=Math.log10(2e5),fx=f=>x0+(Math.log10(f)-a)/(b-a)*W;
  let g='';[100,1e3,1e4,1e5].forEach(f=>{const x=fx(f);g+=ln(x,y0,x,y0+H)+X(x,y0+H+14,fu(f,'Hz'),MU,9);});
  let d='';for(let i=0;i<=240;i++){const f=Math.pow(10,a+(b-a)*i/240),w=2*Math.PI*f,Z=Math.sqrt(R*R+Math.pow(w*L-1/(w*C),2));d+=(i?'L':'M')+(x0+i*W/240).toFixed(1)+','+(y0+H-R/Z*H).toFixed(1);}
  const xf=fx(f0);
  el.querySelector('#zg').innerHTML='<svg viewBox="0 0 320 140" width="340" role="img">'+g+ln(x0,y0+H,x0+W,y0+H,'stroke="var(--mute)"')+
   ln(xf,y0,xf,y0+H,'stroke="var(--acc2)" stroke-dasharray="4 3"')+X(xf+(xf>250?-4:4),y0+10,'f₀','var(--acc2)',11,xf>250?'end':'start')+
   '<path class="w" d="'+d+'"/>'+X(x0+2,y0+8,'I / Imax',MU,9,'start')+'</svg>';
  out(el,'z1','f₀ = '+fu(f0,'Hz')+' | Q = '+Q.toFixed(1)+' | BW = '+fu(f0/Q,'Hz'));
  out(el,'z2','Imax = 1 V / R = '+fu(1/R,'A'));});
},
xfw(el){
 el.innerHTML='<label>Vp<select id="fv"><option value="230">230 V</option><option value="120">120 V</option><option value="400">400 V</option></select></label>'+
 sl('Np','fn',200,2000,10,1150)+sl('Ns','fs',10,2000,1,60)+sl(T('Load R (Ω)','Load R (Ω)'),'fr',1,500,1,12)+
 '<label>Rating<select id="fa"><option value="10">10 VA</option><option value="25" selected>25 VA</option><option value="50">50 VA</option><option value="100">100 VA</option></select></label>'+
 '<div class="res" id="f1"></div><div class="res" id="f2"></div><div class="msg" id="f3"></div>';
 wire(el,()=>{const Vp=val(el,'fv'),Np=val(el,'fn'),Ns=val(el,'fs'),R=val(el,'fr'),VA=val(el,'fa'),Vs=Vp*Ns/Np,Is=Vs/R,P=Vs*Is,Ip=P/Vp;
  out(el,'ofn',Np+'');out(el,'ofs',Ns+'');out(el,'ofr',R+' Ω');
  out(el,'f1','Np : Ns = '+(Np/Ns).toFixed(2)+' : 1 | Vs = '+fu(Vs,'V'));
  out(el,'f2','Is = '+fu(Is,'A')+' | P = '+fu(P,'VA')+' | Ip = '+fu(Ip,'A'));
  if(P>VA)msgc(el,'f3',T('✗ Load is above the '+VA+' VA rating: the transformer overheats.','✗ Load က '+VA+' VA rating ထက်ကျော်နေတယ်: transformer ပူလွန်မယ်။'),0);
  else msgc(el,'f3',Ns<Np?T('✓ Step-down: lower voltage, higher current on the secondary.','✓ Step-down: secondary မှာ ဗို့အားနည်း၊ လျှပ်စီးကြောင်းများ။'):T('✓ Step-up: higher voltage, lower current on the secondary.','✓ Step-up: secondary မှာ ဗို့အားများ၊ လျှပ်စီးကြောင်းနည်း။'),1);});
},
rlyw(el){let on=false;
 el.innerHTML='<div id="yg"></div>'+sl(T('Coil V','Coil V'),'yv',0,15,0.5,0)+'<div class="res" id="y1"></div><div class="msg" id="y2"></div>';
 wire(el,()=>{const V=val(el,'yv');if(V>=9)on=true;if(V<=1.2)on=false;
  const Y='#fcd116',lamp=(cy,lit)=>'<circle cx="272" cy="'+cy+'" r="13" fill="'+(lit?Y:'none')+'" stroke="var(--ink)" stroke-width="2"/><path d="M263,'+(cy-9)+' L281,'+(cy+9)+' M281,'+(cy-9)+' L263,'+(cy+9)+'" stroke="var(--ink)" stroke-width="1.5"/>';
  el.querySelector('#yg').innerHTML='<svg viewBox="0 0 300 130" width="320" role="img">'+
   '<rect x="20" y="35" width="46" height="60" rx="3" fill="'+(on?'var(--acc2)':'none')+'" stroke="var(--ink)" stroke-width="2"/>'+X(43,69,T('Coil','ကွိုင်'),IK,11)+X(43,112,'12 V · 400 Ω',MU,9)+
   ln(66,65,172,on?78:52,'stroke="var(--mute)" stroke-dasharray="4 3"')+
   '<path d="M110,65 H140" '+SK+'/>'+X(112,58,'COM',IK,10,'start')+
   '<line x1="140" y1="65" x2="206" y2="'+(on?88:42)+'" stroke="var(--acc)" stroke-width="4" stroke-linecap="round"/>'+
   '<path d="M210,40 H259 M210,90 H259" '+SK+'/><circle cx="210" cy="40" r="3" fill="var(--ink)"/><circle cx="210" cy="90" r="3" fill="var(--ink)"/>'+
   X(222,32,'NC',IK,10)+X(222,108,'NO',IK,10)+lamp(40,!on)+lamp(90,on)+'</svg>';
  out(el,'oyv',V.toFixed(1)+' V');
  out(el,'y1','I = V / 400 Ω = '+fu(V/400,'A')+' | P = '+fu(V*V/400,'W'));
  if(V>=9)msgc(el,'y2',T('Pulled in: COM–NO closed, the NO lamp is on.','Pull-in ဖြစ်ပြီ: COM–NO ဆက်ပြီး NO မီးလင်းတယ်။'),1);
  else if(V<=1.2)msgc(el,'y2',T('Released: COM–NC closed, the NC lamp is on.','လွှတ်ပြီ: COM–NC ဆက်ပြီး NC မီးလင်းတယ်။'),1);
  else msgc(el,'y2',on?T('Still ON: above drop-out (1.2 V) it holds, even below pull-in (9 V).','ON အတိုင်းပဲ: drop-out (1.2 V) အထက်မှာ pull-in (9 V) အောက်ရောက်နေတာတောင် ဆက်ကိုင်ထားတယ်။'):T('Still OFF: below pull-in (9 V) it does not switch on.','OFF အတိုင်းပဲ: pull-in (9 V) မရောက်သေးလို့ မဖွင့်သေးဘူး။'),2);});
},
brk(el){const S=[6,10,16,20,25,32,40,50,63],CV={B:[3,5],C:[5,10],D:[10,20]};
 el.innerHTML=sl(T('Load (W)','Load (W)'),'bp',100,7000,100,2000)+'<label>V<select id="bv"><option value="230">230 V</option><option value="120">120 V</option></select></label>'+
 '<label>Curve<select id="bc"><option>B</option><option selected>C</option><option>D</option></select></label>'+sl(T('Start surge','စတက် surge'),'bs',1,12,0.5,1)+
 '<div class="res" id="b1"></div><div class="res" id="b2"></div><div class="msg" id="b3"></div>';
 wire(el,()=>{const P=val(el,'bp'),V=val(el,'bv'),cv=el.querySelector('#bc').value,k=val(el,'bs'),I=P/V,Id=I*1.25,In=S.find(s=>s>=Id),lo=CV[cv][0],hi=CV[cv][1];
  out(el,'obp',P+' W');out(el,'obs','× '+k);
  if(!In){out(el,'b1','I = '+I.toFixed(1)+' A → × 1.25 = '+Id.toFixed(1)+' A');out(el,'b2','');
   msgc(el,'b3',T('✗ Above 63 A: split the load over more circuits or use a larger supply.','✗ 63 A ကျော်နေတယ်: load ကို circuit များများ ခွဲပါ ဒါမှမဟုတ် supply ပိုကြီးတာ သုံးပါ။'),0);return;}
  const r=I*k/In;
  out(el,'b1','I = '+I.toFixed(1)+' A → × 1.25 = '+Id.toFixed(1)+' A → '+cv+In+' ('+In+' A)');
  out(el,'b2',T('Cable rated ≥ ','ကြိုး rating ≥ ')+In+' A | Surge = '+(I*k).toFixed(1)+' A = '+r.toFixed(1)+' × In');
  if(r<lo)msgc(el,'b3',T('✓ Surge below '+lo+' × In: no instant trip.','✓ Surge က '+lo+' × In အောက်: ချက်ချင်း trip မဖြစ်ဘူး။'),1);
  else if(r>=hi)msgc(el,'b3',T('✗ Surge above '+hi+' × In: it trips at every start. Use a later curve.','✗ Surge က '+hi+' × In ကျော်: စတက်တိုင်း trip ဖြစ်မယ်။ နောက် curve တစ်ခု သုံးပါ။'),0);
  else msgc(el,'b3',T('⚠ Surge is between '+lo+' and '+hi+' × In: it may trip at start.','⚠ Surge က '+lo+' နဲ့ '+hi+' × In ကြား: စတက်ချိန် trip ဖြစ်နိုင်တယ်။'),2);});
}
});

Object.assign(FIGS,{
rkinds(){const leg=(x,y1,y2)=>ln(x,y1,x,y2,'stroke="#999" stroke-width="3"');
 return '<figure class="fig"><svg viewBox="0 0 340 172" width="360" role="img">'+
 ln(5,40,125,40,'stroke="#9aa" stroke-width="3"')+'<rect x="22" y="22" width="86" height="36" rx="2" fill="#f1f1ec" stroke="#aaa"/>'+X(65,38,'5W 10Ω J','#333',11)+X(65,52,'cement','#666',9)+X(65,84,'Wirewound 5 W',IK,11)+
 leg(178,56,72)+leg(190,58,72)+leg(202,56,72)+'<circle cx="190" cy="36" r="24" fill="#4a4a4a"/><circle cx="190" cy="36" r="10" fill="#c8c8c8"/>'+ln(190,28,190,44,'stroke="#777" stroke-width="3"')+X(190,84,'Potentiometer',IK,11)+
 leg(268,54,70)+leg(288,54,70)+'<rect x="260" y="20" width="36" height="36" rx="3" fill="#2159d6"/><circle cx="278" cy="38" r="11" fill="#eee"/><path d="M272,38 H284 M278,32 V44" stroke="#555" stroke-width="2"/>'+X(278,84,'Trimmer',IK,11)+
 '<path d="M5,125 H22 L27,115 L37,135 L47,115 L57,135 L67,115 L72,125 H90" '+SK+'/>'+X(47,158,T('Resistor (US)','Resistor (US)'),IK,10)+
 '<path d="M110,125 H130 M180,125 H200" '+SK+'/><rect x="130" y="117" width="50" height="16" '+SK+'/>'+X(155,158,T('Resistor (IEC)','Resistor (IEC)'),IK,10)+
 '<path d="M220,125 H237 L242,115 L252,135 L262,115 L272,135 L282,115 L287,125 H305" '+SK+'/><path d="M262,92 V106" '+SK+'/><path d="M256,104 L262,113 L268,104 Z" fill="var(--ink)"/>'+X(262,158,'Potentiometer',IK,10)+
 '</svg><figcaption>'+T('Power and adjustable resistors (top) and their symbols (bottom)','ပါဝါကြီး resistor နဲ့ ချိန်လို့ရတဲ့ resistor (အပေါ်)၊ သင်္ကေတများ (အောက်)')+'</figcaption></figure>';},
caps(){const leg=(x,y1,y2)=>ln(x,y1,x,y2,'stroke="#999" stroke-width="3"');
 return '<figure class="fig"><svg viewBox="0 0 340 222" width="360" role="img">'+
 leg(36,95,130)+leg(62,95,118)+'<rect x="26" y="15" width="48" height="82" rx="6" fill="#1f3b73"/><rect x="58" y="15" width="12" height="82" fill="#9db3d9"/>'+X(64,42,'−','#1f3b73',14)+X(64,72,'−','#1f3b73',14)+
 X(41,48,'1000','#fff',10)+X(41,61,'µF','#fff',10)+X(41,80,'25V','#fff',10)+X(28,128,'+',IK,12)+X(50,146,'Electrolytic',IK,10)+X(50,159,T('(polarized)','(polarity ရှိ)'),IK,10)+
 leg(160,70,118)+leg(180,70,118)+'<circle cx="170" cy="48" r="26" fill="#e0a030"/>'+X(170,53,'104','#3b2a00',13)+X(170,146,'Ceramic',IK,10)+X(170,159,'104 = 100 nF',IK,10)+
 leg(264,72,118)+leg(296,72,118)+'<rect x="245" y="25" width="70" height="50" rx="4" fill="#c9302c"/>'+X(280,46,'0.47µ','#fff',11)+X(280,62,'400V~','#fff',10)+X(280,146,'Film',IK,10)+X(280,159,T('(AC, high voltage)','(AC၊ ဗို့အားမြင့်)'),IK,10)+
 '<path d="M10,186 H42 M42,172 V200 M54,186 H90" '+SK+'/><path d="M58,172 Q48,186 58,200" '+SK+'/>'+X(34,174,'+',IK,12)+X(50,216,T('Symbol: polarized','သင်္ကေတ: polarity ရှိ'),IK,10)+
 '<path d="M190,186 H219 M219,172 V200 M231,172 V200 M231,186 H260" '+SK+'/>'+X(225,216,T('Symbol: non-polarized','သင်္ကေတ: polarity မရှိ'),IK,10)+
 '</svg><figcaption>'+T('Common capacitors. On the electrolytic, the stripe and the short leg are −.','အများသုံး capacitor များ။ Electrolytic မှာ အစင်းနဲ့ ခြေတိုက − ဘက်။')+'</figcaption></figure>';},
inds(){let w='';for(let k=0;k<24;k++){const a=k*Math.PI/12,c=Math.cos(a),s=Math.sin(a);w+=ln((60+25*c).toFixed(1),(52+25*s).toFixed(1),(60+47*c).toFixed(1),(52+47*s).toFixed(1),' ');}
 let e='';for(let i=0;i<7;i++)e+='<ellipse cx="'+(250+i*10)+'" cy="52" rx="5" ry="22" fill="none" stroke="#b87333" stroke-width="3"/>';
 const B='a8,8 0 0 1 16,0 ';
 return '<figure class="fig"><svg viewBox="0 0 340 200" width="360" role="img">'+
 '<circle cx="60" cy="52" r="36" fill="none" stroke="#3a3a3a" stroke-width="18"/><g stroke="#b87333" stroke-width="3">'+w+'</g>'+X(60,124,'Toroid',IK,10)+
 '<rect x="140" y="22" width="60" height="60" rx="6" fill="#2d2d2d"/><circle cx="170" cy="52" r="20" fill="#b87333"/><circle cx="170" cy="52" r="7" fill="#2d2d2d"/>'+X(170,124,'SMD power inductor',IK,10)+
 ln(228,52,245,52,'stroke="#b87333" stroke-width="3"')+ln(315,52,332,52,'stroke="#b87333" stroke-width="3"')+e+X(280,124,T('Air core','Air core (core မပါ)'),IK,10)+
 '<path d="M30,165 H50 '+B+B+B+B+'H134" '+SK+'/>'+X(82,192,T('Symbol','သင်္ကေတ'),IK,10)+
 '<path d="M200,165 H220 '+B+B+B+B+'H304" '+SK+'/><path d="M220,150 H284 M220,145 H284" '+SK+'/>'+X(252,192,T('With iron or ferrite core','Iron ဒါမှမဟုတ် ferrite core ပါ'),IK,10)+
 '</svg><figcaption>'+T('Inductors (top) and symbols (bottom)','Inductor များ (အပေါ်) နဲ့ သင်္ကေတများ (အောက်)')+'</figcaption></figure>';},
rlcs(){const B='a8,8 0 0 1 16,0 ',V='a8,8 0 0 1 0,16 ';
 return '<figure class="fig"><svg viewBox="0 0 340 150" width="360" role="img">'+
 '<circle cx="22" cy="70" r="12" '+SK+'/>'+X(22,75,'~',IK,14)+
 '<path d="M22,58 V25 H38 L42,17 L50,33 L58,17 L66,33 L70,25 H86 '+B+B+B+'H148 M148,13 V37 M158,13 V37 M158,25 H180 V115 H22 V82" '+SK+'/>'+
 X(54,50,'R',IK,12)+X(110,50,'L',IK,12)+X(153,52,'C',IK,12)+X(100,140,T('Series: Z minimum at f₀','Series: f₀ မှာ Z အနည်းဆုံး'),IK,10)+
 '<circle cx="210" cy="30" r="3" fill="var(--ink)"/><circle cx="210" cy="110" r="3" fill="var(--ink)"/>'+
 '<path d="M210,30 H300 M210,110 H300 M240,30 V45 '+V+V+V+'V110 M300,30 V64 M288,64 H312 M288,74 H312 M300,74 V110" '+SK+'/>'+
 X(226,74,'L',IK,12)+X(320,74,'C',IK,12)+X(265,140,T('Parallel LC: Z maximum at f₀','Parallel LC: f₀ မှာ Z အများဆုံး'),IK,10)+
 '</svg><figcaption>'+T('Series RLC and parallel LC','Series RLC နဲ့ parallel LC')+'</figcaption></figure>';},
xfmr(){let s1='',s2='';for(let y=45;y<110;y+=5)s1+=ln(22,y,70,y,'stroke="#8a4f22" stroke-width="1"');for(let y=57;y<98;y+=9)s2+=ln(120,y,168,y,'stroke="#9a7230" stroke-width="1"');
 const R='a10,10 0 0 1 0,20 ',L='a10,10 0 0 0 0,20 ';
 return '<figure class="fig"><svg viewBox="0 0 340 185" width="360" role="img">'+
 '<path d="M8,50 H22 M8,100 H22 M168,62 H184 M168,88 H184" stroke="#b87333" stroke-width="3"/>'+
 '<rect x="30" y="20" width="130" height="110" fill="#6b6f76"/><rect x="62" y="48" width="66" height="54" fill="var(--card)"/>'+
 '<rect x="22" y="40" width="48" height="70" rx="3" fill="#b87333"/>'+s1+'<rect x="120" y="52" width="48" height="46" rx="3" fill="#d4a24c"/>'+s2+
 X(46,148,T('Primary Np','Primary Np (ဝင်)'),IK,10)+X(144,148,T('Secondary Ns','Secondary Ns (ထွက်)'),IK,10)+
 '<path d="M200,40 H222 '+R+R+R+R+'H200" '+SK+'/><path d="M244,32 V128 M250,32 V128" '+SK+'/><path d="M300,40 H272 '+L+L+L+L+'H300" '+SK+'/>'+
 X(196,84,'Vp',IK,12,'end')+X(305,84,'Vs',IK,12,'start')+X(247,148,'Np : Ns',IK,11)+
 '</svg><figcaption>'+T('Transformer: iron core with two windings, and its symbol','Transformer: winding နှစ်ခုပါ သံ core နဲ့ သူ့သင်္ကေတ')+'</figcaption></figure>';},
rly(){const pin=x=>ln(x,98,x,110,'stroke="#999" stroke-width="3"'),dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="3" fill="var(--ink)"/>';
 return '<figure class="fig"><svg viewBox="0 0 340 205" width="360" role="img">'+
 [30,50,72,95,115].map(pin).join('')+'<rect x="15" y="20" width="115" height="78" rx="4" fill="#2159d6"/>'+X(72,44,'12VDC','#fff',13)+X(72,62,'10A 250VAC','#fff',10)+X(72,78,'10A 30VDC','#fff',10)+X(72,128,T('Relay (5 pins)','Relay (pin ၅ ချောင်း)'),IK,10)+
 '<rect x="165" y="30" width="34" height="46" '+SK+'/><path d="M182,18 V30 M182,76 V88" '+SK+'/>'+X(182,13,'A1',IK,10)+X(182,100,'A2',IK,10)+
 ln(199,53,268,69,'stroke="var(--mute)" stroke-dasharray="4 3"')+
 '<path d="M215,80 H245 L292,58 M295,56 H330 M295,102 H330" '+SK+'/>'+dot(245,80)+dot(295,56)+dot(295,102)+X(222,72,'COM',IK,10)+X(322,48,'NC',IK,10)+X(322,118,'NO',IK,10)+
 '<path d="M15,165 H40 M40,165 L68,150 M72,165 H95" '+SK+'/>'+dot(40,165)+dot(72,165)+X(55,192,'SPST',IK,10)+
 '<path d="M120,165 H140 M176,165 H196 M136,154 H180 M158,154 V140 M150,140 H166" '+SK+'/>'+dot(140,165)+dot(176,165)+X(158,192,T('Push button NO','Push button NO'),IK,10)+
 '<path d="M225,165 H245 M281,165 H301 M241,170 H285 M263,170 V145 M255,145 H271" '+SK+'/>'+dot(245,165)+dot(281,165)+X(263,192,T('Push button NC','Push button NC'),IK,10)+
 '</svg><figcaption>'+T('Relay: coil A1–A2 moves COM from NC to NO. Below: switch symbols.','Relay: ကွိုင် A1–A2 က COM ကို NC ကနေ NO ဆီ ရွှေ့တယ်။ အောက်: switch သင်္ကေတများ။')+'</figcaption></figure>';},
prot(){
 return '<figure class="fig"><svg viewBox="0 0 340 218" width="360" role="img">'+
 '<rect x="20" y="35" width="110" height="30" rx="5" fill="#dfeaf0" stroke="#9aa"/><rect x="20" y="35" width="20" height="30" fill="#bbb"/><rect x="110" y="35" width="20" height="30" fill="#bbb"/>'+ln(40,50,110,50,'stroke="#777" stroke-width="1.2"')+
 X(75,28,'T2A 250V',IK,10)+X(75,88,T('Glass fuse (T = slow)','Glass fuse (T = နှေး)'),IK,10)+
 '<rect x="180" y="62" width="90" height="10" fill="#bbb"/><rect x="195" y="12" width="60" height="118" rx="4" fill="#f4f4f4" stroke="#999"/><rect x="215" y="30" width="20" height="30" rx="3" fill="#1d6f42"/>'+X(225,24,'ON','#555',8)+X(225,84,'C16','#222',14)+X(225,102,'230/400V','#555',8)+
 X(225,148,T('MCB on a DIN rail','DIN rail ပေါ်က MCB'),IK,10)+
 '<path d="M10,185 H35 M85,185 H110" '+SK+'/><rect x="35" y="177" width="50" height="16" '+SK+'/>'+ln(35,185,85,185,'stroke="var(--ink)" stroke-width="1.5"')+X(60,212,T('Fuse symbol','Fuse သင်္ကေတ'),IK,10)+
 '<path d="M170,185 H200 L228,170 M232,185 H262 M228,181 L236,189 M228,189 L236,181" '+SK+'/>'+X(215,212,T('Breaker symbol','Breaker သင်္ကေတ'),IK,10)+
 '</svg><figcaption>'+T('Fuse and miniature circuit breaker (C16 = curve C, 16 A)','Fuse နဲ့ MCB (C16 = curve C, 16 A)')+'</figcaption></figure>';}
});
}
