/* Chapter 3: Semiconductors
 Lessons: diode, zener, led, rect, vreg, bjt, mosfet, thyr, opto
 New widgets: diodew, zenw, ledw, rectw, regw, bjtw, mosw, triw, optow
 New figures: diodef, zenf, ledf, rectf, regf, bjtf, mosf, thyf, optof
 Widgets and figures for this chapter are defined at the bottom of this file (inside a block, so no new globals). */
addLessons('c3',[
{id:'diode',t:{en:'Diodes',my:'Diode'},b:{
en:`<p>A semiconductor such as silicon can be doped to make <b>P-type</b> and <b>N-type</b> material. Join the two and you get a <b>diode</b>: a one-way valve for current.</p>
<div data-fig="diodef"></div>
<p>Current flows from <b>anode (A)</b> to <b>cathode (K)</b> when the anode is higher by the <b>forward voltage V<sub>F</sub></b>. The other way round it blocks. The band on the body marks the cathode.</p>
<div class="f">I = (V<sub>supply</sub> − V<sub>F</sub>) / R</div>
<table><tr><th>Diode</th><th>V<sub>F</sub></th><th>Use</th></tr>
<tr><td>1N4148</td><td>≈ 0.7 V</td><td>Small, fast signals</td></tr>
<tr><td>1N4007</td><td>≈ 0.7–1 V</td><td>Mains-frequency rectifier, 1 A, 1000 V</td></tr>
<tr><td>1N5819 (Schottky)</td><td>≈ 0.3–0.6 V</td><td>Low loss, fast, 1 A, 40 V</td></tr></table>
<div class="ex"><b class="t">Example</b>5 V, a silicon diode and 1 kΩ in series.<br>I = (5 − 0.7) / 1000 = <b>4.3 mA</b><br>Reversed: I ≈ <b>0</b>, and the whole 5 V sits across the diode.</div>
<p>Drag V below zero to reverse the diode:</p>
<div data-w="diodew"></div>`,
my:`<p>Silicon လို semiconductor ကို အခြားဒြပ်စင် နည်းနည်းရော (doping) ပြီး <b>P-type</b> နဲ့ <b>N-type</b> လုပ်လို့ရတယ်။ နှစ်ခုကို ဆက်လိုက်ရင် <b>diode</b> ရတယ်: လျှပ်စီးကြောင်းကို တစ်ဘက်တည်းပဲ သွားခွင့်ပေးတဲ့ valve ပါ။</p>
<div data-fig="diodef"></div>
<p>Anode က cathode ထက် <b>forward voltage V<sub>F</sub></b> လောက် ပိုမြင့်ရင် <b>anode (A)</b> ကနေ <b>cathode (K)</b> ကို စီးတယ်။ ပြောင်းပြန်ဆိုရင် ပိတ်ထားတယ်။ Body ပေါ်က အစင်းက cathode ဘက်ကို ပြတယ်။</p>
<div class="f">I = (V<sub>supply</sub> − V<sub>F</sub>) / R</div>
<table><tr><th>Diode</th><th>V<sub>F</sub></th><th>သုံးတဲ့နေရာ</th></tr>
<tr><td>1N4148</td><td>≈ 0.7 V</td><td>Signal သေးသေး၊ မြန်တယ်</td></tr>
<tr><td>1N4007</td><td>≈ 0.7–1 V</td><td>မီးလိုင်း frequency rectifier, 1 A, 1000 V</td></tr>
<tr><td>1N5819 (Schottky)</td><td>≈ 0.3–0.6 V</td><td>ဆုံးရှုံးမှုနည်း၊ မြန်, 1 A, 40 V</td></tr></table>
<div class="ex"><b class="t">ဥပမာ</b>5 V၊ silicon diode နဲ့ 1 kΩ ကို series ဆက်ထားတယ်။<br>I = (5 − 0.7) / 1000 = <b>4.3 mA</b><br>ပြောင်းပြန်ဆက်ရင်: I ≈ <b>0</b>၊ 5 V အားလုံး diode ပေါ်မှာ ကျနေတယ်။</div>
<p>V ကို သုညအောက် ဆွဲချပြီး diode ကို ပြောင်းပြန်ထားကြည့်ပါ။</p>
<div data-w="diodew"></div>`}},

{id:'zener',t:{en:'Zener diodes',my:'Zener Diode'},b:{
en:`<p>A Zener diode is made to work <b>in reverse</b>. When the reverse voltage reaches the Zener voltage V<sub>Z</sub>, it conducts and holds that voltage almost constant.</p>
<div data-fig="zenf"></div>
<p>The series resistor is essential: it takes the extra voltage and limits the current.</p>
<div class="f">R = (V<sub>in</sub> − V<sub>Z</sub>) / (I<sub>Z</sub> + I<sub>load</sub>) &nbsp;&nbsp; P<sub>Z</sub> = V<sub>Z</sub> × I<sub>Z</sub></div>
<div class="ex"><b class="t">Example</b>12 V in, 5.1 V Zener, load 10 mA, keep 5 mA in the Zener.<br>R = (12 − 5.1) / 0.015 = 460 Ω → <b>470 Ω</b><br>With no load all 14.7 mA goes through the Zener: P = 5.1 × 0.0147 = <b>75 mW</b></div>
<p>Zeners suit small currents: references and clamping. For more current use a regulator. Make R<sub>L</sub> small and watch regulation fail:</p>
<div data-w="zenw"></div>`,
my:`<p>Zener diode ကို <b>ပြောင်းပြန် (reverse)</b> အလုပ်လုပ်ဖို့ လုပ်ထားတာပါ။ Reverse ဗို့အားက Zener voltage V<sub>Z</sub> ရောက်ရင် စီးပြီး အဲဒီဗို့အားကို မပြောင်းသလောက် ထိန်းထားတယ်။</p>
<div data-fig="zenf"></div>
<p>Series resistor မပါလို့ မရဘူး: ပိုနေတဲ့ ဗို့အားကို သူက ယူပြီး လျှပ်စီးကြောင်းကို ကန့်သတ်တယ်။</p>
<div class="f">R = (V<sub>in</sub> − V<sub>Z</sub>) / (I<sub>Z</sub> + I<sub>load</sub>) &nbsp;&nbsp; P<sub>Z</sub> = V<sub>Z</sub> × I<sub>Z</sub></div>
<div class="ex"><b class="t">ဥပမာ</b>ဝင် 12 V, Zener 5.1 V, load 10 mA, Zener ထဲ 5 mA ထားမယ်။<br>R = (12 − 5.1) / 0.015 = 460 Ω → <b>470 Ω</b><br>Load မရှိရင် 14.7 mA အားလုံး Zener ထဲ စီးတယ်: P = 5.1 × 0.0147 = <b>75 mW</b></div>
<p>Zener က လျှပ်စီးနည်းတဲ့နေရာ (reference၊ ဗို့အားကန့်သတ်) အတွက်ပါ။ လျှပ်စီးများရင် regulator သုံးပါ။ R<sub>L</sub> ကို ငယ်လိုက်ပြီး regulation ပျက်သွားတာ ကြည့်ပါ။</p>
<div data-w="zenw"></div>`}},

{id:'led',t:{en:'LEDs',my:'LED'},b:{
en:`<p>An LED (light-emitting diode) gives light when current flows forward. Its V<sub>F</sub> depends on the colour, and it <b>always needs current limiting</b>.</p>
<div data-fig="ledf"></div>
<p>The long leg is usually the anode (+). The flat side of the body marks the cathode (−).</p>
<div class="f">R = (V<sub>supply</sub> − V<sub>F</sub>) / I<sub>F</sub></div>
<table><tr><th>Colour</th><th>Typical V<sub>F</sub></th></tr>
<tr><td>Red</td><td>2.0 V</td></tr><tr><td>Yellow</td><td>2.1 V</td></tr><tr><td>Green</td><td>2.2 V (bright types ≈ 3 V)</td></tr><tr><td>Blue / white</td><td>3.0–3.2 V</td></tr></table>
<p>Indicator LEDs are usually run at 2 to 15 mA. A common 5 mm LED has a 20 mA limit.</p>
<div class="ex"><b class="t">Example</b>Red LED on 5 V at about 10 mA.<br>R = (5 − 2) / 0.01 = 300 Ω → use <b>330 Ω</b><br>I = 3 / 330 = <b>9.1 mA</b></div>
<div data-w="ledw"></div>`,
my:`<p>LED (light-emitting diode) က forward ဘက် လျှပ်စီးရင် အလင်းထွက်တယ်။ V<sub>F</sub> က အရောင်ပေါ်မူတည်ပြီး <b>လျှပ်စီးကြောင်း ကန့်သတ်ဖို့ အမြဲလိုတယ်</b>။</p>
<div data-fig="ledf"></div>
<p>ခြေရှည်က များသောအားဖြင့် anode (+)။ Body ရဲ့ ပြားနေတဲ့ဘက်က cathode (−)။</p>
<div class="f">R = (V<sub>supply</sub> − V<sub>F</sub>) / I<sub>F</sub></div>
<table><tr><th>အရောင်</th><th>ပုံမှန် V<sub>F</sub></th></tr>
<tr><td>အနီ</td><td>2.0 V</td></tr><tr><td>အဝါ</td><td>2.1 V</td></tr><tr><td>အစိမ်း</td><td>2.2 V (အလင်းပြင်းအမျိုးအစား ≈ 3 V)</td></tr><tr><td>အပြာ / အဖြူ</td><td>3.0–3.2 V</td></tr></table>
<p>Indicator LED ကို များသောအားဖြင့် 2 ကနေ 15 mA နဲ့ မောင်းတယ်။ သာမန် 5 mm LED ရဲ့ အများဆုံးက 20 mA။</p>
<div class="ex"><b class="t">ဥပမာ</b>5 V မှာ အနီ LED ကို 10 mA လောက်နဲ့ မောင်းမယ်။<br>R = (5 − 2) / 0.01 = 300 Ω → <b>330 Ω</b> သုံးပါ<br>I = 3 / 330 = <b>9.1 mA</b></div>
<div data-w="ledw"></div>`}},

{id:'rect',t:{en:'Rectifiers and smoothing',my:'Rectifier နဲ့ DC ချောမွေ့ခြင်း'},b:{
en:`<p>A <b>rectifier</b> turns AC into DC using diodes. A <b>bridge</b> of 4 diodes uses both halves of the wave.</p>
<div data-fig="rectf"></div>
<div class="f">V<sub>peak</sub> = √2 × V<sub>RMS</sub> &nbsp;&nbsp; V<sub>DC</sub> ≈ V<sub>peak</sub> − 1.4 V (bridge)</div>
<p>A large capacitor fills at each peak and supplies the load in between. The voltage still dips a little: <b>ripple</b>.</p>
<div class="f">ΔV ≈ I<sub>load</sub> / (f<sub>ripple</sub> × C)</div>
<p>With 50 Hz mains, f<sub>ripple</sub> = 50 Hz for half-wave and 100 Hz for a bridge.</p>
<div class="ex"><b class="t">Example</b>12 VAC, bridge, 2200 µF, 0.5 A.<br>V<sub>peak</sub> = 1.414 × 12 = 17 V, minus 1.4 = <b>15.6 V</b><br>ΔV = 0.5 / (100 × 0.0022) = <b>2.3 V</b></div>
<div data-w="rectw"></div>
<p><b>Safety:</b> never connect a rectifier straight to the mains for a low-voltage supply. Use a transformer or a certified power supply module. Mains work needs a qualified person's supervision and must follow your local electrical regulations.</p>`,
my:`<p><b>Rectifier</b> က diode တွေနဲ့ AC ကို DC ပြောင်းတယ်။ Diode ၄ လုံး <b>bridge</b> က လှိုင်းရဲ့ တစ်ဝက်စီ နှစ်ခုလုံးကို သုံးတယ်။</p>
<div data-fig="rectf"></div>
<div class="f">V<sub>peak</sub> = √2 × V<sub>RMS</sub> &nbsp;&nbsp; V<sub>DC</sub> ≈ V<sub>peak</sub> − 1.4 V (bridge)</div>
<p>Capacitor ကြီးက peak ရောက်တိုင်း အားဖြည့်ပြီး ကြားအချိန်မှာ load ကို ပေးတယ်။ ဒါပေမဲ့ ဗို့အား နည်းနည်းတော့ ကျသေးတယ်: ဒါကို <b>ripple</b> လို့ခေါ်တယ်။</p>
<div class="f">ΔV ≈ I<sub>load</sub> / (f<sub>ripple</sub> × C)</div>
<p>50 Hz မီးလိုင်းမှာ f<sub>ripple</sub> က half-wave ဆို 50 Hz၊ bridge ဆို 100 Hz။</p>
<div class="ex"><b class="t">ဥပမာ</b>12 VAC, bridge, 2200 µF, 0.5 A။<br>V<sub>peak</sub> = 1.414 × 12 = 17 V, 1.4 နုတ်ရင် = <b>15.6 V</b><br>ΔV = 0.5 / (100 × 0.0022) = <b>2.3 V</b></div>
<div data-w="rectw"></div>
<p><b>ဘေးကင်းရေး:</b> ဗို့အားနည်း supply လုပ်ဖို့ rectifier ကို မီးလိုင်းနဲ့ တိုက်ရိုက် ဘယ်တော့မှ မဆက်ပါနဲ့။ Transformer ဒါမှမဟုတ် certified power supply module သုံးပါ။ မီးလိုင်းအလုပ်ကို ကျွမ်းကျင်သူ ကြီးကြပ်မှုအောက်မှာ ဒေသတွင်း လျှပ်စစ်စည်းမျဉ်းအတိုင်း လုပ်ရမယ်။</p>`}},

{id:'vreg',t:{en:'Voltage regulators (7805, LM317)',my:'Voltage Regulator (7805, LM317)'},b:{
en:`<p>A <b>regulator</b> gives a steady output even when the input or load changes.</p>
<div data-fig="regf"></div>
<p>• <b>7805</b>: fixed 5 V (7812 = 12 V). Needs about 2 V more at the input (at least 7 V), up to about 1 A with a heatsink.<br>• <b>LM317</b>: adjustable from 1.25 V, set by two resistors.</p>
<div class="f">LM317: V<sub>out</sub> ≈ 1.25 × (1 + R2 / R1)</div>
<p>These are <b>linear</b> regulators: the extra voltage becomes heat.</p>
<div class="f">P = (V<sub>in</sub> − V<sub>out</sub>) × I</div>
<div class="ex"><b class="t">Example</b>12 V → 5 V at 0.5 A.<br>P = (12 − 5) × 0.5 = <b>3.5 W</b> of heat, so a heatsink is needed.<br>Efficiency ≈ 5 / 12 = <b>42%</b></div>
<p>Fit the capacitors from the datasheet close to the pins (typically 0.33 µF in, 0.1 µF out). For a big voltage drop or a large current, use a <b>buck</b> (switching) converter. Pin order differs between 7805 and LM317, so check the datasheet.</p>
<div data-w="regw"></div>`,
my:`<p><b>Regulator</b> က input ဒါမှမဟုတ် load ပြောင်းနေတာတောင် output ကို တည်ငြိမ်အောင် ထိန်းပေးတယ်။</p>
<div data-fig="regf"></div>
<p>• <b>7805</b>: 5 V ပုံသေ (7812 = 12 V)။ Input က 2 V လောက် ပိုမြင့်ရမယ် (အနည်းဆုံး 7 V)၊ heatsink နဲ့ဆို 1 A လောက်အထိ။<br>• <b>LM317</b>: 1.25 V ကစပြီး ချိန်လို့ရတယ်၊ resistor နှစ်လုံးနဲ့ သတ်မှတ်တယ်။</p>
<div class="f">LM317: V<sub>out</sub> ≈ 1.25 × (1 + R2 / R1)</div>
<p>ဒါတွေက <b>linear</b> regulator: ပိုနေတဲ့ ဗို့အားက အပူဖြစ်သွားတယ်။</p>
<div class="f">P = (V<sub>in</sub> − V<sub>out</sub>) × I</div>
<div class="ex"><b class="t">ဥပမာ</b>12 V → 5 V ကို 0.5 A နဲ့။<br>P = (12 − 5) × 0.5 = <b>3.5 W</b> အပူထွက်လို့ heatsink လိုတယ်။<br>Efficiency ≈ 5 / 12 = <b>42%</b></div>
<p>Datasheet ထဲက capacitor တွေကို pin နားကပ်တပ်ပါ (ပုံမှန် input 0.33 µF၊ output 0.1 µF)။ ဗို့အားကွာဟချက် ကြီးရင် ဒါမှမဟုတ် လျှပ်စီးများရင် <b>buck</b> (switching) converter သုံးပါ။ 7805 နဲ့ LM317 pin စီပုံ မတူလို့ datasheet ကို စစ်ပါ။</p>
<div data-w="regw"></div>`}},

{id:'bjt',t:{en:'BJT transistors',my:'BJT Transistor'},b:{
en:`<p>A bipolar junction transistor (BJT) has <b>Base, Collector, Emitter</b>. A small base current controls a much bigger collector current.</p>
<div data-fig="bjtf"></div>
<div class="f">I<sub>C</sub> = β × I<sub>B</sub> &nbsp;&nbsp; V<sub>BE</sub> ≈ 0.7 V</div>
<p>As a switch it is either <b>off</b> (no base current) or <b>saturated</b> (fully on, V<sub>CE</sub> ≈ 0.2 V). For a sure switch give I<sub>B</sub> ≈ I<sub>C</sub> / 10.</p>
<div class="f">R<sub>B</sub> = (V<sub>in</sub> − 0.7) / I<sub>B</sub></div>
<p><b>NPN</b> switches the low side (load to +, emitter to ground). <b>PNP</b> switches the high side.</p>
<div class="ex"><b class="t">Example</b>ESP32 (3.3 V) drives a 71 mA relay coil.<br>I<sub>B</sub> = 71 / 10 = 7.1 mA<br>R<sub>B</sub> = (3.3 − 0.7) / 0.0071 = 366 Ω → <b>330 Ω</b><br>Add a flyback diode across the coil.</div>
<p>Raise V<sub>in</sub> and move from off, through active, to saturated:</p>
<div data-w="bjtw"></div>`,
my:`<p>Bipolar junction transistor (BJT) မှာ <b>Base, Collector, Emitter</b> ဆိုပြီး ခြေ ၃ ချောင်းရှိတယ်။ Base လျှပ်စီး နည်းနည်းက ပိုကြီးတဲ့ collector လျှပ်စီးကို ထိန်းတယ်။</p>
<div data-fig="bjtf"></div>
<div class="f">I<sub>C</sub> = β × I<sub>B</sub> &nbsp;&nbsp; V<sub>BE</sub> ≈ 0.7 V</div>
<p>Switch အဖြစ်သုံးရင် <b>off</b> (base လျှပ်စီးမရှိ) ဒါမှမဟုတ် <b>saturation</b> (အပြည့်ဖွင့်၊ V<sub>CE</sub> ≈ 0.2 V) ဖြစ်ရမယ်။ သေချာ ဖွင့်ချင်ရင် I<sub>B</sub> ≈ I<sub>C</sub> / 10 ပေးပါ။</p>
<div class="f">R<sub>B</sub> = (V<sub>in</sub> − 0.7) / I<sub>B</sub></div>
<p><b>NPN</b> က low side ကို ဖြတ်ဆက်တယ် (load ကို + မှာ၊ emitter ကို ground)။ <b>PNP</b> က high side ကို ဖြတ်ဆက်တယ်။</p>
<div class="ex"><b class="t">ဥပမာ</b>ESP32 (3.3 V) က 71 mA relay ကွိုင်ကို မောင်းမယ်။<br>I<sub>B</sub> = 71 / 10 = 7.1 mA<br>R<sub>B</sub> = (3.3 − 0.7) / 0.0071 = 366 Ω → <b>330 Ω</b><br>ကွိုင်ကို ဖြတ်ပြီး flyback diode တပ်ပါ။</div>
<p>V<sub>in</sub> ကို တင်ပြီး off ကနေ active၊ ပြီးရင် saturation အထိ ကြည့်ပါ။</p>
<div data-w="bjtw"></div>`}},

{id:'mosfet',t:{en:'MOSFETs',my:'MOSFET'},b:{
en:`<p>A MOSFET has <b>Gate, Drain, Source</b>. The gate <b>voltage</b> opens the channel. The gate draws almost no steady current, only a short pulse to charge it.</p>
<div data-fig="mosf"></div>
<div class="f">Fully on: V<sub>DS</sub> = I × R<sub>DS(on)</sub> &nbsp;&nbsp; P = I² × R<sub>DS(on)</sub></div>
<p>• <b>V<sub>GS(th)</sub></b> is only where it <i>starts</i> to conduct, not where it is fully on.<br>• From a 3.3 V or 5 V pin use a <b>logic-level</b> MOSFET: check that the datasheet gives R<sub>DS(on)</sub> at that gate voltage.<br>• Add about 100 Ω in series with the gate and <b>10 kΩ to 100 kΩ from gate to source</b> so it stays off while the MCU starts.<br>• Use a flyback diode with motors, valves and other coils.</p>
<div class="ex"><b class="t">Example</b>5 A through R<sub>DS(on)</sub> = 0.022 Ω.<br>P = 5² × 0.022 = <b>0.55 W</b>, far less than a BJT that drops 1 V (5 W).</div>
<p>Compare the two parts with a 3.3 V gate (simplified model):</p>
<div data-w="mosw"></div>`,
my:`<p>MOSFET မှာ <b>Gate, Drain, Source</b> ရှိတယ်။ Gate <b>ဗို့အား</b> က channel ကို ဖွင့်ပေးတယ်။ Gate က ပုံမှန်အချိန် လျှပ်စီး မစားသလောက်ပဲ၊ အားသွင်းဖို့ ခဏလေးပဲ စီးတယ်။</p>
<div data-fig="mosf"></div>
<div class="f">အပြည့်ဖွင့်: V<sub>DS</sub> = I × R<sub>DS(on)</sub> &nbsp;&nbsp; P = I² × R<sub>DS(on)</sub></div>
<p>• <b>V<sub>GS(th)</sub></b> က စီး<i>စ</i>ပြုတဲ့ နေရာပဲ၊ အပြည့်ဖွင့်တဲ့ နေရာ မဟုတ်ဘူး။<br>• 3.3 V ဒါမှမဟုတ် 5 V pin ကနေ မောင်းရင် <b>logic-level</b> MOSFET သုံးပါ: datasheet မှာ အဲဒီ gate ဗို့အားနဲ့ R<sub>DS(on)</sub> ပေးထားလား စစ်ပါ။<br>• Gate မှာ 100 Ω လောက် series ထည့်ပြီး <b>gate–source ကြား 10 kΩ ကနေ 100 kΩ</b> တပ်ပါ၊ MCU စတက်နေတုန်း ပိတ်နေအောင်။<br>• မော်တာ၊ valve စတဲ့ ကွိုင်တွေမှာ flyback diode သုံးပါ။</p>
<div class="ex"><b class="t">ဥပမာ</b>R<sub>DS(on)</sub> = 0.022 Ω ကို 5 A ဖြတ်စီးတယ်။<br>P = 5² × 0.022 = <b>0.55 W</b>၊ 1 V ကျတဲ့ BJT (5 W) ထက် အများကြီး နည်းတယ်။</div>
<p>3.3 V gate နဲ့ ပစ္စည်းနှစ်မျိုးကို နှိုင်းယှဉ်ကြည့်ပါ (ရိုးရှင်းအောင် လုပ်ထားတဲ့ model)။</p>
<div data-w="mosw"></div>`}},

{id:'thyr',t:{en:'SCR, TRIAC and IGBT',my:'SCR, TRIAC နဲ့ IGBT'},b:{
en:`<p>These are power switches for high voltage and high current.</p>
<div data-fig="thyf"></div>
<p>• <b>SCR</b>: a diode that waits for a gate pulse. It then <b>latches on</b> until the current falls below the holding current. One direction only.<br>• <b>TRIAC</b>: the same for both directions, so it switches AC. It turns off at each zero crossing.<br>• <b>IGBT</b>: voltage-driven gate like a MOSFET, power path like a BJT. Stays on only while the gate is on. Used in inverters and VFDs.</p>
<h3>Phase control</h3><p>Firing a TRIAC later in each half cycle (angle α) gives the load less voltage.</p>
<div class="f">V<sub>out</sub> = V × √(1 − α/180° + sin 2α / 2π)</div>
<div class="ex"><b class="t">Example</b>230 V, α = 90°, resistive load.<br>V<sub>out</sub> = 230 × √0.5 = <b>163 V RMS</b>, so the power is <b>50%</b>.</div>
<div data-w="triw"></div>
<p><b>Safety:</b> TRIAC and IGBT circuits are often at mains voltage or higher, and the heatsink can be live. Build and test them only under the supervision of a qualified person, following your local electrical regulations. A TRIAC that is off still leaks current, so it is <b>not</b> safe isolation: switch off and lock off the supply before touching the load.</p>`,
my:`<p>ဒါတွေက ဗို့အားမြင့်၊ လျှပ်စီးများအတွက် power switch တွေပါ။</p>
<div data-fig="thyf"></div>
<p>• <b>SCR</b>: gate pulse ကို စောင့်နေတဲ့ diode။ ဖွင့်ပြီးရင် လျှပ်စီးက holding current အောက် မကျမချင်း <b>ဆက်ဖွင့်နေတယ် (latch)</b>။ တစ်ဘက်တည်း။<br>• <b>TRIAC</b>: ဘက်နှစ်ဖက်လုံး စီးနိုင်လို့ AC ကို ဖွင့်ပိတ်တယ်။ Zero crossing ရောက်တိုင်း ပြန်ပိတ်တယ်။<br>• <b>IGBT</b>: gate ကို MOSFET လို ဗို့အားနဲ့ မောင်းပြီး power လမ်းကြောင်းက BJT လို။ Gate ဖွင့်ထားမှပဲ ဖွင့်တယ်။ Inverter နဲ့ VFD မှာ သုံးတယ်။</p>
<h3>Phase control</h3><p>Half cycle တိုင်းမှာ TRIAC ကို နောက်ကျပြီး fire လုပ်ရင် (angle α) load ရတဲ့ ဗို့အား နည်းသွားတယ်။</p>
<div class="f">V<sub>out</sub> = V × √(1 − α/180° + sin 2α / 2π)</div>
<div class="ex"><b class="t">ဥပမာ</b>230 V, α = 90°, resistive load။<br>V<sub>out</sub> = 230 × √0.5 = <b>163 V RMS</b> ဖြစ်လို့ ပါဝါက <b>50%</b>။</div>
<div data-w="triw"></div>
<p><b>ဘေးကင်းရေး:</b> TRIAC နဲ့ IGBT circuit တွေက မီးလိုင်းဗို့အား ဒါမှမဟုတ် ပိုမြင့်တာမှာ ရှိတတ်ပြီး heatsink မှာတောင် ဓာတ်ရှိနိုင်တယ်။ ကျွမ်းကျင်သူ ကြီးကြပ်မှုအောက်မှာပဲ ဒေသတွင်း လျှပ်စစ်စည်းမျဉ်းအတိုင်း လုပ်ပြီး စမ်းပါ။ ပိတ်ထားတဲ့ TRIAC ကနေ လျှပ်စီး ယိုနေသေးလို့ ဘေးကင်းတဲ့ isolation <b>မဟုတ်ဘူး</b>: load ကို မထိခင် supply ကို ပိတ်ပြီး lock-off လုပ်ပါ။</p>`}},

{id:'opto',t:{en:'Optocouplers',my:'Optocoupler'},b:{
en:`<p>An optocoupler is an LED and a light-sensitive transistor in one package. The signal crosses as <b>light</b>, so the two sides have no wire between them (isolation).</p>
<div data-fig="optof"></div>
<div class="f">CTR = I<sub>C</sub> / I<sub>F</sub> × 100% &nbsp;&nbsp; R = (V<sub>in</sub> − 1.2) / I<sub>F</sub></div>
<p>The common <b>PC817</b> has a CTR from about 50% to several hundred percent. Design with the minimum value. With a pull-up resistor the output is <b>inverted</b>: input on → output LOW.</p>
<div class="ex"><b class="t">Example</b>24 V sensor signal to a 3.3 V MCU, about 10 mA.<br>R = (24 − 1.2) / 0.01 = 2280 Ω → <b>2.2 kΩ</b><br>I<sub>F</sub> = 22.8 / 2200 = 10.4 mA, P = 22.8 × 0.0104 = 0.24 W → <b>1/2 W</b></div>
<p>Keep the two grounds separate, or the isolation is lost. For mains signals use a certified module with enough insulation distance, have it wired under qualified supervision and follow local regulations.</p>
<div data-w="optow"></div>`,
my:`<p>Optocoupler ဆိုတာ LED နဲ့ အလင်းကို သိတဲ့ transistor ကို package တစ်ခုထဲ ထည့်ထားတာပါ။ Signal က <b>အလင်း</b> အနေနဲ့ ကူးလို့ ဘက်နှစ်ဖက်ကြား ကြိုးမဆက်ဘူး (isolation)။</p>
<div data-fig="optof"></div>
<div class="f">CTR = I<sub>C</sub> / I<sub>F</sub> × 100% &nbsp;&nbsp; R = (V<sub>in</sub> − 1.2) / I<sub>F</sub></div>
<p>အသုံးများတဲ့ <b>PC817</b> ရဲ့ CTR က 50% လောက်ကနေ ရာဂဏန်း % အထိ ရှိတယ်။ အနည်းဆုံးတန်ဖိုးနဲ့ design လုပ်ပါ။ Pull-up resistor နဲ့ဆို output က <b>ပြောင်းပြန်</b>: input ဖွင့် → output LOW။</p>
<div class="ex"><b class="t">ဥပမာ</b>24 V sensor signal ကို 3.3 V MCU ဆီ၊ 10 mA လောက်နဲ့။<br>R = (24 − 1.2) / 0.01 = 2280 Ω → <b>2.2 kΩ</b><br>I<sub>F</sub> = 22.8 / 2200 = 10.4 mA, P = 22.8 × 0.0104 = 0.24 W → <b>1/2 W</b></div>
<p>Ground နှစ်ခုကို သီးခြားထားပါ၊ မဟုတ်ရင် isolation မရှိတော့ဘူး။ မီးလိုင်း signal အတွက် insulation အကွာအဝေး လုံလောက်တဲ့ certified module သုံးပြီး ကျွမ်းကျင်သူ ကြီးကြပ်မှုနဲ့ ဒေသတွင်း စည်းမျဉ်းအတိုင်း ဆက်ပါ။</p>
<div data-w="optow"></div>`}}
],{
/* notes: key points and where it is used */
diode:{
en:{k:['Current flows only from anode to cathode. The band marks the cathode.','A conducting silicon diode drops about 0.7 V, a Schottky less.','Check the current rating and the reverse voltage rating.'],
 u:['Reverse-polarity protection on 24 V field devices','Flyback diodes across relay and solenoid coils','OR-ing two supplies, such as USB and battery on IoT boards']},
my:{k:['လျှပ်စီးက anode ကနေ cathode ကိုပဲ စီးတယ်။ အစင်းက cathode ကို ပြတယ်။','စီးနေတဲ့ silicon diode မှာ 0.7 V လောက်ကျတယ်၊ Schottky က ပိုနည်းတယ်။','Current rating နဲ့ reverse voltage rating ကို စစ်ပါ။'],
 u:['24 V field device တွေမှာ polarity ပြောင်းပြန်ဆက်မိတာ ကာကွယ်ခြင်း','Relay နဲ့ solenoid ကွိုင်ပေါ်က flyback diode','IoT board မှာ USB နဲ့ battery လို supply နှစ်ခုကို ပေါင်းခြင်း']}},
zener:{
en:{k:['A Zener works in reverse and holds about V<sub>Z</sub>.','It always needs a series resistor.','Worst case for Zener heat is high input with no load.'],
 u:['Clamping a signal to protect MCU and PLC inputs','Simple voltage references in analog circuits','Gate protection of MOSFETs']},
my:{k:['Zener က reverse ဘက်မှာ အလုပ်လုပ်ပြီး V<sub>Z</sub> လောက်ကို ထိန်းထားတယ်။','Series resistor အမြဲလိုတယ်။','Zener အပူဆုံးအခြေအနေက input မြင့်ပြီး load မရှိတဲ့အချိန်။'],
 u:['MCU နဲ့ PLC input ကို ကာကွယ်ဖို့ signal ဗို့အား ကန့်သတ်ခြင်း','Analog circuit ထဲက ရိုးရိုး voltage reference','MOSFET gate ကာကွယ်ခြင်း']}},
led:{
en:{k:['R = (V<sub>supply</sub> − V<sub>F</sub>) / I<sub>F</sub>. Never connect an LED without current limiting.','V<sub>F</sub> depends on colour: red about 2 V, blue and white about 3 V.','Long leg = anode (+), flat side = cathode (−).'],
 u:['Status LEDs on PLC I/O modules and IoT boards','Panel pilot lamps on 24 VDC','Infrared LEDs in remote controls and object sensors']},
my:{k:['R = (V<sub>supply</sub> − V<sub>F</sub>) / I<sub>F</sub>။ လျှပ်စီး မကန့်သတ်ဘဲ LED ကို ဘယ်တော့မှ မဆက်ပါနဲ့။','V<sub>F</sub> က အရောင်ပေါ်မူတည်တယ်: အနီ 2 V လောက်၊ အပြာနဲ့ အဖြူ 3 V လောက်။','ခြေရှည် = anode (+)၊ ပြားတဲ့ဘက် = cathode (−)။'],
 u:['PLC I/O module နဲ့ IoT board ပေါ်က status LED','24 VDC panel pilot lamp','Remote control နဲ့ object sensor ထဲက infrared LED']}},
rect:{
en:{k:['V<sub>peak</sub> = 1.414 × V<sub>RMS</sub>. A bridge loses about 1.4 V.','A bigger capacitor or a smaller load current gives less ripple.','No-load DC is much higher than the AC RMS figure.'],
 u:['24 V DC power supplies for PLC cabinets','Input stage of chargers and switching supplies','Powering DC relays from a 24 VAC control transformer']},
my:{k:['V<sub>peak</sub> = 1.414 × V<sub>RMS</sub>။ Bridge မှာ 1.4 V လောက် ဆုံးတယ်။','Capacitor ကြီးရင် ဒါမှမဟုတ် load လျှပ်စီးနည်းရင် ripple နည်းတယ်။','Load မရှိတဲ့ DC က AC RMS ဂဏန်းထက် အများကြီး မြင့်တယ်။'],
 u:['PLC cabinet အတွက် 24 V DC power supply','Charger နဲ့ switching supply ရဲ့ input အပိုင်း','24 VAC control transformer ကနေ DC relay မောင်းခြင်း']}},
vreg:{
en:{k:['7805 = fixed 5 V. LM317 = 1.25 × (1 + R2/R1).','A linear regulator turns (V<sub>in</sub> − V<sub>out</sub>) × I into heat.','The input must stay about 2 V above the output.'],
 u:['5 V rail for sensors and MCU boards','Clean supply for analog circuits after a buck converter','Adjustable bench supplies']},
my:{k:['7805 = 5 V ပုံသေ။ LM317 = 1.25 × (1 + R2/R1)။','Linear regulator က (V<sub>in</sub> − V<sub>out</sub>) × I ကို အပူ ပြောင်းတယ်။','Input က output ထက် 2 V လောက် အမြဲ ပိုမြင့်ရမယ်။'],
 u:['Sensor နဲ့ MCU board အတွက် 5 V rail','Buck converter နောက်မှာ analog circuit အတွက် သန့်တဲ့ supply','ချိန်လို့ရတဲ့ bench supply']}},
bjt:{
en:{k:['I<sub>C</sub> = β × I<sub>B</sub>, with V<sub>BE</sub> about 0.7 V.','As a switch, saturate it: I<sub>B</sub> ≈ I<sub>C</sub> / 10.','NPN for low side, PNP for high side. Check the pinout.'],
 u:['Driving relays and buzzers from MCU pins','NPN and PNP sensor outputs to PLC inputs','Small signal amplifiers']},
my:{k:['I<sub>C</sub> = β × I<sub>B</sub>၊ V<sub>BE</sub> က 0.7 V လောက်။','Switch အဖြစ်ဆို saturation ရောက်အောင်: I<sub>B</sub> ≈ I<sub>C</sub> / 10။','Low side အတွက် NPN၊ high side အတွက် PNP။ Pinout ကို စစ်ပါ။'],
 u:['MCU pin ကနေ relay နဲ့ buzzer မောင်းခြင်း','PLC input ဆီသွားတဲ့ NPN နဲ့ PNP sensor output','Signal သေးသေး amplifier']}},
mosfet:{
en:{k:['Controlled by gate voltage. P = I² × R<sub>DS(on)</sub> when fully on.','From an MCU pin choose a logic-level type.','Always pull the gate down so it cannot float.'],
 u:['PWM control of DC motors and LED strips','Solid-state PLC transistor outputs','Switching in buck converters and BMS boards']},
my:{k:['Gate ဗို့အားနဲ့ ထိန်းတယ်။ အပြည့်ဖွင့်ရင် P = I² × R<sub>DS(on)</sub>။','MCU pin ကနေ မောင်းရင် logic-level အမျိုးအစား ရွေးပါ။','Gate လွတ်မနေအောင် pull-down အမြဲတပ်ပါ။'],
 u:['DC မော်တာနဲ့ LED strip ကို PWM နဲ့ ထိန်းခြင်း','PLC ရဲ့ solid-state transistor output','Buck converter နဲ့ BMS board ထဲက switching']}},
thyr:{
en:{k:['SCR latches on and conducts one way.','TRIAC conducts both ways and turns off at each zero crossing.','IGBT is voltage-driven and used for high-power switching.'],
 u:['Solid-state relays (SSR) for heaters in process control','Soft starters (SCR) and VFD output stages (IGBT)','Lamp dimmers and fan speed regulators']},
my:{k:['SCR က ဖွင့်ပြီးရင် ဆက်ဖွင့်နေပြီး တစ်ဘက်တည်း စီးတယ်။','TRIAC က ဘက်နှစ်ဖက်စီးပြီး zero crossing တိုင်းမှာ ပိတ်တယ်။','IGBT ကို ဗို့အားနဲ့ မောင်းပြီး ပါဝါကြီး switching မှာ သုံးတယ်။'],
 u:['Process control က heater အတွက် solid-state relay (SSR)','Soft starter (SCR) နဲ့ VFD output အပိုင်း (IGBT)','မီးအလင်းချိန် dimmer နဲ့ ပန်ကာ regulator']}},
opto:{
en:{k:['Signals cross as light, giving electrical isolation.','CTR = I<sub>C</sub> / I<sub>F</sub>. Design with the minimum CTR.','With a pull-up the output is inverted.'],
 u:['PLC digital input modules','Isolating 24 V field signals from a 3.3 V MCU','Feedback in isolated switching power supplies']},
my:{k:['Signal က အလင်းအနေနဲ့ ကူးလို့ လျှပ်စစ်အရ သီးခြားဖြစ်တယ်။','CTR = I<sub>C</sub> / I<sub>F</sub>။ အနည်းဆုံး CTR နဲ့ design လုပ်ပါ။','Pull-up နဲ့ဆို output က ပြောင်းပြန်ဖြစ်တယ်။'],
 u:['PLC digital input module','24 V field signal ကို 3.3 V MCU ကနေ ခွဲထားခြင်း','Isolated switching power supply ရဲ့ feedback']}}
},{
/* practice: [level 0-2, question en, question my, answer en, answer my] */
diode:[
[0,"9 V, a silicon diode (0.7 V) and 330 Ω are in series. Find the current.","9 V၊ silicon diode (0.7 V) နဲ့ 330 Ω ကို series ဆက်ထားတယ်။ လျှပ်စီးကြောင်း ရှာပါ။","I = (9 − 0.7) / 330 = 8.3 / 330 = <b>25.2 mA</b>","I = (9 − 0.7) / 330 = 8.3 / 330 = <b>25.2 mA</b>"],
[1,"A 0.5 A load on 12 V has a series protection diode. Compare the diode loss for a Schottky (0.3 V) and a silicon diode (0.7 V).","12 V က 0.5 A load မှာ ကာကွယ်ဖို့ diode ကို series ထည့်ထားတယ်။ Schottky (0.3 V) နဲ့ silicon (0.7 V) ရဲ့ ဆုံးရှုံးပါဝါကို နှိုင်းယှဉ်ပါ။","Schottky: P = 0.3 × 0.5 = <b>0.15 W</b>, load gets 11.7 V<br>Silicon: P = 0.7 × 0.5 = <b>0.35 W</b>, load gets 11.3 V","Schottky: P = 0.3 × 0.5 = <b>0.15 W</b>၊ load က 11.7 V ရတယ်<br>Silicon: P = 0.7 × 0.5 = <b>0.35 W</b>၊ load က 11.3 V ရတယ်"],
[2,"5 V feeds two silicon diodes in series and a 220 Ω resistor. Find the current and the resistor power.","5 V ကနေ silicon diode ၂ လုံးနဲ့ 220 Ω ကို series ဆက်ထားတယ်။ လျှပ်စီးကြောင်းနဲ့ resistor ပါဝါ ရှာပါ။","V<sub>R</sub> = 5 − 2 × 0.7 = 3.6 V<br>I = 3.6 / 220 = <b>16.4 mA</b><br>P = 3.6 × 0.01636 = <b>59 mW</b>","V<sub>R</sub> = 5 − 2 × 0.7 = 3.6 V<br>I = 3.6 / 220 = <b>16.4 mA</b><br>P = 3.6 × 0.01636 = <b>59 mW</b>"]],
zener:[
[0,"9 V in, 5.1 V Zener, 220 Ω series resistor, no load. What is the Zener current?","ဝင် 9 V၊ Zener 5.1 V၊ series resistor 220 Ω၊ load မရှိ။ Zener လျှပ်စီး ဘယ်လောက်လဲ။","I = (9 − 5.1) / 220 = 3.9 / 220 = <b>17.7 mA</b>","I = (9 − 5.1) / 220 = 3.9 / 220 = <b>17.7 mA</b>"],
[1,"15 V in, 330 Ω, 5.1 V Zener, 1 kΩ load. Find the Zener current and power.","ဝင် 15 V၊ 330 Ω၊ Zener 5.1 V၊ load 1 kΩ။ Zener လျှပ်စီးနဲ့ ပါဝါ ရှာပါ။","Total I = (15 − 5.1) / 330 = 30 mA<br>Load I = 5.1 / 1000 = 5.1 mA<br>I<sub>Z</sub> = 30 − 5.1 = <b>24.9 mA</b><br>P = 5.1 × 0.0249 = <b>0.127 W</b>","စုစုပေါင်း I = (15 − 5.1) / 330 = 30 mA<br>Load I = 5.1 / 1000 = 5.1 mA<br>I<sub>Z</sub> = 30 − 5.1 = <b>24.9 mA</b><br>P = 5.1 × 0.0249 = <b>0.127 W</b>"],
[2,"Input varies from 10 V to 14 V. R = 390 Ω, 5.1 V Zener, 10 mA load. Find the smallest Zener current and the worst-case Zener power if the load is removed.","Input က 10 V ကနေ 14 V အထိ ပြောင်းတယ်။ R = 390 Ω၊ Zener 5.1 V၊ load 10 mA။ Zener လျှပ်စီး အနည်းဆုံးနဲ့ load ဖြုတ်လိုက်ရင် Zener ပါဝါ အများဆုံး ရှာပါ။","At 10 V: (10 − 5.1) / 390 = 12.56 mA, I<sub>Z</sub> = 12.56 − 10 = <b>2.6 mA</b><br>At 14 V, no load: (14 − 5.1) / 390 = 22.8 mA<br>P = 5.1 × 0.0228 = <b>0.116 W</b>","10 V မှာ: (10 − 5.1) / 390 = 12.56 mA, I<sub>Z</sub> = 12.56 − 10 = <b>2.6 mA</b><br>14 V၊ load မရှိ: (14 − 5.1) / 390 = 22.8 mA<br>P = 5.1 × 0.0228 = <b>0.116 W</b>"]],
led:[
[0,"A red LED (2 V) runs from 12 V at 10 mA. Find the resistor.","အနီ LED (2 V) ကို 12 V နဲ့ 10 mA မောင်းမယ်။ Resistor ရှာပါ။","R = (12 − 2) / 0.01 = 1000 Ω = <b>1 kΩ</b>","R = (12 − 2) / 0.01 = 1000 Ω = <b>1 kΩ</b>"],
[1,"Three red LEDs (2 V each) are in series on 24 V at 10 mA. Find R and its power rating.","အနီ LED (2 V စီ) ၃ လုံးကို 24 V မှာ series ဆက်ပြီး 10 mA မောင်းမယ်။ R နဲ့ ပါဝါ rating ရှာပါ။","V<sub>R</sub> = 24 − 3 × 2 = 18 V<br>R = 18 / 0.01 = <b>1.8 kΩ</b><br>P = 18 × 0.01 = 0.18 W, 2 × 0.18 = 0.36 W → <b>1/2 W</b>","V<sub>R</sub> = 24 − 3 × 2 = 18 V<br>R = 18 / 0.01 = <b>1.8 kΩ</b><br>P = 18 × 0.01 = 0.18 W, 2 × 0.18 = 0.36 W → <b>1/2 W</b>"],
[2,"On 24 V, how many white LEDs (3 V) can go in series while keeping at least 4 V on the resistor? Find R for 20 mA and its power.","24 V မှာ resistor ပေါ် အနည်းဆုံး 4 V ကျန်ရမယ်ဆိုရင် အဖြူ LED (3 V) ဘယ်နှလုံး series ဆက်လို့ရလဲ။ 20 mA အတွက် R နဲ့ ပါဝါ ရှာပါ။","(24 − 4) / 3 = 6.67 → <b>6 LEDs</b><br>V<sub>R</sub> = 24 − 18 = 6 V, R = 6 / 0.02 = <b>300 Ω</b><br>P = 6 × 0.02 = <b>0.12 W</b>, so 1/4 W is just enough","(24 − 4) / 3 = 6.67 → <b>LED 6 လုံး</b><br>V<sub>R</sub> = 24 − 18 = 6 V, R = 6 / 0.02 = <b>300 Ω</b><br>P = 6 × 0.02 = <b>0.12 W</b> ဖြစ်လို့ 1/4 W နဲ့ ကွက်တိ လုံလောက်တယ်"]],
rect:[
[0,"What is the peak voltage of 9 VAC (RMS)?","9 VAC (RMS) ရဲ့ peak ဗို့အား ဘယ်လောက်လဲ။","V<sub>peak</sub> = 1.414 × 9 = <b>12.7 V</b>","V<sub>peak</sub> = 1.414 × 9 = <b>12.7 V</b>"],
[1,"24 VAC goes into a bridge and a capacitor. What is the DC voltage with a very light load?","24 VAC ကို bridge နဲ့ capacitor ထဲ ထည့်တယ်။ Load အရမ်းနည်းရင် DC ဗို့အား ဘယ်လောက်လဲ။","V<sub>peak</sub> = 1.414 × 24 = 33.9 V<br>V<sub>DC</sub> ≈ 33.9 − 1.4 = <b>32.5 V</b>, so check that the parts after it can stand this.","V<sub>peak</sub> = 1.414 × 24 = 33.9 V<br>V<sub>DC</sub> ≈ 33.9 − 1.4 = <b>32.5 V</b>၊ နောက်က ပစ္စည်းတွေ ဒီဗို့အား ခံနိုင်မခံနိုင် စစ်ပါ။"],
[2,"A 50 Hz bridge supply gives 1 A and the ripple must be at most 1.5 V. Which capacitor do you choose?","50 Hz bridge supply က 1 A ပေးရမယ်၊ ripple က အများဆုံး 1.5 V ပဲ ရှိရမယ်။ Capacitor ဘယ်လောက် ရွေးမလဲ။","C ≥ I / (f × ΔV) = 1 / (100 × 1.5) = 0.00667 F = 6667 µF<br>→ <b>6800 µF</b>","C ≥ I / (f × ΔV) = 1 / (100 × 1.5) = 0.00667 F = 6667 µF<br>→ <b>6800 µF</b>"]],
vreg:[
[0,"A 7805 has 9 V in and supplies 200 mA. How much heat does it make?","7805 မှာ 9 V ဝင်ပြီး 200 mA ပေးတယ်။ အပူ ဘယ်လောက်ထွက်လဲ။","P = (9 − 5) × 0.2 = <b>0.8 W</b>","P = (9 − 5) × 0.2 = <b>0.8 W</b>"],
[1,"An LM317 has R1 = 240 Ω and R2 = 1.2 kΩ. What is V<sub>out</sub>?","LM317 မှာ R1 = 240 Ω၊ R2 = 1.2 kΩ။ V<sub>out</sub> ဘယ်လောက်လဲ။","V<sub>out</sub> = 1.25 × (1 + 1200 / 240) = 1.25 × 6 = <b>7.5 V</b>","V<sub>out</sub> = 1.25 × (1 + 1200 / 240) = 1.25 × 6 = <b>7.5 V</b>"],
[2,"You need 5 V at 300 mA from 24 V. Find the 7805 heat and the junction temperature with no heatsink (50 °C/W, 30 °C room). What is better?","24 V ကနေ 5 V, 300 mA လိုတယ်။ 7805 ရဲ့ အပူနဲ့ heatsink မပါရင် junction temperature (50 °C/W၊ အခန်း 30 °C) ရှာပါ။ ဘာက ပိုကောင်းလဲ။","P = (24 − 5) × 0.3 = <b>5.7 W</b><br>T = 30 + 5.7 × 50 = <b>315 °C</b>, far above the limit, so it shuts down or fails.<br>Use a buck converter: at 85% efficiency it draws only 1.5 / (0.85 × 24) = <b>74 mA</b>.","P = (24 − 5) × 0.3 = <b>5.7 W</b><br>T = 30 + 5.7 × 50 = <b>315 °C</b>၊ ကန့်သတ်ချက်ထက် အများကြီးကျော်လို့ ရပ်သွားမယ် ဒါမှမဟုတ် ပျက်မယ်။<br>Buck converter သုံးပါ: efficiency 85% ဆို 1.5 / (0.85 × 24) = <b>74 mA</b> ပဲ စားတယ်။"]],
bjt:[
[0,"β = 100 and I<sub>B</sub> = 0.2 mA in the active region. What is I<sub>C</sub>?","β = 100၊ active region မှာ I<sub>B</sub> = 0.2 mA။ I<sub>C</sub> ဘယ်လောက်လဲ။","I<sub>C</sub> = 100 × 0.2 mA = <b>20 mA</b>","I<sub>C</sub> = 100 × 0.2 mA = <b>20 mA</b>"],
[1,"A 5 V pin switches a 100 mA load with an NPN. Find R<sub>B</sub> for a sure switch.","5 V pin က NPN နဲ့ 100 mA load ကို ဖွင့်ပိတ်မယ်။ သေချာဖွင့်ဖို့ R<sub>B</sub> ရှာပါ။","I<sub>B</sub> = 100 / 10 = 10 mA<br>R<sub>B</sub> = (5 − 0.7) / 0.01 = 430 Ω → <b>390 Ω</b> (a little more base current is fine)","I<sub>B</sub> = 100 / 10 = 10 mA<br>R<sub>B</sub> = (5 − 0.7) / 0.01 = 430 Ω → <b>390 Ω</b> (base လျှပ်စီး နည်းနည်းပိုလည်း ရတယ်)"],
[2,"12 V, load 120 Ω, R<sub>B</sub> = 10 kΩ, V<sub>in</sub> = 5 V, β = 100. Is it saturated? Find V<sub>CE</sub> and the transistor heat.","12 V၊ load 120 Ω၊ R<sub>B</sub> = 10 kΩ၊ V<sub>in</sub> = 5 V၊ β = 100။ Saturation ဖြစ်လား။ V<sub>CE</sub> နဲ့ transistor အပူ ရှာပါ။","I<sub>B</sub> = 4.3 / 10 000 = 0.43 mA, β × I<sub>B</sub> = 43 mA<br>Full on would need (12 − 0.2) / 120 = 98 mA, so it is <b>not saturated</b>.<br>V<sub>CE</sub> = 12 − 0.043 × 120 = <b>6.84 V</b><br>P = 6.84 × 0.043 = <b>0.29 W</b>. Lower R<sub>B</sub> to fix it.","I<sub>B</sub> = 4.3 / 10 000 = 0.43 mA, β × I<sub>B</sub> = 43 mA<br>အပြည့်ဖွင့်ဖို့ (12 − 0.2) / 120 = 98 mA လိုလို့ <b>saturation မဖြစ်ဘူး</b>။<br>V<sub>CE</sub> = 12 − 0.043 × 120 = <b>6.84 V</b><br>P = 6.84 × 0.043 = <b>0.29 W</b>။ R<sub>B</sub> ကို လျှော့ပြီး ပြင်ပါ။"]],
mosfet:[
[0,"2 A flows through a MOSFET with R<sub>DS(on)</sub> = 0.05 Ω. What is the heat?","R<sub>DS(on)</sub> = 0.05 Ω MOSFET ကို 2 A ဖြတ်စီးတယ်။ အပူ ဘယ်လောက်လဲ။","P = I² × R = 2² × 0.05 = <b>0.2 W</b>","P = I² × R = 2² × 0.05 = <b>0.2 W</b>"],
[1,"A datasheet shows V<sub>GS(th)</sub> = 2 to 4 V and R<sub>DS(on)</sub> only at 10 V. Can a 3.3 V pin drive it?","Datasheet မှာ V<sub>GS(th)</sub> = 2 ကနေ 4 V၊ R<sub>DS(on)</sub> ကို 10 V မှာပဲ ပေးထားတယ်။ 3.3 V pin နဲ့ မောင်းလို့ရလား။","<b>No.</b> Some parts would not even start to conduct at 3.3 V (threshold up to 4 V), and none are guaranteed fully on. Use a logic-level MOSFET or a gate driver.","<b>မရဘူး။</b> Threshold က 4 V အထိ ရှိနိုင်လို့ တချို့ဆို 3.3 V မှာ စတောင်မစီးဘူး၊ အပြည့်ဖွင့်မယ်လို့လည်း အာမမခံဘူး။ Logic-level MOSFET ဒါမှမဟုတ် gate driver သုံးပါ။"],
[2,"8 A load. Compare R<sub>DS(on)</sub> = 0.044 Ω and 0.022 Ω without a heatsink (62 °C/W, 30 °C room, limit 175 °C).","8 A load။ Heatsink မပါဘဲ R<sub>DS(on)</sub> = 0.044 Ω နဲ့ 0.022 Ω ကို နှိုင်းယှဉ်ပါ (62 °C/W၊ အခန်း 30 °C၊ ကန့်သတ် 175 °C)။","0.044 Ω: P = 64 × 0.044 = 2.82 W, T = 30 + 2.82 × 62 = <b>205 °C</b> → needs a heatsink<br>0.022 Ω: P = 1.41 W, T = 30 + 1.41 × 62 = <b>117 °C</b> → under the limit, but too hot to touch","0.044 Ω: P = 64 × 0.044 = 2.82 W, T = 30 + 2.82 × 62 = <b>205 °C</b> → heatsink လိုတယ်<br>0.022 Ω: P = 1.41 W, T = 30 + 1.41 × 62 = <b>117 °C</b> → ကန့်သတ်ချက်အောက် ရှိပေမဲ့ ကိုင်လို့မရအောင် ပူတယ်"]],
thyr:[
[0,"An SCR in a DC circuit has been triggered. You remove the gate signal. What happens?","DC circuit ထဲက SCR ကို trigger လုပ်ပြီးပြီ။ Gate signal ဖြုတ်လိုက်ရင် ဘာဖြစ်မလဲ။","It <b>stays on</b>. It turns off only when the current falls below the holding current, for example by breaking the circuit.","<b>ဆက်ဖွင့်နေတယ်</b>။ Circuit ဖြတ်တာမျိုးနဲ့ လျှပ်စီးက holding current အောက် ကျမှ ပိတ်တယ်။"],
[1,"A 100 W heating element is phase-controlled at α = 90°. About how much power does it get? (Assume constant resistance.)","100 W heating element ကို α = 90° နဲ့ phase control လုပ်တယ်။ ပါဝါ ဘယ်လောက်ရလဲ။ (Resistance မပြောင်းဘူးလို့ ယူဆပါ။)","Half of each half cycle carries half the energy: <b>50 W</b>","Half cycle တစ်ခုရဲ့ တစ်ဝက်က စွမ်းအင် တစ်ဝက်ပါလို့: <b>50 W</b>"],
[2,"A 1000 W, 230 V heater is fired at α = 60°. Find the RMS voltage and the power.","1000 W, 230 V heater ကို α = 60° မှာ fire လုပ်တယ်။ RMS ဗို့အားနဲ့ ပါဝါ ရှာပါ။","1 − 60/180 + sin 120° / 2π = 0.667 + 0.138 = 0.805<br>V = 230 × √0.805 = <b>206 V</b><br>P = 1000 × 0.805 = <b>805 W</b>","1 − 60/180 + sin 120° / 2π = 0.667 + 0.138 = 0.805<br>V = 230 × √0.805 = <b>206 V</b><br>P = 1000 × 0.805 = <b>805 W</b>"]],
opto:[
[0,"I<sub>F</sub> = 10 mA and CTR = 80%. What is the largest I<sub>C</sub>?","I<sub>F</sub> = 10 mA၊ CTR = 80%။ I<sub>C</sub> အများဆုံး ဘယ်လောက်လဲ။","I<sub>C</sub> = 0.8 × 10 = <b>8 mA</b>","I<sub>C</sub> = 0.8 × 10 = <b>8 mA</b>"],
[1,"A 12 V signal drives the opto LED (1.2 V) through 1 kΩ. Find I<sub>F</sub> and the resistor power.","12 V signal က 1 kΩ ကနေ opto LED (1.2 V) ကို မောင်းတယ်။ I<sub>F</sub> နဲ့ resistor ပါဝါ ရှာပါ။","I<sub>F</sub> = (12 − 1.2) / 1000 = <b>10.8 mA</b><br>P = 10.8 × 0.0108 = <b>0.117 W</b> → 1/4 W","I<sub>F</sub> = (12 − 1.2) / 1000 = <b>10.8 mA</b><br>P = 10.8 × 0.0108 = <b>0.117 W</b> → 1/4 W"],
[2,"24 V input, 4.7 kΩ, CTR at least 50%, output pull-up 10 kΩ to 3.3 V. Does the output reach a good LOW when the input is on?","Input 24 V၊ 4.7 kΩ၊ CTR အနည်းဆုံး 50%၊ output pull-up 10 kΩ ကနေ 3.3 V။ Input ဖွင့်ရင် output က LOW ကောင်းကောင်း ရောက်လား။","I<sub>F</sub> = 22.8 / 4700 = 4.85 mA<br>Available I<sub>C</sub> = 0.5 × 4.85 = 2.4 mA<br>Needed I<sub>C</sub> = (3.3 − 0.2) / 10 000 = 0.31 mA<br><b>Yes</b>, it saturates: output ≈ 0.2 V","I<sub>F</sub> = 22.8 / 4700 = 4.85 mA<br>ရနိုင်တဲ့ I<sub>C</sub> = 0.5 × 4.85 = 2.4 mA<br>လိုအပ်တဲ့ I<sub>C</sub> = (3.3 − 0.2) / 10 000 = 0.31 mA<br><b>ရောက်တယ်</b>၊ saturation ဖြစ်လို့ output ≈ 0.2 V"]]
});

/* ===== Chapter 3 widgets and figures (inside a block: no new globals) ===== */
{
const IK='var(--ink)',MU='var(--mute)',SK='stroke="var(--ink)" stroke-width="2.5" fill="none"',RED='#d62828';
const ln=(x1,y1,x2,y2,st)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+(st||'stroke="var(--line)"')+'/>';
const pa=(d,st)=>'<path d="'+d+'" '+(st||SK)+'/>';
const leg=d=>pa(d,'stroke="#999" stroke-width="3" fill="none"');
const svg=(h,body)=>'<svg viewBox="0 0 320 '+h+'" width="340" role="img">'+body+'</svg>';
const fig=(h,body,en,my)=>'<figure class="fig">'+svg(h,body)+'<figcaption>'+T(en,my)+'</figcaption></figure>';
const msgc=(el,id,txt,ok)=>{const m=el.querySelector('#'+id);m.textContent=txt;m.style.color=ok===1?'var(--acc)':ok===0?RED:'#b7791f';};
const draw=(el,id,h)=>{el.querySelector('#'+id).innerHTML=h;};
const ma=a=>(a*1000).toFixed(1)+' mA';
const sel=(label,id,opts)=>'<label>'+label+'<select id="'+id+'">'+opts.map((o,i)=>'<option value="'+i+'">'+o+'</option>').join('')+'</select></label>';
/* diode symbol pointing right, centred at x,y */
const dio=(x,y,z)=>'<path d="M'+(x-9)+','+(y-10)+' L'+(x+9)+','+y+' L'+(x-9)+','+(y+10)+' Z" fill="var(--ink)"/>'+
 pa(z?'M'+(x+4)+','+(y-13)+' L'+(x+10)+','+(y-10)+' V'+(y+10)+' L'+(x+16)+','+(y+13):'M'+(x+10)+','+(y-11)+' V'+(y+11));
/* two small arrows (light) */
const rays=(x,y)=>pa('M'+x+','+y+' l12,-12 m-7,0 h7 v7 M'+(x+10)+','+(y+4)+' l12,-12 m-7,0 h7 v7','stroke="var(--acc2)" stroke-width="2" fill="none"');

Object.assign(WIDGETS,{
diodew(el){
 el.innerHTML='<div id="dg"></div>'+sl('V','dv',-10,10,0.5,5)+sl('R (Ω)','dr',100,2000,100,1000)+sel('Diode','dt',[T('Silicon 0.7 V','Silicon 0.7 V'),'Schottky 0.3 V'])+'<div class="res" id="d1"></div><div class="msg" id="d2"></div>';
 wire(el,()=>{const V=val(el,'dv'),R=val(el,'dr'),vf=val(el,'dt')?0.3:0.7,I=V>vf?(V-vf)/R:0,vd=V>vf?vf:V;
  out(el,'odv',V+' V');out(el,'odr',R+' Ω');
  const x=v=>210+v*18,y=i=>130-Math.min(i,0.1)*1100;
  draw(el,'dg',svg(160,ln(20,130,310,130,'stroke="var(--mute)"')+ln(210,10,210,150,'stroke="var(--mute)"')+
   pa('M30,130 H'+x(vf)+' L'+(x(vf)+9)+',20','class="w"')+
   '<circle cx="'+x(Math.max(vd,-10))+'" cy="'+y(I)+'" r="6" fill="var(--acc2)"/>'+
   X(204,16,'I',IK,12,'end')+X(308,146,'V diode',MU,10,'end')+X(40,122,T('reverse: blocks','reverse: ပိတ်'),MU,10,'start')+X(x(vf)+14,30,'forward',MU,10,'start')));
  out(el,'d1','I = '+ma(I)+' | V diode = '+vd.toFixed(1)+' V | V R = '+(I*R).toFixed(1)+' V');
  if(I>0)msgc(el,'d2',T('✓ Forward: conducting.','✓ Forward: လျှပ်စီးနေတယ်။'),1);
  else if(V<0)msgc(el,'d2',T('Reverse: blocked, the diode takes the whole voltage.','Reverse: ပိတ်ထားတယ်၊ ဗို့အားအားလုံး diode ပေါ်မှာ ကျတယ်။'),2);
  else msgc(el,'d2',T('Below V_F: almost no current.','V_F မရောက်သေးလို့ လျှပ်စီး မရှိသလောက်ပဲ။'),2);});
},
zenw(el){
 el.innerHTML=sl('Vin','zi',0,24,0.5,12)+sl('R (Ω)','zs',100,1000,10,470)+sl('RL (Ω)','zo',100,3000,50,1000)+'<div class="sb"><i id="zb" style="background:var(--acc)"></i></div><div class="res" id="zq"></div><div class="res" id="zw"></div><div class="msg" id="zm"></div>';
 wire(el,()=>{const V=val(el,'zi'),R=val(el,'zs'),RL=val(el,'zo'),Vz=5.1,open=V*RL/(R+RL),on=open>Vz,Vo=on?Vz:open,It=(V-Vo)/R,IL=Vo/RL,Iz=on?It-IL:0,P=Vz*Iz;
  out(el,'ozi',V+' V');out(el,'ozs',R+' Ω');out(el,'ozo',RL+' Ω');
  const b=el.querySelector('#zb');b.style.width=Math.min(100,Vo/6*100)+'%';b.textContent='Vout '+Vo.toFixed(2)+' V';
  out(el,'zq','I = '+ma(It)+' | I load = '+ma(IL)+' | Iz = '+ma(Iz));
  out(el,'zw','Vz = 5.1 V | Pz = '+(P*1000).toFixed(0)+' mW (max 500 mW)');
  if(P>0.5)msgc(el,'zm',T('✗ Zener is over its power rating.','✗ Zener ပါဝါ rating ကျော်နေတယ်။'),0);
  else if(on)msgc(el,'zm',T('✓ Regulating: the output holds at 5.1 V.','✓ Regulate လုပ်နေတယ်: output 5.1 V မှာ ငြိမ်တယ်။'),1);
  else msgc(el,'zm',T('⚠ Not regulating: R and RL just act as a divider.','⚠ Regulate မလုပ်ဘူး: R နဲ့ RL က voltage divider ပဲ ဖြစ်နေတယ်။'),2);});
},
ledw(el){
 const C=[[T('Red','အနီ'),2,'#e53935'],[T('Yellow','အဝါ'),2.1,'#fbc02d'],[T('Green','အစိမ်း'),2.2,'#43a047'],[T('Blue / white','အပြာ / အဖြူ'),3,'#1e88e5']];
 el.innerHTML='<div id="lg1"></div>'+sl('Vs','ls',1.5,24,0.5,5)+sel(T('Colour','အရောင်'),'lc',C.map(c=>c[0]))+sl('R (Ω)','lrr',47,4700,1,330)+'<div class="res" id="le1"></div><div class="msg" id="le2"></div>';
 wire(el,()=>{const V=val(el,'ls'),c=C[val(el,'lc')],R=val(el,'lrr'),I=V>c[1]?(V-c[1])/R:0,br=Math.min(1,I/0.02);
  out(el,'ols',V+' V');out(el,'olrr',R+' Ω');
  draw(el,'lg1',svg(90,'<circle cx="160" cy="42" r="38" fill="'+c[2]+'" opacity="'+(br*0.45).toFixed(2)+'"/>'+
   '<circle cx="160" cy="42" r="18" fill="'+c[2]+'" opacity="'+(0.25+0.75*br).toFixed(2)+'" stroke="var(--ink)" stroke-width="2"/>'+leg('M154,60 V86 M166,60 V80')));
  out(el,'le1','I = (Vs − '+c[1]+') / R = '+ma(I)+' | P(R) = '+(I*I*R*1000).toFixed(0)+' mW');
  if(I===0)msgc(el,'le2',T('Off: the supply is not above V_F.','မလင်း: supply က V_F ထက် မမြင့်ဘူး။'),2);
  else if(I>0.02)msgc(el,'le2',T('✗ Above 20 mA: the LED may be damaged. Raise R.','✗ 20 mA ကျော်: LED ပျက်နိုင်တယ်။ R ကို တင်ပါ။'),0);
  else msgc(el,'le2',T('✓ Safe current.','✓ စိတ်ချရတဲ့ လျှပ်စီး။'),1);});
},
rectw(el){
 el.innerHTML='<div id="rg"></div>'+sel(T('Type','အမျိုးအစား'),'rt',['Bridge','Half-wave'])+sl('VAC','rv',3,24,1,12)+sl('C (µF)','rcc1',0,4700,100,1000)+sl('I load (A)','ri',0,1,0.05,0.3)+'<div class="res" id="r1"></div><div class="msg" id="r2"></div>';
 wire(el,()=>{const half=val(el,'rt'),V=val(el,'rv'),C=val(el,'rcc1')*1e-6,I=val(el,'ri'),Vp=V*Math.SQRT2,dr=half?0.7:1.4,N=400,dt=0.02/N;
  out(el,'orv',V+' V');out(el,'orcc1',val(el,'rcc1')+' µF');out(el,'ori',I.toFixed(2)+' A');
  let vc=0;const src=[],o=[];
  for(let k=0;k<N*5;k++){const s=Math.sin(2*Math.PI*k/N),v=Math.max(0,(half?s:Math.abs(s))*Vp-dr);
   vc=C?Math.max(v,vc-I*dt/C):v;if(k>=N*3){src.push(v);o.push(vc);}}
  const path=a=>a.map((v,i)=>(i?'L':'M')+(30+i*280/(a.length-1)).toFixed(1)+','+(130-v/35*115).toFixed(1)).join('');
  const mx=Math.max(...o),mn=Math.min(...o),av=o.reduce((s,v)=>s+v,0)/o.length;
  draw(el,'rg',svg(150,ln(30,130,310,130,'stroke="var(--mute)"')+ln(30,10,30,130,'stroke="var(--mute)"')+
   pa(path(src),'stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3" fill="none"')+pa(path(o),'class="w"')+
   X(26,19,'35 V',MU,9,'end')+X(26,133,'0',MU,9,'end')+X(310,141,'40 ms',MU,9,'end')));
  out(el,'r1','Vpeak = '+Vp.toFixed(1)+' V | Vmax = '+mx.toFixed(1)+' V | '+T('Average','ပျမ်းမျှ')+' = '+av.toFixed(1)+' V | Ripple = '+(mx-mn).toFixed(1)+' V');
  if(!C)msgc(el,'r2',T('No capacitor: the output still pulses down to 0.','Capacitor မပါ: output က 0 အထိ ခုန်ချနေတယ်။'),2);
  else if(mx-mn<=0.1*mx)msgc(el,'r2',T('✓ Ripple is under 10%.','✓ Ripple 10% အောက်။'),1);
  else msgc(el,'r2',T('⚠ Large ripple: raise C or lower the load.','⚠ Ripple များတယ်: C ကို တိုးပါ ဒါမှမဟုတ် load လျှော့ပါ။'),2);});
},
regw(el){
 el.innerHTML=sel('IC','gt',['7805','LM317 (R1 = 240 Ω)'])+sl('Vin','gv',5,30,0.5,12)+sl('I (mA)','gi',10,1000,10,300)+sl('R2 (Ω)','gr',0,4700,10,720)+'<div class="res" id="g1"></div><div class="res" id="g2"></div><div class="msg" id="g3"></div>';
 wire(el,()=>{const lm=val(el,'gt'),V=val(el,'gv'),I=val(el,'gi')/1000,R2=val(el,'gr'),set=lm?1.25*(1+R2/240):5,Vo=Math.min(set,Math.max(0,V-2)),P=(V-Vo)*I,Tj=30+P*50;
  el.querySelector('#gr').parentElement.style.display=lm?'':'none';
  out(el,'ogv',V+' V');out(el,'ogi',val(el,'gi')+' mA');out(el,'ogr',R2+' Ω');
  out(el,'g1','Vout = '+Vo.toFixed(2)+' V | P = '+P.toFixed(2)+' W | η ≈ '+Math.round(Vo/V*100)+'%');
  out(el,'g2',T('No heatsink (50 °C/W, 30 °C room): T ≈ ','Heatsink မပါ (50 °C/W၊ အခန်း 30 °C): T ≈ ')+Math.round(Tj)+' °C');
  if(Vo<set)msgc(el,'g3',T('✗ Vin is too low (dropout): the output is below '+set.toFixed(2)+' V.','✗ Vin နည်းနေတယ် (dropout): output က '+set.toFixed(2)+' V မရောက်ဘူး။'),0);
  else if(Tj>125)msgc(el,'g3',T('✗ Too hot: fit a heatsink or use a buck converter.','✗ အရမ်းပူ: heatsink တပ်ပါ ဒါမှမဟုတ် buck converter သုံးပါ။'),0);
  else if(Tj>80)msgc(el,'g3',T('⚠ Warm: a heatsink is recommended.','⚠ ပူတယ်: heatsink တပ်သင့်တယ်။'),2);
  else msgc(el,'g3',T('✓ Fine without a heatsink.','✓ Heatsink မပါလည်း ရတယ်။'),1);});
},
bjtw(el){
 el.innerHTML=sl('Vin','bi',0,5,0.1,3.3)+sl('RB (kΩ)','bb',0.2,20,0.1,1)+sl('RL (Ω)','bl',50,1000,10,200)+'<div class="sb"><i id="bbar" style="background:var(--acc)"></i></div><div class="res" id="bj1"></div><div class="res" id="bj2"></div><div class="msg" id="bj3"></div>';
 wire(el,()=>{const Vi=val(el,'bi'),RB=val(el,'bb')*1000,RL=val(el,'bl'),Ib=Math.max(0,(Vi-0.7)/RB),mx=11.8/RL,Ic=Math.min(100*Ib,mx),Vce=12-Ic*RL;
  out(el,'obi',Vi.toFixed(1)+' V');out(el,'obb',val(el,'bb').toFixed(1)+' kΩ');out(el,'obl',RL+' Ω');
  const b=el.querySelector('#bbar');b.style.width=Ic/mx*100+'%';b.textContent='Ic '+ma(Ic);
  out(el,'bj1','12 V, β = 100 | IB = '+ma(Ib)+' | IC = '+ma(Ic));
  out(el,'bj2','VCE = '+Vce.toFixed(2)+' V | P = '+(Vce*Ic*1000).toFixed(0)+' mW');
  if(Ic===0)msgc(el,'bj3',T('OFF (cut-off): no base current.','OFF (cut-off): base လျှပ်စီး မရှိ။'),2);
  else if(100*Ib>=mx)msgc(el,'bj3',T('✓ Saturated: fully on, little heat.','✓ Saturation: အပြည့်ဖွင့်၊ အပူနည်း။'),1);
  else msgc(el,'bj3',T('⚠ Active region: half on, the transistor heats up.','⚠ Active region: တစ်ဝက်တပျက်ဖွင့်၊ transistor ပူမယ်။'),2);});
},
mosw(el){
 const M=[{vt:1.7,full:4.5,r:0.03},{vt:3,full:10,r:0.044}];
 el.innerHTML=sel('MOSFET','mt',[T('Logic-level','Logic-level'),T('Standard (10 V gate)','Standard (10 V gate)')])+sl('Vgs','mg',0,12,0.1,3.3)+sl('RL (Ω)','ml',1,24,1,3)+'<div class="sb"><i id="mbar" style="background:var(--acc)"></i></div><div class="res" id="m1"></div><div class="msg" id="m2"></div>';
 wire(el,()=>{const m=M[val(el,'mt')],Vg=val(el,'mg'),RL=val(el,'ml'),mx=12/(RL+m.r),lim=Vg>m.vt?1.5*(Vg-m.vt)**2:0,I=Math.min(mx,lim),full=I>=mx&&Vg>=m.full,Vds=full?I*m.r:12-I*RL,P=Vds*I;
  out(el,'omg',Vg.toFixed(1)+' V');out(el,'oml',RL+' Ω');
  const b=el.querySelector('#mbar');b.style.width=I/mx*100+'%';b.textContent='I '+I.toFixed(2)+' A';
  out(el,'m1','12 V | Vds = '+Vds.toFixed(2)+' V | P = '+P.toFixed(2)+' W');
  if(I===0)msgc(el,'m2',T('OFF: gate is below the threshold.','OFF: gate က threshold အောက်။'),2);
  else if(full)msgc(el,'m2',T('✓ Fully on: very low resistance.','✓ အပြည့်ဖွင့်: resistance အရမ်းနည်း။'),1);
  else if(I<mx||P>1)msgc(el,'m2',T('✗ Only partly on: large heat, it can burn.','✗ တစ်ဝက်ပဲ ဖွင့်တယ်: အပူများပြီး ကျွမ်းနိုင်တယ်။'),0);
  else msgc(el,'m2',T('⚠ Conducting, but full turn-on is not guaranteed at this gate voltage.','⚠ စီးနေပေမဲ့ ဒီ gate ဗို့အားမှာ အပြည့်ဖွင့်မယ်လို့ အာမမခံဘူး။'),2);});
},
triw(el){
 el.innerHTML='<div id="tg"></div>'+sl('α (°)','ta',0,180,5,90)+sel('V RMS','tv',['230 V','120 V'])+'<div class="res" id="t1"></div>';
 wire(el,()=>{const a=val(el,'ta'),V=val(el,'tv')?120:230,r=a*Math.PI/180,k=Math.max(0,1-r/Math.PI+Math.sin(2*r)/(2*Math.PI));
  out(el,'ota',a+'°');
  let full='',cut='';for(let i=0;i<=360;i++){const th=i/360*2*Math.PI,x=(20+i*0.75).toFixed(1),s=Math.sin(th),on=(th%Math.PI)>=r-1e-9;
   full+=(i?'L':'M')+x+','+(65-50*s).toFixed(1);cut+=(i?'L':'M')+x+','+(65-(on?50*s:0)).toFixed(1);}
  draw(el,'tg',svg(136,ln(20,65,290,65,'stroke="var(--mute)"')+pa(full,'stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3" fill="none"')+pa(cut,'class="w"')+
   X(20,126,'0°',MU,9)+X(155,126,'180°',MU,9)+X(290,126,'360°',MU,9)));
  out(el,'t1','Vout = '+(V*Math.sqrt(k)).toFixed(0)+' V RMS | '+T('Power','ပါဝါ')+' = '+Math.round(k*100)+'%');});
},
optow(el){
 el.innerHTML=sl('Vin','ov1',0,30,0.5,24)+sl('R (kΩ)','or1',1,22,0.1,2.2)+sl('CTR (%)','oc1r',20,300,10,50)+sl('Pull-up (kΩ)','op1',0.5,47,0.5,10)+'<div class="res" id="p1"></div><div class="res" id="p2"></div><div class="msg" id="p3"></div>';
 wire(el,()=>{const V=val(el,'ov1'),R=val(el,'or1')*1000,ctr=val(el,'oc1r')/100,Rp=val(el,'op1')*1000,If=Math.max(0,(V-1.2)/R),have=If*ctr,need=3.1/Rp,Vo=have>=need?0.2:3.3-have*Rp;
  out(el,'oov1',V+' V');out(el,'oor1',val(el,'or1').toFixed(1)+' kΩ');out(el,'ooc1r',val(el,'oc1r')+' %');out(el,'oop1',val(el,'op1')+' kΩ');
  out(el,'p1','IF = '+ma(If)+' | P(R) = '+(If*If*R*1000).toFixed(0)+' mW');
  out(el,'p2','Vout = '+Vo.toFixed(2)+' V (3.3 V MCU)');
  if(If>0.05)msgc(el,'p3',T('✗ LED current is above 50 mA: raise R.','✗ LED လျှပ်စီး 50 mA ကျော်: R ကို တင်ပါ။'),0);
  else if(Vo<=0.8)msgc(el,'p3',T('✓ Output LOW (input detected).','✓ Output LOW (input ရှိကြောင်း သိတယ်)။'),1);
  else if(Vo>=2)msgc(el,'p3',T('Output HIGH (input read as off).','Output HIGH (input မရှိဘူးလို့ ဖတ်တယ်)။'),2);
  else msgc(el,'p3',T('✗ In between: the MCU cannot read it reliably.','✗ အလယ်မှာ: MCU က သေချာ မဖတ်နိုင်ဘူး။'),0);});
}
});

Object.assign(FIGS,{
diodef(){return fig(145,
 leg('M20,40 H60 M140,40 H180')+'<rect x="60" y="25" width="80" height="30" rx="5" fill="#222"/><rect x="118" y="25" width="10" height="30" fill="#ddd"/>'+X(30,30,'A',IK,12)+X(170,30,'K',IK,12)+X(100,72,T('Real part (band = K)','အစစ် (အစင်း = K)'),IK,10)+
 pa('M200,40 H236 M246,40 H285')+dio(236,40)+X(205,30,'A',IK,12)+X(280,30,'K',IK,12)+X(242,72,T('Symbol','သင်္ကေတ'),IK,10)+
 '<rect x="80" y="92" width="80" height="28" fill="#e57373"/><rect x="160" y="92" width="80" height="28" fill="#64b5f6"/>'+X(120,111,'P','#000',13)+X(200,111,'N','#000',13)+X(160,135,T('PN junction','PN junction'),IK,10),
 'Diode: package, symbol and PN junction','Diode: ပုံသဏ္ဌာန်၊ သင်္ကေတ နဲ့ PN junction');},
zenf(){return fig(155,
 leg('M15,45 H45 M105,45 H135')+'<rect x="45" y="33" width="60" height="24" rx="10" fill="#c96a3b"/><rect x="88" y="33" width="8" height="24" fill="#111"/>'+X(75,75,'5V1 Zener',IK,10)+
 pa('M170,45 H215 M225,45 H275')+dio(215,45,1)+X(225,75,T('Symbol','သင်္ကေတ'),IK,10)+
 pa('M40,100 H70 M120,100 H290 M200,100 V104 M200,128 V140 M40,140 H290')+'<rect x="70" y="92" width="50" height="16" '+SK+'/>'+
 '<g transform="rotate(-90 200 116)">'+dio(200,116,1)+'</g>'+X(95,90,'R',IK,12)+X(34,104,'+',IK,13,'end')+X(34,144,'−',IK,13,'end')+X(292,94,'Vout',IK,11,'end'),
 'Zener diode and the basic regulator circuit','Zener diode နဲ့ အခြေခံ regulator circuit');},
ledf(){return fig(140,
 '<path d="M55,75 V40 Q55,12 80,12 Q105,12 105,40 V75 Z" fill="#e53935" opacity=".85"/><rect x="50" y="72" width="55" height="8" fill="#b71c1c"/>'+
 leg('M68,80 V128 M92,80 V112')+X(58,128,'+',IK,13)+X(102,114,'−',IK,13)+
 pa('M180,70 H215 M225,70 H285')+dio(215,70)+rays(215,52)+X(190,92,'A (+)',IK,11)+X(270,92,'K (−)',IK,11),
 '5 mm LED (long leg = +) and symbol','5 mm LED (ခြေရှည် = +) နဲ့ သင်္ကေတ');},
rectf(){const d=(x,y,a)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+dio(x,y)+'</g>';
 return fig(175,
 pa('M100,20 L170,85 L100,150 L30,85 Z')+d(65,52,-43)+d(135,52,43)+d(65,118,43)+d(135,118,-43)+
 pa('M100,20 H12 M100,150 H12 M170,85 H200 M30,85 V165 H200')+X(10,36,'~',IK,16,'start')+X(10,142,'~',IK,16,'start')+X(192,78,'+',IK,14)+X(192,158,'−',IK,14)+
 '<rect x="225" y="40" width="70" height="70" rx="6" fill="#222"/>'+X(260,62,'+ ~ ~ −','#fff',12)+X(260,88,'KBPC','#fff',11)+leg('M237,110 V135 M252,110 V135 M268,110 V135 M283,110 V135')+X(260,155,T('Bridge package','Bridge package'),IK,10),
 'Bridge rectifier: circuit and ready-made part','Bridge rectifier: circuit နဲ့ အသင့်ပစ္စည်း');},
regf(){return fig(165,
 '<rect x="35" y="10" width="60" height="30" fill="#bbb"/><circle cx="65" cy="23" r="7" fill="var(--card)"/><rect x="30" y="40" width="70" height="55" rx="3" fill="#222"/>'+X(65,72,'7805','#fff',14)+
 leg('M45,95 V130 M65,95 V130 M85,95 V130')+X(45,143,'IN',IK,9)+X(65,155,'GND',IK,9)+X(85,143,'OUT',IK,9)+
 '<rect x="170" y="35" width="90" height="45" '+SK+'/>'+pa('M130,55 H170 M260,55 H305 M215,80 V125')+X(215,62,'REG',IK,12)+X(148,47,'IN',IK,10)+X(285,47,'OUT',IK,10)+X(215,142,'GND / ADJ',IK,10),
 'Regulator in a TO-220 package and its block symbol','TO-220 package regulator နဲ့ block သင်္ကေတ');},
bjtf(){const sym=(x,pnp)=>'<circle cx="'+x+'" cy="65" r="32" '+SK+'/>'+
  pa('M'+(x-48)+',65 H'+(x-10)+' M'+(x-10)+',45 V85 M'+(x-10)+',55 L'+(x+14)+',37 V18 M'+(x-10)+',75 L'+(x+14)+',93 V112')+
  (pnp?'<path d="M'+(x-9)+',76 L'+(x+3)+',79 L'+(x-2)+',87 Z" fill="var(--ink)"/>':'<path d="M'+(x+11)+',91 L'+(x-1)+',88 L'+(x+4)+',80 Z" fill="var(--ink)"/>')+
  X(x-44,58,'B',IK,11)+X(x+24,24,'C',IK,11)+X(x+24,112,'E',IK,11)+X(x,130,pnp?'PNP':'NPN',IK,11);
 return fig(140,
 '<path d="M15,30 Q45,5 75,30 V65 H15 Z" fill="#222"/>'+X(45,48,'2N2222','#fff',10)+leg('M28,65 V105 M45,65 V105 M62,65 V105')+X(45,128,'TO-92',IK,10)+
 sym(150,0)+sym(260,1),
 'Small transistor (pin order depends on the part) and symbols','Transistor သေး (pin စီပုံက ပစ္စည်းအလိုက် ကွဲ) နဲ့ သင်္ကေတများ');},
mosf(){return fig(155,
 '<rect x="35" y="10" width="60" height="28" fill="#bbb"/><circle cx="65" cy="22" r="7" fill="var(--card)"/><rect x="30" y="38" width="70" height="52" rx="3" fill="#222"/>'+X(65,68,'IRLZ44N','#fff',11)+
 leg('M45,90 V125 M65,90 V125 M85,90 V125')+X(45,140,'G',IK,11)+X(65,140,'D',IK,11)+X(85,140,'S',IK,11)+
 pa('M160,95 H190 V45 M200,40 V55 M200,62 V78 M200,85 V100 M200,47 H235 V20 M200,92 H235 V120 M200,70 H235 V92')+
 '<path d="M202,70 L214,64 V76 Z" fill="var(--ink)"/>'+pa('M235,35 H265 V105 H235 M256,66 H274','stroke="var(--ink)" stroke-width="1.5" fill="none"')+'<path d="M265,66 L258,77 H272 Z" fill="var(--ink)"/>'+
 X(155,90,'G',IK,11)+X(245,24,'D',IK,11)+X(245,124,'S',IK,11)+X(220,145,T('N-channel symbol','N-channel သင်္ကေတ'),IK,10),
 'MOSFET in TO-220 and the N-channel symbol with body diode','TO-220 MOSFET နဲ့ body diode ပါ N-channel သင်္ကေတ');},
thyf(){return fig(140,
 /* SCR */
 pa('M10,55 H42 M52,55 H95 M52,60 L66,82 H78')+dio(42,55)+X(14,45,'A',IK,11)+X(90,45,'K',IK,11)+X(84,86,'G',IK,11)+X(52,115,'SCR',IK,12)+
 /* TRIAC */
 pa('M115,55 H142 M142,30 V80 M168,30 V80 M168,55 H200 M168,70 L180,90 H192')+'<path d="M143,32 L167,44 L143,56 Z M167,54 L143,66 L167,78 Z" fill="var(--ink)"/>'+X(120,45,'MT1',IK,9)+X(194,45,'MT2',IK,9)+X(197,94,'G',IK,11)+X(155,115,'TRIAC',IK,12)+
 /* IGBT */
 pa('M220,65 H245 M245,45 V85 M253,42 V88 M253,52 L285,35 V15 M253,78 L285,95 V115')+'<path d="M283,94 L271,93 L276,84 Z" fill="var(--ink)"/>'+X(224,57,'G',IK,11)+X(298,24,'C',IK,11)+X(298,112,'E',IK,11)+X(255,115,'IGBT',IK,12),
 'Symbols of SCR, TRIAC and IGBT','SCR, TRIAC, IGBT သင်္ကေတများ');},
optof(){return fig(155,
 '<rect x="15" y="35" width="70" height="60" rx="4" fill="#222"/><circle cx="25" cy="45" r="3" fill="#ddd"/>'+X(50,70,'PC817','#fff',11)+leg('M30,35 V18 M70,35 V18 M30,95 V112 M70,95 V112')+X(50,132,'DIP-4',IK,10)+
 '<rect x="135" y="20" width="160" height="100" rx="6" '+SK+'/>'+pa('M112,40 H165 V58 M165,70 V100 H112')+'<g transform="rotate(90 165 64)">'+dio(165,64)+'</g>'+rays(186,72)+
 pa('M240,48 V92 M240,60 L268,40 H312 M240,80 L268,100 H312')+'<path d="M266,99 L254,95 L261,87 Z" fill="var(--ink)"/>'+
 ln(215,12,215,128,'stroke="var(--acc2)" stroke-width="2" stroke-dasharray="6 4"')+X(215,145,T('Isolation barrier','Isolation အကာ'),IK,10),
 'Optocoupler package and inside symbol','Optocoupler ပုံနဲ့ အတွင်း သင်္ကေတ');}
});
}
