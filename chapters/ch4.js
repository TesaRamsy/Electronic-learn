/* Chapter 4: Analog
 Lessons: opamp, opcfg, comp, ampcl, filt, t555, cond, adc, dac
 New widgets: opw, cfgw, cmpw, clsw, flw, ne555w, condw, adcw, dacw
 New figures: opf, cfgf, cmpf, clsf, filf, f555, condf, adcf, dacf
 Widgets and figures for this chapter are defined at the bottom of this file (inside a block, so no new globals). */
addLessons('c4',[
{id:'opamp',t:{en:'The op-amp',my:'Op-amp'},b:{
en:`<p>An operational amplifier (op-amp) amplifies the <b>difference</b> between its two inputs by a very large number.</p>
<div data-fig="opf"></div>
<div class="f">V<sub>out</sub> = A × (V<sub>+</sub> − V<sub>−</sub>)</div>
<p>A is about 100 000 or more. The output cannot go past the supply rails, so without feedback it sits at one rail or the other. With <b>negative feedback</b> (output connected back to the − input) two rules apply:</p>
<p>1. V<sub>+</sub> ≈ V<sub>−</sub><br>2. The inputs draw almost no current.</p>
<div class="ex"><b class="t">Example</b>A = 100 000, V<sub>+</sub> − V<sub>−</sub> = 50 µV.<br>V<sub>out</sub> = 100 000 × 0.00005 = <b>5 V</b></div>
<p>Open loop (no feedback): a difference of a fraction of a millivolt already hits a rail.</p>
<div data-w="opw"></div>`,
my:`<p>Operational amplifier (op-amp) က input နှစ်ခုရဲ့ <b>ခြားနားချက်</b> ကို အဆပေါင်းများစွာ ချဲ့ပေးတယ်။</p>
<div data-fig="opf"></div>
<div class="f">V<sub>out</sub> = A × (V<sub>+</sub> − V<sub>−</sub>)</div>
<p>A က 100 000 ဒါမှမဟုတ် ပိုတယ်။ Output က supply rail ထက် မကျော်နိုင်လို့ feedback မရှိရင် rail တစ်ဖက်ဖက်မှာ ကပ်နေတယ်။ <b>Negative feedback</b> (output ကို − input ဆီ ပြန်ဆက်) ရှိရင် စည်းမျဉ်း ၂ ခု သုံးလို့ရတယ်။</p>
<p>1. V<sub>+</sub> ≈ V<sub>−</sub><br>2. Input တွေက လျှပ်စီး မစားသလောက်ပဲ။</p>
<div class="ex"><b class="t">ဥပမာ</b>A = 100 000, V<sub>+</sub> − V<sub>−</sub> = 50 µV။<br>V<sub>out</sub> = 100 000 × 0.00005 = <b>5 V</b></div>
<p>Open loop (feedback မရှိ): millivolt ရဲ့ အစိတ်အပိုင်းလေး ကွာရုံနဲ့ rail ကို ရောက်သွားတယ်။</p>
<div data-w="opw"></div>`}},

{id:'opcfg',t:{en:'Basic op-amp circuits',my:'Op-amp အခြေခံ Circuit များ'},b:{
en:`<p>Two resistors set the gain exactly, no matter what A is.</p>
<div data-fig="cfgf"></div>
<div class="f">Inverting: V<sub>out</sub> = −(R<sub>f</sub> / R<sub>in</sub>) × V<sub>in</sub><br>Non-inverting: V<sub>out</sub> = (1 + R<sub>f</sub> / R<sub>g</sub>) × V<sub>in</sub><br>Buffer: V<sub>out</sub> = V<sub>in</sub></div>
<p>The <b>buffer</b> (voltage follower) does not amplify voltage. It lets a weak source drive a load without the voltage dropping.</p>
<div class="ex"><b class="t">Example</b>R<sub>in</sub> = 10 kΩ, R<sub>f</sub> = 100 kΩ, V<sub>in</sub> = 0.2 V.<br>Inverting: V<sub>out</sub> = −10 × 0.2 = <b>−2 V</b><br>Non-inverting with R<sub>g</sub> = 10 kΩ: 11 × 0.2 = <b>2.2 V</b></div>
<div data-w="cfgw"></div>`,
my:`<p>A ဘယ်လောက်ပဲဖြစ်ဖြစ် resistor နှစ်လုံးက gain ကို တိကျစွာ သတ်မှတ်ပေးတယ်။</p>
<div data-fig="cfgf"></div>
<div class="f">Inverting: V<sub>out</sub> = −(R<sub>f</sub> / R<sub>in</sub>) × V<sub>in</sub><br>Non-inverting: V<sub>out</sub> = (1 + R<sub>f</sub> / R<sub>g</sub>) × V<sub>in</sub><br>Buffer: V<sub>out</sub> = V<sub>in</sub></div>
<p><b>Buffer</b> (voltage follower) က ဗို့အားကို မချဲ့ဘူး။ အားနည်းတဲ့ source ကနေ load ကို ဗို့အားမကျဘဲ မောင်းနိုင်အောင် ကူပေးတယ်။</p>
<div class="ex"><b class="t">ဥပမာ</b>R<sub>in</sub> = 10 kΩ, R<sub>f</sub> = 100 kΩ, V<sub>in</sub> = 0.2 V။<br>Inverting: V<sub>out</sub> = −10 × 0.2 = <b>−2 V</b><br>R<sub>g</sub> = 10 kΩ နဲ့ Non-inverting: 11 × 0.2 = <b>2.2 V</b></div>
<div data-w="cfgw"></div>`}},

{id:'comp',t:{en:'Comparators and hysteresis',my:'Comparator နဲ့ Hysteresis'},b:{
en:`<p>A <b>comparator</b> answers one question: is V<sub>+</sub> higher than V<sub>−</sub>? Yes → output HIGH, no → LOW.</p>
<div data-fig="cmpf"></div>
<p>The common <b>LM393</b> has an open-collector output, so it needs a pull-up resistor.</p>
<p>A noisy signal near the reference makes the output chatter. <b>Hysteresis</b> (a Schmitt trigger) uses two thresholds: one to switch on, a lower one to switch off.</p>
<div class="f">Switch on at V<sub>ref</sub> + H/2 &nbsp;&nbsp; switch off at V<sub>ref</sub> − H/2</div>
<div class="ex"><b class="t">Example</b>Reference 2.5 V, hysteresis 0.2 V.<br>ON above <b>2.6 V</b>, OFF below <b>2.4 V</b>. In between it keeps its last state.</div>
<p>Move V<sub>in</sub> up and down slowly:</p>
<div data-w="cmpw"></div>`,
my:`<p><b>Comparator</b> က မေးခွန်းတစ်ခုပဲ ဖြေတယ်: V<sub>+</sub> က V<sub>−</sub> ထက် မြင့်လား။ ဟုတ်ရင် output HIGH၊ မဟုတ်ရင် LOW။</p>
<div data-fig="cmpf"></div>
<p>အသုံးများတဲ့ <b>LM393</b> က open-collector output ဖြစ်လို့ pull-up resistor လိုတယ်။</p>
<p>Reference အနီးမှာ noise ပါတဲ့ signal ဆိုရင် output က တဖျတ်ဖျတ် ခုန်တယ်။ <b>Hysteresis</b> (Schmitt trigger) က threshold နှစ်ခု သုံးတယ်: ဖွင့်ဖို့ တစ်ခု၊ ပိတ်ဖို့ ပိုနိမ့်တဲ့ တစ်ခု။</p>
<div class="f">V<sub>ref</sub> + H/2 မှာ ဖွင့် &nbsp;&nbsp; V<sub>ref</sub> − H/2 မှာ ပိတ်</div>
<div class="ex"><b class="t">ဥပမာ</b>Reference 2.5 V, hysteresis 0.2 V။<br><b>2.6 V</b> အထက်မှာ ON၊ <b>2.4 V</b> အောက်မှာ OFF။ ကြားမှာဆို နောက်ဆုံးအခြေအနေအတိုင်း နေတယ်။</div>
<p>V<sub>in</sub> ကို ဖြည်းဖြည်း တင်ချကြည့်ပါ။</p>
<div data-w="cmpw"></div>`}},

{id:'ampcl',t:{en:'Amplifier classes',my:'Amplifier Class များ'},b:{
en:`<p>A power amplifier takes power from the supply and delivers part of it to the load. The rest becomes heat. The <b>class</b> says how long the output transistor conducts.</p>
<div data-fig="clsf"></div>
<table><tr><th>Class</th><th>Conducts</th><th>Efficiency</th></tr>
<tr><td>A</td><td>100% of the wave</td><td>≤ 25–50%, hot, cleanest</td></tr>
<tr><td>B</td><td>50% each of 2 transistors</td><td>≤ 78%, crossover distortion</td></tr>
<tr><td>AB</td><td>a bit over 50%</td><td>≈ 50–70%, audio standard</td></tr>
<tr><td>D</td><td>switching (PWM)</td><td>≈ 85–95%, small and cool</td></tr></table>
<div class="f">P<sub>in</sub> = P<sub>out</sub> / η &nbsp;&nbsp; Heat = P<sub>in</sub> − P<sub>out</sub></div>
<div class="ex"><b class="t">Example</b>20 W output, class D at 90%.<br>P<sub>in</sub> = 20 / 0.9 = 22.2 W, heat = <b>2.2 W</b><br>Class AB at 60%: P<sub>in</sub> = 33.3 W, heat = <b>13.3 W</b></div>
<div data-w="clsw"></div>`,
my:`<p>Power amplifier က supply ကနေ ပါဝါယူပြီး တချို့ကို load ဆီ ပေးတယ်။ ကျန်တာက အပူဖြစ်သွားတယ်။ <b>Class</b> က output transistor ဘယ်လောက်ကြာ စီးသလဲကို ပြောတာပါ။</p>
<div data-fig="clsf"></div>
<table><tr><th>Class</th><th>စီးတဲ့အချိန်</th><th>Efficiency</th></tr>
<tr><td>A</td><td>လှိုင်း 100%</td><td>≤ 25–50%၊ ပူ၊ အသန့်ဆုံး</td></tr>
<tr><td>B</td><td>transistor ၂ လုံး 50% စီ</td><td>≤ 78%၊ crossover distortion ရှိ</td></tr>
<tr><td>AB</td><td>50% ထက် နည်းနည်းပို</td><td>≈ 50–70%၊ audio မှာ အများသုံး</td></tr>
<tr><td>D</td><td>switching (PWM)</td><td>≈ 85–95%၊ သေးပြီး အေး</td></tr></table>
<div class="f">P<sub>in</sub> = P<sub>out</sub> / η &nbsp;&nbsp; အပူ = P<sub>in</sub> − P<sub>out</sub></div>
<div class="ex"><b class="t">ဥပမာ</b>Output 20 W၊ class D 90%။<br>P<sub>in</sub> = 20 / 0.9 = 22.2 W, အပူ = <b>2.2 W</b><br>Class AB 60%: P<sub>in</sub> = 33.3 W, အပူ = <b>13.3 W</b></div>
<div data-w="clsw"></div>`}},

{id:'filt',t:{en:'Filters',my:'Filter'},b:{
en:`<p>A filter passes some frequencies and reduces others.</p>
<div data-fig="filf"></div>
<p>• <b>Low-pass</b>: keeps slow signals, removes noise.<br>• <b>High-pass</b>: removes DC and slow drift.<br>• <b>Band-pass</b>: keeps one range.</p>
<div class="f">RC cut-off: f<sub>c</sub> = 1 / (2π R C)</div>
<p>At f<sub>c</sub> the output is <b>0.707</b> of the input (−3 dB). Beyond it, one RC stage falls 10 times for each 10 times change in frequency (−20 dB/decade).</p>
<div class="ex"><b class="t">Example</b>R = 1.6 kΩ, C = 100 nF.<br>f<sub>c</sub> = 1 / (2π × 1600 × 0.0000001) ≈ <b>995 Hz</b></div>
<div data-w="flw"></div>`,
my:`<p>Filter က frequency တချို့ကို ဖြတ်ခွင့်ပေးပြီး တချို့ကို လျှော့ချတယ်။</p>
<div data-fig="filf"></div>
<p>• <b>Low-pass</b>: နှေးတဲ့ signal ကို ထားပြီး noise ကို ဖယ်တယ်။<br>• <b>High-pass</b>: DC နဲ့ ဖြည်းဖြည်းရွေ့တဲ့ drift ကို ဖယ်တယ်။<br>• <b>Band-pass</b>: အပိုင်းအခြားတစ်ခုကိုပဲ ထားတယ်။</p>
<div class="f">RC cut-off: f<sub>c</sub> = 1 / (2π R C)</div>
<p>f<sub>c</sub> မှာ output က input ရဲ့ <b>0.707</b> (−3 dB)။ အဲဒီထက်ကျော်ရင် RC တစ်ဆင့်က frequency ၁၀ ဆ ပြောင်းတိုင်း ၁၀ ဆ ကျတယ် (−20 dB/decade)။</p>
<div class="ex"><b class="t">ဥပမာ</b>R = 1.6 kΩ, C = 100 nF။<br>f<sub>c</sub> = 1 / (2π × 1600 × 0.0000001) ≈ <b>995 Hz</b></div>
<div data-w="flw"></div>`}},

{id:'t555',t:{en:'Oscillators and the 555 timer',my:'Oscillator နဲ့ 555 Timer'},b:{
en:`<p>An <b>oscillator</b> makes a repeating signal by itself. The <b>555</b> timer does it with two resistors and a capacitor.</p>
<div data-fig="f555"></div>
<p>• <b>Astable</b>: square wave that never stops.<br>• <b>Monostable</b>: one pulse for each trigger.</p>
<div class="f">Astable: f = 1.44 / ((R1 + 2R2) × C)<br>Duty = (R1 + R2) / (R1 + 2R2)<br>Monostable: t = 1.1 × R × C</div>
<div class="ex"><b class="t">Example</b>R1 = 1 kΩ, R2 = 10 kΩ, C = 10 µF.<br>f = 1.44 / (21 000 × 0.00001) = <b>6.9 Hz</b><br>Duty = 11 / 21 = <b>52%</b></div>
<p>For an accurate clock use a <b>crystal</b> oscillator. A 555 is only as accurate as its R and C.</p>
<div data-w="ne555w"></div>`,
my:`<p><b>Oscillator</b> က ထပ်ခါထပ်ခါ ဖြစ်တဲ့ signal ကို သူ့ဘာသာ ထုတ်ပေးတယ်။ <b>555</b> timer က resistor နှစ်လုံးနဲ့ capacitor တစ်လုံးနဲ့ လုပ်ပေးနိုင်တယ်။</p>
<div data-fig="f555"></div>
<p>• <b>Astable</b>: မရပ်တမ်း ထွက်တဲ့ square wave။<br>• <b>Monostable</b>: trigger တစ်ခါ ပေးရင် pulse တစ်ခု။</p>
<div class="f">Astable: f = 1.44 / ((R1 + 2R2) × C)<br>Duty = (R1 + R2) / (R1 + 2R2)<br>Monostable: t = 1.1 × R × C</div>
<div class="ex"><b class="t">ဥပမာ</b>R1 = 1 kΩ, R2 = 10 kΩ, C = 10 µF။<br>f = 1.44 / (21 000 × 0.00001) = <b>6.9 Hz</b><br>Duty = 11 / 21 = <b>52%</b></div>
<p>တိကျတဲ့ clock လိုရင် <b>crystal</b> oscillator သုံးပါ။ 555 ရဲ့ တိကျမှုက R နဲ့ C ပေါ်မှာပဲ မူတည်တယ်။</p>
<div data-w="ne555w"></div>`}},

{id:'cond',t:{en:'Signal conditioning and 4-20 mA',my:'Signal Conditioning နဲ့ 4-20 mA'},b:{
en:`<p>A sensor signal is rarely ready for an ADC. <b>Signal conditioning</b> amplifies, shifts, filters and protects it.</p>
<div data-fig="condf"></div>
<p>Industry often sends values as a current of <b>4-20 mA</b>. Current is the same everywhere in the loop, so long wires do not change it. 4 mA means zero; 0 mA means something is broken.</p>
<div class="f">V = I × R<sub>shunt</sub><br>Value = Min + (I − 4) / 16 × (Max − Min)</div>
<div class="ex"><b class="t">Example</b>0-100 °C transmitter reads 12 mA, shunt 150 Ω.<br>V = 0.012 × 150 = <b>1.8 V</b> at the ADC<br>T = 0 + (12 − 4) / 16 × 100 = <b>50 °C</b></div>
<div data-w="condw"></div>`,
my:`<p>Sensor signal က ADC ထဲ တန်းထည့်လို့ရတာ ရှားတယ်။ <b>Signal conditioning</b> က ချဲ့တယ်၊ ရွှေ့တယ်၊ filter လုပ်တယ်၊ ကာကွယ်ပေးတယ်။</p>
<div data-fig="condf"></div>
<p>စက်ရုံတွေမှာ တန်ဖိုးကို <b>4-20 mA</b> လျှပ်စီးအနေနဲ့ ပို့လေ့ရှိတယ်။ Loop တစ်ခုလုံးမှာ လျှပ်စီးက တူညီလို့ ကြိုးရှည်လည်း မပြောင်းဘူး။ 4 mA က သုည၊ 0 mA ဆိုရင် တစ်ခုခု ပျက်နေပြီ။</p>
<div class="f">V = I × R<sub>shunt</sub><br>Value = Min + (I − 4) / 16 × (Max − Min)</div>
<div class="ex"><b class="t">ဥပမာ</b>0-100 °C transmitter က 12 mA ပြတယ်၊ shunt 150 Ω။<br>ADC မှာ V = 0.012 × 150 = <b>1.8 V</b><br>T = 0 + (12 − 4) / 16 × 100 = <b>50 °C</b></div>
<div data-w="condw"></div>`}},

{id:'adc',t:{en:'ADC: analog to digital',my:'ADC: Analog ကို Digital ပြောင်းခြင်း'},b:{
en:`<p>An <b>ADC</b> measures a voltage and gives a number.</p>
<div data-fig="adcf"></div>
<div class="f">Step = V<sub>ref</sub> / 2<sup>n</sup> &nbsp;&nbsp; Code = V<sub>in</sub> / Step</div>
<p>n = number of bits. More bits means smaller steps. The code goes from 0 to 2<sup>n</sup> − 1.</p>
<p><b>Sampling rate</b> must be more than 2 × the highest signal frequency, or a false low frequency appears (aliasing).</p>
<div class="ex"><b class="t">Example</b>12-bit ADC, V<sub>ref</sub> = 3.3 V, input 1.65 V.<br>Step = 3.3 / 4096 = 0.806 mV<br>Code = 1.65 / 0.000806 = <b>2048</b></div>
<div data-w="adcw"></div>`,
my:`<p><b>ADC</b> က ဗို့အားကို တိုင်းပြီး ဂဏန်းတစ်ခု ပေးတယ်။</p>
<div data-fig="adcf"></div>
<div class="f">Step = V<sub>ref</sub> / 2<sup>n</sup> &nbsp;&nbsp; Code = V<sub>in</sub> / Step</div>
<p>n = bit အရေအတွက်။ Bit များရင် အဆင့်တွေ ပိုသေးတယ်။ Code က 0 ကနေ 2<sup>n</sup> − 1 အထိ။</p>
<p><b>Sampling rate</b> က signal ရဲ့ အမြင့်ဆုံး frequency ၂ ဆထက် များရမယ်၊ မဟုတ်ရင် မရှိတဲ့ frequency အနိမ့်တစ်ခု ပေါ်လာတယ် (aliasing)။</p>
<div class="ex"><b class="t">ဥပမာ</b>12-bit ADC, V<sub>ref</sub> = 3.3 V, input 1.65 V။<br>Step = 3.3 / 4096 = 0.806 mV<br>Code = 1.65 / 0.000806 = <b>2048</b></div>
<div data-w="adcw"></div>`}},

{id:'dac',t:{en:'DAC and PWM output',my:'DAC နဲ့ PWM Output'},b:{
en:`<p>A <b>DAC</b> does the reverse of an ADC: a number in, a voltage out.</p>
<div data-fig="dacf"></div>
<div class="f">V<sub>out</sub> = Code / 2<sup>n</sup> × V<sub>ref</sub></div>
<p>Many MCUs have no DAC. They use <b>PWM</b>: switch a pin on and off quickly, then smooth it with an RC low-pass filter.</p>
<div class="f">PWM average: V = Duty × V<sub>supply</sub></div>
<div class="ex"><b class="t">Example</b>8-bit DAC, 3.3 V, code 128: V = 128 / 256 × 3.3 = <b>1.65 V</b><br>PWM 3.3 V at 25% duty: V = <b>0.825 V</b></div>
<div data-w="dacw"></div>`,
my:`<p><b>DAC</b> က ADC ရဲ့ ပြောင်းပြန်: ဂဏန်းထည့်ရင် ဗို့အား ထွက်တယ်။</p>
<div data-fig="dacf"></div>
<div class="f">V<sub>out</sub> = Code / 2<sup>n</sup> × V<sub>ref</sub></div>
<p>MCU တော်တော်များများမှာ DAC မပါဘူး။ <b>PWM</b> သုံးကြတယ်: pin ကို အမြန်ဖွင့်ပိတ်ပြီး RC low-pass filter နဲ့ ချောအောင် လုပ်တယ်။</p>
<div class="f">PWM ပျမ်းမျှ: V = Duty × V<sub>supply</sub></div>
<div class="ex"><b class="t">ဥပမာ</b>8-bit DAC, 3.3 V, code 128: V = 128 / 256 × 3.3 = <b>1.65 V</b><br>PWM 3.3 V, duty 25%: V = <b>0.825 V</b></div>
<div data-w="dacw"></div>`}}
],{
opamp:{
en:{k:['The op-amp amplifies V<sub>+</sub> − V<sub>−</sub> by about 100 000 or more.','The output is limited by the supply rails.','With negative feedback: V<sub>+</sub> ≈ V<sub>−</sub> and no input current.'],
 u:['Amplifying small sensor signals (load cell, thermocouple)','Buffers and filters in front of ADCs','Current sensing across a shunt']},
my:{k:['Op-amp က V<sub>+</sub> − V<sub>−</sub> ကို 100 000 ဆနဲ့အထက် ချဲ့တယ်။','Output က supply rail ထက် မကျော်နိုင်ဘူး။','Negative feedback ရှိရင်: V<sub>+</sub> ≈ V<sub>−</sub>၊ input လျှပ်စီး မရှိသလောက်။'],
 u:['Sensor signal သေးသေး ချဲ့ခြင်း (load cell, thermocouple)','ADC ရှေ့က buffer နဲ့ filter','Shunt ပေါ်က ဗို့အားနဲ့ လျှပ်စီး တိုင်းခြင်း']}},
opcfg:{
en:{k:['Inverting gain = −R<sub>f</sub>/R<sub>in</sub>.','Non-inverting gain = 1 + R<sub>f</sub>/R<sub>g</sub>.','A buffer has gain 1 and isolates the source from the load.'],
 u:['Scaling 0-100 mV sensors to 0-3.3 V','Buffering high-resistance voltage dividers','Summing and difference amplifiers in controllers']},
my:{k:['Inverting gain = −R<sub>f</sub>/R<sub>in</sub>။','Non-inverting gain = 1 + R<sub>f</sub>/R<sub>g</sub>။','Buffer က gain 1 ဖြစ်ပြီး source ကို load ကနေ ခွဲထားပေးတယ်။'],
 u:['0-100 mV sensor ကို 0-3.3 V အထိ ချဲ့ခြင်း','Resistance မြင့်တဲ့ voltage divider ကို buffer လုပ်ခြင်း','Controller ထဲက summing နဲ့ difference amplifier']}},
comp:{
en:{k:['Output is HIGH when V<sub>+</sub> > V<sub>−</sub>.','Hysteresis gives two thresholds and stops chatter.','Open-collector outputs need a pull-up.'],
 u:['Over-temperature and low-battery alarms','Light-dark switching with an LDR','Cleaning up slow sensor signals for PLC or MCU inputs']},
my:{k:['V<sub>+</sub> > V<sub>−</sub> ဆိုရင် output HIGH။','Hysteresis က threshold နှစ်ခုပေးပြီး ခုန်တာကို တားတယ်။','Open-collector output က pull-up လိုတယ်။'],
 u:['အပူလွန်နဲ့ battery အားနည်း alarm','LDR နဲ့ အလင်း/အမှောင် switch','PLC ဒါမှမဟုတ် MCU input အတွက် နှေးတဲ့ sensor signal ကို သန့်စင်ခြင်း']}},
ampcl:{
en:{k:['Class A is clean but wasteful, D is efficient.','AB removes most of the crossover distortion of B.','Heat = P<sub>out</sub>/η − P<sub>out</sub> sets the heatsink size.'],
 u:['Audio amplifiers and alarm horns','Class D speaker modules on IoT boards','Driver stages for actuators']},
my:{k:['Class A က သန့်ပေမဲ့ ပါဝါဖြုန်းတယ်၊ D က efficiency ကောင်းတယ်။','AB က B ရဲ့ crossover distortion အများစုကို ဖယ်ပေးတယ်။','အပူ = P<sub>out</sub>/η − P<sub>out</sub> က heatsink အရွယ်ကို သတ်မှတ်တယ်။'],
 u:['Audio amplifier နဲ့ alarm horn','IoT board ပေါ်က class D speaker module','Actuator driver အပိုင်း']}},
filt:{
en:{k:['f<sub>c</sub> = 1 / (2πRC).','At f<sub>c</sub> the output is 0.707 (−3 dB).','One RC stage falls 20 dB per decade.'],
 u:['Removing motor noise from sensor wires','Anti-aliasing before an ADC','Turning PWM into a smooth voltage']},
my:{k:['f<sub>c</sub> = 1 / (2πRC)။','f<sub>c</sub> မှာ output က 0.707 (−3 dB)။','RC တစ်ဆင့်က decade တစ်ခုမှာ 20 dB ကျတယ်။'],
 u:['Sensor ကြိုးပေါ်က မော်တာ noise ဖယ်ခြင်း','ADC ရှေ့က anti-aliasing','PWM ကို ချောမွေ့တဲ့ ဗို့အား ပြောင်းခြင်း']}},
t555:{
en:{k:['Astable: f = 1.44 / ((R1 + 2R2)C).','Monostable: t = 1.1 RC.','Use a crystal when timing must be accurate.'],
 u:['Blinkers, buzzers and simple PWM','Off-delay or pulse-stretching circuits','Watchdog-style timeouts in simple machines']},
my:{k:['Astable: f = 1.44 / ((R1 + 2R2)C)။','Monostable: t = 1.1 RC။','အချိန်တိကျဖို့လိုရင် crystal သုံးပါ။'],
 u:['မီးမှိတ်တုတ်၊ buzzer နဲ့ ရိုးရိုး PWM','Off-delay ဒါမှမဟုတ် pulse ဆွဲဆန့်တဲ့ circuit','ရိုးရိုးစက်တွေမှာ watchdog လို timeout']}},
cond:{
en:{k:['Condition a signal to fit the ADC range and protect it.','4-20 mA resists wire resistance and noise.','Below about 3.6 mA means a fault or broken wire.'],
 u:['Pressure, level and flow transmitters into PLC analog cards','0-10 V signals to VFDs','IoT data loggers reading industrial sensors']},
my:{k:['Signal ကို ADC range နဲ့ ကိုက်အောင် ပြင်ပြီး ကာကွယ်ပါ။','4-20 mA က ကြိုး resistance နဲ့ noise ဒဏ်ခံနိုင်တယ်။','3.6 mA လောက်အောက်ဆို fault ဒါမှမဟုတ် ကြိုးပြတ်။'],
 u:['PLC analog card ဆီသွားတဲ့ pressure, level, flow transmitter','VFD ဆီ 0-10 V signal','စက်ရုံ sensor ဖတ်တဲ့ IoT data logger']}},
adc:{
en:{k:['Step = V<sub>ref</sub> / 2<sup>n</sup>.','Sample faster than 2 × the highest frequency.','Accuracy also depends on V<sub>ref</sub> and noise, not just bits.'],
 u:['Reading analog sensors with an MCU','PLC analog input modules','Battery voltage monitoring in BMS']},
my:{k:['Step = V<sub>ref</sub> / 2<sup>n</sup>။','အမြင့်ဆုံး frequency ၂ ဆထက် မြန်မြန် sample လုပ်ပါ။','တိကျမှုက bit တင်မက V<sub>ref</sub> နဲ့ noise ပေါ်လည်း မူတည်တယ်။'],
 u:['MCU နဲ့ analog sensor ဖတ်ခြင်း','PLC analog input module','BMS မှာ battery ဗို့အား စောင့်ကြည့်ခြင်း']}},
dac:{
en:{k:['V<sub>out</sub> = Code / 2<sup>n</sup> × V<sub>ref</sub>.','PWM plus RC filter is a cheap DAC.','A DAC or filter output usually needs a buffer to drive a load.'],
 u:['0-10 V speed reference for a VFD','Audio and waveform generation','LED dimming and heater power with PWM']},
my:{k:['V<sub>out</sub> = Code / 2<sup>n</sup> × V<sub>ref</sub>။','PWM + RC filter က ဈေးပေါတဲ့ DAC ပါ။','DAC ဒါမှမဟုတ် filter output က load မောင်းဖို့ buffer လိုတတ်တယ်။'],
 u:['VFD အတွက် 0-10 V speed reference','Audio နဲ့ waveform ထုတ်ခြင်း','PWM နဲ့ LED အလင်းချိန်ခြင်း၊ heater ပါဝါ ထိန်းခြင်း']}}
},{
opamp:[
[0,"A = 100 000 and V<sub>+</sub> − V<sub>−</sub> = 20 µV. Find V<sub>out</sub>.","A = 100 000၊ V<sub>+</sub> − V<sub>−</sub> = 20 µV။ V<sub>out</sub> ရှာပါ။","V<sub>out</sub> = 100 000 × 0.00002 = <b>2 V</b>","V<sub>out</sub> = 100 000 × 0.00002 = <b>2 V</b>"],
[1,"Supply ±12 V, open loop, V<sub>+</sub> is 1 mV above V<sub>−</sub>. What is the output?","Supply ±12 V၊ open loop၊ V<sub>+</sub> က V<sub>−</sub> ထက် 1 mV မြင့်တယ်။ Output ဘယ်လောက်လဲ။","100 000 × 0.001 = 100 V, which is impossible. The output <b>saturates near +12 V</b> (a little less on real parts).","100 000 × 0.001 = 100 V၊ မဖြစ်နိုင်ဘူး။ Output က <b>+12 V နားမှာ saturate</b> ဖြစ်တယ် (တကယ့်ပစ္စည်းမှာ နည်းနည်းလျော့)။"],
[2,"An op-amp with A = 200 000 gives 6 V out. What is the input difference?","A = 200 000 ရှိတဲ့ op-amp က 6 V ထုတ်တယ်။ Input ခြားနားချက် ဘယ်လောက်လဲ။","V<sub>+</sub> − V<sub>−</sub> = 6 / 200 000 = <b>30 µV</b>, so small that we treat the inputs as equal.","V<sub>+</sub> − V<sub>−</sub> = 6 / 200 000 = <b>30 µV</b>၊ အရမ်းသေးလို့ input နှစ်ခု ညီတယ်လို့ ယူဆတယ်။"]],
opcfg:[
[0,"Non-inverting amplifier: R<sub>f</sub> = 9 kΩ, R<sub>g</sub> = 1 kΩ, V<sub>in</sub> = 0.2 V. Find V<sub>out</sub>.","Non-inverting amplifier: R<sub>f</sub> = 9 kΩ, R<sub>g</sub> = 1 kΩ, V<sub>in</sub> = 0.2 V။ V<sub>out</sub> ရှာပါ။","Gain = 1 + 9 / 1 = 10, V<sub>out</sub> = <b>2 V</b>","Gain = 1 + 9 / 1 = 10, V<sub>out</sub> = <b>2 V</b>"],
[1,"Inverting amplifier: R<sub>in</sub> = 4.7 kΩ, R<sub>f</sub> = 47 kΩ, V<sub>in</sub> = 0.3 V. Find V<sub>out</sub>.","Inverting amplifier: R<sub>in</sub> = 4.7 kΩ, R<sub>f</sub> = 47 kΩ, V<sub>in</sub> = 0.3 V။ V<sub>out</sub> ရှာပါ။","V<sub>out</sub> = −(47 / 4.7) × 0.3 = <b>−3 V</b> (needs a negative supply)","V<sub>out</sub> = −(47 / 4.7) × 0.3 = <b>−3 V</b> (negative supply လိုတယ်)"],
[2,"Map 0-100 mV to 0-3.3 V with R<sub>g</sub> = 1 kΩ. Find R<sub>f</sub>. With GBW = 1 MHz, what bandwidth remains?","R<sub>g</sub> = 1 kΩ နဲ့ 0-100 mV ကို 0-3.3 V ဖြစ်အောင် ချဲ့မယ်။ R<sub>f</sub> ရှာပါ။ GBW = 1 MHz ဆိုရင် bandwidth ဘယ်လောက်ကျန်လဲ။","Gain = 3.3 / 0.1 = 33, R<sub>f</sub> = (33 − 1) × 1 k = <b>32 kΩ</b><br>Bandwidth = 1 MHz / 33 ≈ <b>30 kHz</b>","Gain = 3.3 / 0.1 = 33, R<sub>f</sub> = (33 − 1) × 1 k = <b>32 kΩ</b><br>Bandwidth = 1 MHz / 33 ≈ <b>30 kHz</b>"]],
comp:[
[0,"V<sub>+</sub> = 2.6 V, V<sub>−</sub> = 2.5 V. Is the output HIGH or LOW?","V<sub>+</sub> = 2.6 V, V<sub>−</sub> = 2.5 V။ Output က HIGH လား LOW လား။","V<sub>+</sub> > V<sub>−</sub> so it is <b>HIGH</b>","V<sub>+</sub> > V<sub>−</sub> ဖြစ်လို့ <b>HIGH</b>"],
[1,"Inverting Schmitt trigger, output ±12 V, R1 = 10 kΩ to ground, R2 = 100 kΩ from output. Find the thresholds.","Inverting Schmitt trigger၊ output ±12 V၊ R1 = 10 kΩ ကို ground၊ R2 = 100 kΩ ကို output ကနေ။ Threshold တွေ ရှာပါ။","V<sub>T</sub> = ±12 × 10 / 110 = <b>±1.09 V</b><br>Hysteresis = <b>2.18 V</b>","V<sub>T</sub> = ±12 × 10 / 110 = <b>±1.09 V</b><br>Hysteresis = <b>2.18 V</b>"],
[2,"Noise is 200 mV peak to peak. Output ±10 V, R1 = 1 kΩ. You want thresholds about ±0.15 V. Choose R2.","Noise က 200 mV peak to peak။ Output ±10 V၊ R1 = 1 kΩ။ Threshold ±0.15 V လောက် လိုချင်တယ်။ R2 ရွေးပါ။","R2 = R1 × (10 / 0.15 − 1) = 65.7 kΩ → <b>68 kΩ</b><br>V<sub>T</sub> = ±10 × 1 / 69 = ±0.145 V, width 0.29 V, larger than 0.2 V ✓","R2 = R1 × (10 / 0.15 − 1) = 65.7 kΩ → <b>68 kΩ</b><br>V<sub>T</sub> = ±10 × 1 / 69 = ±0.145 V၊ အကျယ် 0.29 V က 0.2 V ထက်များ ✓"]],
ampcl:[
[0,"Which class is the most efficient?","Efficiency အကောင်းဆုံး class က ဘာလဲ။","<b>Class D</b> (switching)","<b>Class D</b> (switching)"],
[1,"A class A stage at 25% gives 10 W. Find the input power and heat.","25% efficiency ရှိတဲ့ class A က 10 W ပေးတယ်။ Input ပါဝါနဲ့ အပူ ရှာပါ။","P<sub>in</sub> = 10 / 0.25 = <b>40 W</b>, heat = <b>30 W</b>","P<sub>in</sub> = 10 / 0.25 = <b>40 W</b>၊ အပူ = <b>30 W</b>"],
[2,"50 W output. Compare ideal class B (78.5%) with class D (90%). What current does D take from 12 V?","Output 50 W။ Ideal class B (78.5%) နဲ့ class D (90%) ကို နှိုင်းယှဉ်ပါ။ D က 12 V ကနေ လျှပ်စီး ဘယ်လောက်ယူလဲ။","B: 50 / 0.785 = 63.7 W, heat <b>13.7 W</b><br>D: 50 / 0.9 = 55.6 W, heat <b>5.6 W</b><br>I = 55.6 / 12 = <b>4.63 A</b>","B: 50 / 0.785 = 63.7 W, အပူ <b>13.7 W</b><br>D: 50 / 0.9 = 55.6 W, အပူ <b>5.6 W</b><br>I = 55.6 / 12 = <b>4.63 A</b>"]],
filt:[
[0,"R = 10 kΩ, C = 100 nF. Find f<sub>c</sub>.","R = 10 kΩ, C = 100 nF။ f<sub>c</sub> ရှာပါ။","f<sub>c</sub> = 1 / (2π × 10 000 × 0.0000001) = <b>159 Hz</b>","f<sub>c</sub> = 1 / (2π × 10 000 × 0.0000001) = <b>159 Hz</b>"],
[1,"That low-pass gets a 1590 Hz signal. What share of it comes out?","အဲဒီ low-pass ထဲ 1590 Hz signal ဝင်တယ်။ ဘယ်လောက်အချိုး ထွက်မလဲ။","f / f<sub>c</sub> = 10<br>Gain = 1 / √(1 + 100) = <b>0.0995</b> (about −20 dB)","f / f<sub>c</sub> = 10<br>Gain = 1 / √(1 + 100) = <b>0.0995</b> (−20 dB လောက်)"],
[2,"You want f<sub>c</sub> = 10 Hz with R = 10 kΩ. Find C. How much 50 Hz noise remains?","R = 10 kΩ နဲ့ f<sub>c</sub> = 10 Hz လိုချင်တယ်။ C ရှာပါ။ 50 Hz noise ဘယ်လောက် ကျန်မလဲ။","C = 1 / (2π × 10 000 × 10) = <b>1.59 µF</b><br>Gain at 50 Hz = 1 / √(1 + 25) = <b>0.196</b> (about 20%)","C = 1 / (2π × 10 000 × 10) = <b>1.59 µF</b><br>50 Hz မှာ gain = 1 / √(1 + 25) = <b>0.196</b> (20% လောက်)"]],
t555:[
[0,"Monostable with R = 100 kΩ, C = 100 µF. How long is the pulse?","Monostable: R = 100 kΩ, C = 100 µF။ Pulse ဘယ်လောက်ကြာလဲ။","t = 1.1 × 100 000 × 0.0001 = <b>11 s</b>","t = 1.1 × 100 000 × 0.0001 = <b>11 s</b>"],
[1,"Astable with R1 = R2 = 10 kΩ, C = 1 µF. Find f and duty.","Astable: R1 = R2 = 10 kΩ, C = 1 µF။ f နဲ့ duty ရှာပါ။","f = 1.44 / (30 000 × 0.000001) = <b>48 Hz</b><br>Duty = 20 / 30 = <b>66.7%</b>","f = 1.44 / (30 000 × 0.000001) = <b>48 Hz</b><br>Duty = 20 / 30 = <b>66.7%</b>"],
[2,"You want about 1 kHz with C = 100 nF and R1 = 1 kΩ. Choose a standard R2 and find the real f.","C = 100 nF, R1 = 1 kΩ နဲ့ 1 kHz လောက် လိုချင်တယ်။ စံ R2 ရွေးပြီး တကယ့် f ရှာပါ။","R1 + 2R2 = 1.44 / (1000 × 0.0000001) = 14 400 Ω → R2 = 6.7 kΩ → <b>6.8 kΩ</b><br>f = 1.44 / (14 600 × 0.0000001) = <b>986 Hz</b>","R1 + 2R2 = 1.44 / (1000 × 0.0000001) = 14 400 Ω → R2 = 6.7 kΩ → <b>6.8 kΩ</b><br>f = 1.44 / (14 600 × 0.0000001) = <b>986 Hz</b>"]],
cond:[
[0,"12 mA flows through a 250 Ω shunt. What voltage appears?","250 Ω shunt ကို 12 mA ဖြတ်စီးတယ်။ ဗို့အား ဘယ်လောက်ရလဲ။","V = 0.012 × 250 = <b>3 V</b>","V = 0.012 × 250 = <b>3 V</b>"],
[1,"A 4-20 mA pressure transmitter covers 0-10 bar. What is the pressure at 14 mA?","4-20 mA pressure transmitter က 0-10 bar တိုင်းတယ်။ 14 mA မှာ pressure ဘယ်လောက်လဲ။","(14 − 4) / 16 × 10 = <b>6.25 bar</b>","(14 − 4) / 16 × 10 = <b>6.25 bar</b>"],
[2,"A 12-bit, 3.3 V ADC reads code 2978 across a 150 Ω shunt. The range is 0-200 °C. Find the temperature.","12-bit, 3.3 V ADC က 150 Ω shunt ပေါ်မှာ code 2978 ဖတ်တယ်။ Range က 0-200 °C။ အပူချိန် ရှာပါ။","V = 2978 / 4096 × 3.3 = 2.40 V<br>I = 2.40 / 150 = 16 mA<br>T = (16 − 4) / 16 × 200 = <b>150 °C</b>","V = 2978 / 4096 × 3.3 = 2.40 V<br>I = 2.40 / 150 = 16 mA<br>T = (16 − 4) / 16 × 200 = <b>150 °C</b>"]],
adc:[
[0,"How many levels does an 8-bit ADC have, and what is the step on 5 V?","8-bit ADC မှာ အဆင့် ဘယ်နှခုရှိလဲ၊ 5 V မှာ step ဘယ်လောက်လဲ။","2<sup>8</sup> = <b>256</b> levels, step = 5 / 256 = <b>19.5 mV</b>","2<sup>8</sup> = <b>256</b> ဆင့်၊ step = 5 / 256 = <b>19.5 mV</b>"],
[1,"A 10-bit ADC with 5 V reference reads 307. What is the voltage?","5 V reference ပါတဲ့ 10-bit ADC က 307 ဖတ်တယ်။ ဗို့အား ဘယ်လောက်လဲ။","V = 307 / 1024 × 5 = <b>1.50 V</b>","V = 307 / 1024 × 5 = <b>1.50 V</b>"],
[2,"LM35 (10 mV/°C) into a 12-bit 3.3 V ADC. What is the resolution in °C, and with an amplifier of gain 3?","LM35 (10 mV/°C) ကို 12-bit 3.3 V ADC ထဲ ထည့်တယ်။ Resolution ဘယ်နှ °C လဲ၊ gain 3 amplifier ထည့်ရင်ရော။","Step = 3.3 / 4096 = 0.806 mV → <b>0.081 °C</b><br>With gain 3: <b>0.027 °C</b>, maximum 3.3 / 0.03 = 110 °C","Step = 3.3 / 4096 = 0.806 mV → <b>0.081 °C</b><br>Gain 3 နဲ့: <b>0.027 °C</b>၊ အများဆုံး 3.3 / 0.03 = 110 °C"]],
dac:[
[0,"PWM from a 3.3 V pin at 30% duty. What is the average voltage?","3.3 V pin က PWM duty 30%။ ပျမ်းမျှ ဗို့အား ဘယ်လောက်လဲ။","V = 0.3 × 3.3 = <b>0.99 V</b>","V = 0.3 × 3.3 = <b>0.99 V</b>"],
[1,"An 8-bit DAC with 5 V reference gets code 51. Find V<sub>out</sub>.","5 V reference ပါ 8-bit DAC ကို code 51 ပေးတယ်။ V<sub>out</sub> ရှာပါ။","V = 51 / 256 × 5 = <b>0.996 V</b>","V = 51 / 256 × 5 = <b>0.996 V</b>"],
[2,"A 12-bit DAC with 10 V reference must output 7.5 V. Find the code and the step size.","10 V reference ပါ 12-bit DAC က 7.5 V ထုတ်ရမယ်။ Code နဲ့ step ရှာပါ။","Code = 7.5 / 10 × 4096 = <b>3072</b><br>Step = 10 / 4096 = <b>2.44 mV</b>","Code = 7.5 / 10 × 4096 = <b>3072</b><br>Step = 10 / 4096 = <b>2.44 mV</b>"]]
});

/* ===== detailed explanations (shown when the button is tapped) ===== */
addDetails({
opamp:{
en:`<h4>Why is the gain so huge?</h4><p>A huge, inaccurate gain is useful. With feedback, the circuit gives up most of that gain and in return the result depends only on the outside resistors, which are accurate.</p>
<h4>How feedback makes V<sub>+</sub> = V<sub>−</sub></h4><p>Suppose V<sub>−</sub> is a little low. The output rises, and because part of the output returns to the − input, V<sub>−</sub> rises too. It settles where the two inputs differ by only a few µV.</p>
<h4>Real op-amp limits</h4><ul><li><b>Offset voltage</b>: a few mV of built-in error. It matters for tiny signals.</li><li><b>Output swing</b>: LM741 stops 1-2 V short of each rail. "Rail-to-rail" types get very close.</li><li><b>Input range</b>: inputs must stay inside an allowed range, check the datasheet.</li><li><b>Slew rate</b>: how fast the output can move, in V/µs.</li></ul>
<h4>Common parts</h4><p>LM358 (works from a single 3-32 V supply), TL072 (low noise, needs more voltage), MCP6002 (rail-to-rail, 1.8-6 V, good with 3.3 V MCUs).</p>`,
my:`<h4>Gain က ဘာလို့ အရမ်းကြီးတာလဲ</h4><p>ကြီးပြီး မတိကျတဲ့ gain က အသုံးဝင်တယ်။ Feedback သုံးတဲ့အခါ gain အများစုကို စွန့်လိုက်ပြီး အဲဒီအစား ရလဒ်က တိကျတဲ့ အပြင်က resistor တွေပေါ်မှာပဲ မူတည်သွားတယ်။</p>
<h4>Feedback က V<sub>+</sub> = V<sub>−</sub> ဘယ်လိုဖြစ်စေလဲ</h4><p>V<sub>−</sub> က နည်းနည်းနိမ့်နေတယ် ဆိုပါစို့။ Output တက်တယ်၊ output ရဲ့ တစ်စိတ်တစ်ပိုင်းက − input ကို ပြန်ရောက်လို့ V<sub>−</sub> လည်း တက်တယ်။ Input နှစ်ခု µV အနည်းငယ်ပဲ ကွာတဲ့နေရာမှာ ငြိမ်သွားတယ်။</p>
<h4>တကယ့် op-amp ရဲ့ ကန့်သတ်ချက်များ</h4><ul><li><b>Offset voltage</b>: မူလကတည်းက ပါတဲ့ mV အနည်းငယ် အမှား။ Signal သေးသေးမှာ အရေးကြီးတယ်။</li><li><b>Output swing</b>: LM741 က rail ကို 1-2 V အလိုမှာ ရပ်တယ်။ "Rail-to-rail" အမျိုးအစားက အရမ်းနီးကပ်တယ်။</li><li><b>Input range</b>: input က ခွင့်ပြုထားတဲ့ အတွင်းမှာ ရှိရမယ်၊ datasheet စစ်ပါ။</li><li><b>Slew rate</b>: output ဘယ်လောက်မြန်မြန် ပြောင်းနိုင်လဲ (V/µs)။</li></ul>
<h4>အသုံးများတဲ့ ပစ္စည်း</h4><p>LM358 (single supply 3-32 V နဲ့ ရတယ်)၊ TL072 (noise နည်း၊ ဗို့အားပိုလို)၊ MCP6002 (rail-to-rail, 1.8-6 V, 3.3 V MCU နဲ့ ကောင်း)။</p>`},
opcfg:{
en:`<h4>Where the inverting formula comes from</h4><p>V<sub>+</sub> is grounded, so V<sub>−</sub> is also about 0 V (a "virtual ground"). The input current is V<sub>in</sub> / R<sub>in</sub>. It cannot enter the op-amp, so it all flows through R<sub>f</sub>, giving V<sub>out</sub> = −I × R<sub>f</sub>.</p>
<h4>Which one to choose</h4><ul><li><b>Inverting</b>: input resistance is only R<sub>in</sub>, so it loads the source.</li><li><b>Non-inverting</b>: very high input resistance, best for sensors.</li></ul>
<h4>Choosing resistor values</h4><p>Keep them between about 1 kΩ and 100 kΩ. Too small wastes current; too large adds noise and offset error. Use 1% resistors.</p>
<h4>Gain costs bandwidth</h4><p>Gain × bandwidth is roughly constant (GBW). With GBW 1 MHz, a gain of 10 works up to about 100 kHz, a gain of 100 only to about 10 kHz.</p>`,
my:`<h4>Inverting ပုံသေနည်း ဘယ်ကရလဲ</h4><p>V<sub>+</sub> ကို ground ချထားလို့ V<sub>−</sub> လည်း 0 V လောက်ပဲ ("virtual ground")။ Input လျှပ်စီးက V<sub>in</sub> / R<sub>in</sub>။ Op-amp ထဲ မဝင်နိုင်လို့ အားလုံး R<sub>f</sub> ကို ဖြတ်စီးပြီး V<sub>out</sub> = −I × R<sub>f</sub> ရတယ်။</p>
<h4>ဘယ်ဟာ ရွေးမလဲ</h4><ul><li><b>Inverting</b>: input resistance က R<sub>in</sub> ပဲ ဖြစ်လို့ source ကို ဝန်ပိစေတယ်။</li><li><b>Non-inverting</b>: input resistance အရမ်းမြင့်၊ sensor အတွက် အကောင်းဆုံး။</li></ul>
<h4>Resistor တန်ဖိုး ရွေးနည်း</h4><p>1 kΩ ကနေ 100 kΩ လောက်ကြား ထားပါ။ သေးလွန်းရင် လျှပ်စီး ဖြုန်းတယ်၊ ကြီးလွန်းရင် noise နဲ့ offset အမှား များတယ်။ 1% resistor သုံးပါ။</p>
<h4>Gain များရင် bandwidth ကျတယ်</h4><p>Gain × bandwidth က ကိန်းသေနီးပါး (GBW)။ GBW 1 MHz ဆိုရင် gain 10 က 100 kHz လောက်အထိ၊ gain 100 ဆို 10 kHz လောက်ပဲ ရတယ်။</p>`},
comp:{
en:`<h4>Comparator or op-amp?</h4><p>An op-amp can act as a comparator, but it recovers slowly from saturation and its output levels may not suit logic. Use a real comparator (LM393, LM339) for switching.</p>
<h4>Open-collector output</h4><p>The LM393 output can only pull LOW. The pull-up resistor (for example 10 kΩ) makes the HIGH level. This is handy: the comparator can run on 12 V while the pull-up goes to 3.3 V for an MCU.</p>
<h4>How to build hysteresis</h4><p>A large resistor from the output back to the <b>+</b> input shifts the reference up or down depending on the output state. This is positive feedback. A bigger resistor means less hysteresis.</p>
<h4>How much hysteresis?</h4><p>A little more than the peak-to-peak noise on the signal. Too much, and the on and off points are far apart, like a thermostat that lets the room get very cold before restarting.</p>`,
my:`<h4>Comparator လား op-amp လား</h4><p>Op-amp ကို comparator လို သုံးလို့ရပေမဲ့ saturation ကနေ ပြန်ထွက်တာ နှေးပြီး output level က logic နဲ့ မကိုက်နိုင်ဘူး။ Switching အတွက် comparator အစစ် (LM393, LM339) သုံးပါ။</p>
<h4>Open-collector output</h4><p>LM393 output က LOW ပဲ ဆွဲချနိုင်တယ်။ HIGH level ကို pull-up resistor (ဥပမာ 10 kΩ) က ဖြစ်စေတယ်။ အဆင်ပြေတာက comparator ကို 12 V နဲ့ မောင်းပြီး pull-up ကို MCU အတွက် 3.3 V ဆက်လို့ရတယ်။</p>
<h4>Hysteresis လုပ်နည်း</h4><p>Output ကနေ <b>+</b> input ဆီ resistor ကြီးကြီး ပြန်ဆက်ရင် output အခြေအနေအလိုက် reference ကို အပေါ်/အောက် ရွှေ့ပေးတယ်။ ဒါက positive feedback ပါ။ Resistor ကြီးရင် hysteresis နည်းတယ်။</p>
<h4>Hysteresis ဘယ်လောက်ထားမလဲ</h4><p>Signal ပေါ်က peak-to-peak noise ထက် နည်းနည်းပို။ များလွန်းရင် ဖွင့်မှတ်နဲ့ ပိတ်မှတ် ဝေးသွားတယ်၊ အခန်း အရမ်းအေးမှ ပြန်ဖွင့်တဲ့ thermostat လိုပေါ့။</p>`},
ampcl:{
en:`<h4>Why class A is hot</h4><p>Its transistor always carries a large current, even with no signal. So it dissipates the most heat when silent.</p>
<h4>Crossover distortion</h4><p>In class B one transistor handles the positive half and the other the negative half. Each needs about 0.6 V before it conducts, leaving a flat step near zero. Class AB keeps both slightly on to hide the step.</p>
<h4>How class D works</h4><p>The audio changes the width of fast pulses (hundreds of kHz). The transistors are either fully on or fully off, so they waste little. An LC filter (or the speaker itself) removes the fast pulses.</p>
<h4>Practical notes</h4><ul><li>Real efficiency at low volume is much lower than the maximum figure.</li><li>Class D can radiate EMI: keep wires short.</li><li>Size the heatsink for the worst case, not the average.</li></ul>`,
my:`<h4>Class A ဘာလို့ ပူလဲ</h4><p>Signal မရှိတောင် transistor က လျှပ်စီးများများ အမြဲ ဖြတ်နေတယ်။ ဒါကြောင့် တိတ်နေချိန်မှာ အပူအများဆုံး ထွက်တယ်။</p>
<h4>Crossover distortion</h4><p>Class B မှာ transistor တစ်လုံးက အပေါင်းတစ်ဝက်၊ နောက်တစ်လုံးက အနုတ်တစ်ဝက် ကိုင်တယ်။ 0.6 V လောက် ရောက်မှ စီးလို့ သုညနားမှာ ပြားနေတဲ့ အဆင့်လေး ကျန်တယ်။ Class AB က နှစ်လုံးလုံးကို နည်းနည်းဖွင့်ထားပြီး ဖုံးပေးတယ်။</p>
<h4>Class D ဘယ်လို အလုပ်လုပ်လဲ</h4><p>Audio က မြန်တဲ့ pulse (kHz ရာချီ) ရဲ့ အကျယ်ကို ပြောင်းတယ်။ Transistor က အပြည့်ဖွင့် ဒါမှမဟုတ် အပြည့်ပိတ် ဖြစ်လို့ ဆုံးရှုံးမှု နည်းတယ်။ LC filter (ဒါမှမဟုတ် စပီကာကိုယ်တိုင်) က pulse မြန်မြန်ကို ဖယ်တယ်။</p>
<h4>လက်တွေ့ မှတ်ချက်</h4><ul><li>အသံတိုးတိုးမှာ efficiency က အများဆုံးဂဏန်းထက် အများကြီး နိမ့်တယ်။</li><li>Class D က EMI ထွက်နိုင်လို့ ကြိုးတိုတိုထားပါ။</li><li>Heatsink ကို ပျမ်းမျှနဲ့ မဟုတ်ဘဲ အဆိုးဆုံးအခြေအနေနဲ့ တွက်ပါ။</li></ul>`},
filt:{
en:`<h4>Why it works</h4><p>The capacitor's reactance X<sub>C</sub> = 1 / (2πfC) falls as frequency rises. In a low-pass, R and C form a divider: at high f the capacitor is almost a short to ground. Swap R and C to get a high-pass.</p>
<div class="f">Low-pass gain = 1 / √(1 + (f/f<sub>c</sub>)²)</div>
<h4>Phase and delay</h4><p>At f<sub>c</sub> the output lags by 45°. A very low f<sub>c</sub> also makes the response slow: after a step it takes about 5RC to settle.</p>
<h4>Better filters</h4><p>Two RC stages fall 40 dB per decade. Active filters with an op-amp (Sallen-Key) give sharper shapes without one stage loading the next.</p>
<h4>Tip for sensors</h4><p>Pick f<sub>c</sub> well above the fastest real change and well below the noise.</p>`,
my:`<h4>ဘာလို့ အလုပ်လုပ်လဲ</h4><p>Frequency တက်ရင် capacitor ရဲ့ reactance X<sub>C</sub> = 1 / (2πfC) ကျတယ်။ Low-pass မှာ R နဲ့ C က divider ဖြစ်တယ်: f မြင့်ရင် capacitor က ground ကို short လုပ်သလောက်ပဲ။ R နဲ့ C နေရာလဲရင် high-pass ရတယ်။</p>
<div class="f">Low-pass gain = 1 / √(1 + (f/f<sub>c</sub>)²)</div>
<h4>Phase နဲ့ နှောင့်နှေးမှု</h4><p>f<sub>c</sub> မှာ output က 45° နောက်ကျတယ်။ f<sub>c</sub> အရမ်းနိမ့်ရင် တုံ့ပြန်မှုလည်း နှေးတယ်: ရုတ်တရက်ပြောင်းရင် ငြိမ်ဖို့ 5RC လောက် ကြာတယ်။</p>
<h4>ပိုကောင်းတဲ့ filter</h4><p>RC ၂ ဆင့်ဆို decade တစ်ခုမှာ 40 dB ကျတယ်။ Op-amp ပါ active filter (Sallen-Key) က ရှေ့အဆင့်ကို ဝန်မပိဘဲ ပိုပြတ်သားတယ်။</p>
<h4>Sensor အတွက် အကြံ</h4><p>f<sub>c</sub> ကို တကယ့်အမြန်ဆုံး ပြောင်းလဲမှုထက် သိသိသာသာ မြင့်ပြီး noise ထက် သိသိသာသာ နိမ့်အောင် ရွေးပါ။</p>`},
t555:{
en:`<h4>Inside the 555</h4><p>Two comparators watch the capacitor, with thresholds at 1/3 and 2/3 of the supply, set by three equal resistors. They set and reset a flip-flop.</p>
<h4>The astable cycle</h4><p>The capacitor charges through R1 + R2 up to 2/3 V<sub>CC</sub>, then discharges through R2 only (pin 7) down to 1/3 V<sub>CC</sub>.</p>
<div class="f">t<sub>high</sub> = 0.693 (R1 + R2) C &nbsp; t<sub>low</sub> = 0.693 R2 C</div>
<p>So the duty is always above 50% in this basic circuit. A diode across R2 allows 50% or less.</p>
<h4>Practical notes</h4><ul><li>Put 100 nF across the supply pins and 10 nF on pin 5.</li><li>Keep R1 at least 1 kΩ so pin 7 is not overloaded.</li><li>CMOS versions (TLC555, 7555) use less current and work at 3 V.</li></ul>
<h4>Other oscillators</h4><p>Crystal and ceramic resonators clock microcontrollers; RC oscillators inside MCUs are cheap but drift with temperature.</p>`,
my:`<h4>555 အတွင်းပိုင်း</h4><p>Comparator နှစ်ခုက capacitor ကို စောင့်ကြည့်တယ်၊ တူညီတဲ့ resistor ၃ လုံးက supply ရဲ့ 1/3 နဲ့ 2/3 ကို threshold သတ်မှတ်တယ်။ သူတို့က flip-flop တစ်ခုကို set/reset လုပ်တယ်။</p>
<h4>Astable တစ်ပတ်</h4><p>Capacitor က R1 + R2 ကနေ 2/3 V<sub>CC</sub> အထိ အားသွင်းပြီး၊ R2 တစ်ခုတည်းကနေ (pin 7) 1/3 V<sub>CC</sub> အထိ အားထုတ်တယ်။</p>
<div class="f">t<sub>high</sub> = 0.693 (R1 + R2) C &nbsp; t<sub>low</sub> = 0.693 R2 C</div>
<p>ဒါကြောင့် ဒီအခြေခံ circuit မှာ duty က 50% ထက် အမြဲများတယ်။ R2 ကို ဖြတ်ပြီး diode ထည့်ရင် 50% နဲ့ အောက် ရတယ်။</p>
<h4>လက်တွေ့ မှတ်ချက်</h4><ul><li>Supply pin မှာ 100 nF၊ pin 5 မှာ 10 nF တပ်ပါ။</li><li>Pin 7 ဝန်မပိအောင် R1 ကို အနည်းဆုံး 1 kΩ ထားပါ။</li><li>CMOS အမျိုးအစား (TLC555, 7555) က လျှပ်စီးနည်းပြီး 3 V မှာ ရတယ်။</li></ul>
<h4>အခြား oscillator များ</h4><p>Crystal နဲ့ ceramic resonator က microcontroller ကို clock ပေးတယ်၊ MCU အတွင်း RC oscillator က ဈေးပေါပေမဲ့ အပူချိန်နဲ့ ရွေ့တယ်။</p>`},
cond:{
en:`<h4>Why 4 mA and not 0?</h4><p>A "live zero" lets the system tell "value is zero" (4 mA) from "wire is broken" (0 mA). Two-wire transmitters also use the 4 mA to power themselves. NAMUR NE43 treats ≤ 3.6 mA or ≥ 21 mA as a fault.</p>
<h4>0-10 V signals</h4><p>Simple, but wire resistance and noise change the reading over long distances. A divider such as 22 kΩ + 10 kΩ brings 10 V down to about 3.1 V for an MCU.</p>
<h4>Protecting the input</h4><ul><li>A series resistor and a clamp (Zener or diodes) against over-voltage.</li><li>An RC filter against noise.</li><li>Isolation when grounds differ.</li></ul>
<h4>Thermocouples and bridges</h4><p>Signals of a few mV need an instrumentation amplifier, which amplifies the difference and rejects noise common to both wires.</p>`,
my:`<h4>ဘာလို့ 0 မဟုတ်ဘဲ 4 mA လဲ</h4><p>"Live zero" ကြောင့် "တန်ဖိုး သုည" (4 mA) နဲ့ "ကြိုးပြတ်" (0 mA) ကို ခွဲသိနိုင်တယ်။ 2-wire transmitter က 4 mA နဲ့ ကိုယ့်ကိုယ်ကိုလည်း ပါဝါပေးတယ်။ NAMUR NE43 က ≤ 3.6 mA ဒါမှမဟုတ် ≥ 21 mA ကို fault လို့ ယူတယ်။</p>
<h4>0-10 V signal</h4><p>ရိုးရှင်းပေမဲ့ ဝေးရင် ကြိုး resistance နဲ့ noise က တန်ဖိုးကို ပြောင်းတယ်။ 22 kΩ + 10 kΩ divider က 10 V ကို MCU အတွက် 3.1 V လောက် ချပေးတယ်။</p>
<h4>Input ကာကွယ်ခြင်း</h4><ul><li>ဗို့အားလွန်အတွက် series resistor နဲ့ clamp (Zener ဒါမှမဟုတ် diode)။</li><li>Noise အတွက် RC filter။</li><li>Ground မတူရင် isolation။</li></ul>
<h4>Thermocouple နဲ့ bridge</h4><p>mV အနည်းငယ် signal အတွက် instrumentation amplifier လိုတယ်၊ ခြားနားချက်ကို ချဲ့ပြီး ကြိုးနှစ်ချောင်းလုံးပေါ်က တူညီတဲ့ noise ကို ပယ်တယ်။</p>`},
adc:{
en:`<h4>ADC types</h4><ul><li><b>SAR</b>: fast and common inside MCUs.</li><li><b>Sigma-delta</b>: slow, very high resolution (load cells, ADS1115).</li><li><b>Flash</b>: extremely fast, few bits (oscilloscopes).</li></ul>
<h4>Resolution is not accuracy</h4><p>12 bits give 0.8 mV steps, but noise, offset and reference error can be several steps. Averaging many samples reduces random noise.</p>
<h4>Reference voltage</h4><p>The result is relative to V<sub>ref</sub>. If V<sub>ref</sub> is the noisy 3.3 V supply, readings move with it. A precise reference helps.</p>
<h4>ESP32 notes</h4><p>Its ADC is not very linear, especially near 0 V and 3.3 V. Never put more than 3.3 V on a pin. For accurate work use an external ADC.</p>`,
my:`<h4>ADC အမျိုးအစား</h4><ul><li><b>SAR</b>: မြန်ပြီး MCU ထဲမှာ အများဆုံး။</li><li><b>Sigma-delta</b>: နှေး၊ resolution အရမ်းမြင့် (load cell, ADS1115)။</li><li><b>Flash</b>: အရမ်းမြန်၊ bit နည်း (oscilloscope)။</li></ul>
<h4>Resolution က accuracy မဟုတ်ဘူး</h4><p>12 bit က 0.8 mV အဆင့် ပေးပေမဲ့ noise, offset, reference အမှားက အဆင့်အတော်များများ ဖြစ်နိုင်တယ်။ Sample အများကြီး ပျမ်းမျှယူရင် random noise လျော့တယ်။</p>
<h4>Reference voltage</h4><p>ရလဒ်က V<sub>ref</sub> နဲ့ နှိုင်းထားတာပါ။ V<sub>ref</sub> က noise ပါတဲ့ 3.3 V supply ဆိုရင် reading လည်း လိုက်ရွေ့တယ်။ တိကျတဲ့ reference က ကူညီတယ်။</p>
<h4>ESP32 မှတ်ချက်</h4><p>သူ့ ADC က သိပ် linear မဖြစ်ဘူး၊ အထူးသဖြင့် 0 V နဲ့ 3.3 V နားမှာ။ Pin မှာ 3.3 V ထက် ဘယ်တော့မှ မပေးပါနဲ့။ တိကျဖို့လိုရင် external ADC သုံးပါ။</p>`},
dac:{
en:`<h4>Inside a DAC</h4><p>An R-2R ladder uses only two resistor values. Each bit switches its branch to V<sub>ref</sub> or ground, and the branches add with weights ½, ¼, ⅛ and so on.</p>
<h4>PWM filter trade-off</h4><p>A larger R × C gives less ripple but a slower response. Use a PWM frequency much higher than the filter cut-off, for example 20 kHz with f<sub>c</sub> near 100 Hz.</p>
<h4>Driving loads</h4><p>A filter output cannot supply current. Add an op-amp buffer. For a 0-10 V output, use a non-inverting amplifier with gain about 3 on a 12 V or higher supply.</p>
<h4>When no filter is needed</h4><p>Motors, heaters and LEDs smooth PWM by themselves (inertia, heat, eyesight). Drive them through a MOSFET.</p>`,
my:`<h4>DAC အတွင်းပိုင်း</h4><p>R-2R ladder က resistor တန်ဖိုး ၂ မျိုးပဲ သုံးတယ်။ Bit တစ်ခုစီက သူ့ branch ကို V<sub>ref</sub> ဒါမှမဟုတ် ground ချိတ်ပြီး branch တွေက ½, ¼, ⅛ စသဖြင့် အလေးချိန်နဲ့ ပေါင်းတယ်။</p>
<h4>PWM filter ရဲ့ အလဲအထပ်</h4><p>R × C ကြီးရင် ripple နည်းပေမဲ့ တုံ့ပြန်မှု နှေးတယ်။ PWM frequency ကို filter cut-off ထက် အများကြီး မြင့်ထားပါ၊ ဥပမာ 20 kHz နဲ့ f<sub>c</sub> 100 Hz လောက်။</p>
<h4>Load မောင်းခြင်း</h4><p>Filter output က လျှပ်စီး မပေးနိုင်ဘူး။ Op-amp buffer ထည့်ပါ။ 0-10 V output လိုရင် 12 V နဲ့အထက် supply ပေါ်မှာ gain 3 လောက် non-inverting amplifier သုံးပါ။</p>
<h4>Filter မလိုတဲ့အခါ</h4><p>မော်တာ၊ heater၊ LED က PWM ကို သူတို့ဘာသာ ချောပေးတယ် (inertia၊ အပူ၊ မျက်စိ)။ MOSFET ကနေ မောင်းပါ။</p>`}
});

/* ===== Chapter 4 widgets and figures (inside a block: no new globals) ===== */
{
const IK='var(--ink)',MU='var(--mute)',SK='stroke="var(--ink)" stroke-width="2.5" fill="none"';
const ln=(x1,y1,x2,y2,st)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+(st||'stroke="var(--line)"')+'/>';
const pa=(d,st)=>'<path d="'+d+'" '+(st||SK)+'/>';
const svg=(h,body)=>'<svg viewBox="0 0 320 '+h+'" width="340" role="img">'+body+'</svg>';
const fig=(h,body,en,my)=>'<figure class="fig">'+svg(h,body)+'<figcaption>'+T(en,my)+'</figcaption></figure>';
const msgc=(el,id,txt,ok)=>{const m=el.querySelector('#'+id);m.textContent=txt;m.style.color=ok===1?'var(--acc)':ok===0?'#d62828':'#b7791f';};
const draw=(el,id,h)=>{el.querySelector('#'+id).innerHTML=h;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sel=(label,id,opts,d)=>'<label>'+label+'<select id="'+id+'">'+opts.map((o,i)=>'<option value="'+i+'"'+(i===d?' selected':'')+'>'+o+'</option>').join('')+'</select></label>';
const bar=(el,id,frac,text)=>{const b=el.querySelector('#'+id);b.style.width=clamp(frac,0,1)*100+'%';b.textContent=text;};
const barH=id=>'<div class="sb"><i id="'+id+'" style="background:var(--acc)"></i></div>';
/* op-amp triangle: tip at (x+60,y), + input at y-15 or y+15 */
const tri=(x,y,plusTop)=>pa('M'+x+','+(y-30)+' L'+(x+60)+','+y+' L'+x+','+(y+30)+' Z')+X(x+10,y-10,plusTop?'+':'−',IK,14)+X(x+10,y+20,plusTop?'−':'+',IK,14);
const res=(x,y,label,v)=>v?'<rect x="'+(x-8)+'" y="'+(y-18)+'" width="16" height="36" '+SK+'/>'+X(x+22,y+4,label,IK,11):'<rect x="'+(x-18)+'" y="'+(y-8)+'" width="36" height="16" '+SK+'/>'+X(x,y-13,label,IK,11);
const gnd=(x,y)=>pa('M'+(x-10)+','+y+' h20 M'+(x-6)+','+(y+5)+' h12 M'+(x-2)+','+(y+10)+' h4');
const box=(x,y,w,h,a,b)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" '+SK+'/>'+X(x+w/2,y+h/2+(b?-2:4),a,IK,11)+(b?X(x+w/2,y+h/2+13,b,MU,9):'');
const arr=(x1,x2,y)=>pa('M'+x1+','+y+' H'+x2+' m-6,-4 l6,4 l-6,4');

Object.assign(WIDGETS,{
opw(el){
 el.innerHTML=sl('V+ (V)','pp',0,3,0.001,2)+sl('V− (V)','pm',0,3,0.001,2)+'<div class="res" id="p1"></div><div class="lcd" id="p2"></div><div class="msg" id="p3"></div>';
 wire(el,()=>{const a=val(el,'pp'),b=val(el,'pm'),d=a-b,raw=100000*d,o=clamp(raw,-12,12);
  out(el,'opp',a.toFixed(3)+' V');out(el,'opm',b.toFixed(3)+' V');
  out(el,'p1','V+ − V− = '+(d*1000).toFixed(0)+' mV | A = 100 000 | ±12 V');
  out(el,'p2','Vout = '+o.toFixed(1)+' V');
  if(Math.abs(raw)>12)msgc(el,'p3',T('Saturated: stuck at a supply rail.','Saturate: supply rail မှာ ကပ်နေတယ်။'),2);
  else msgc(el,'p3',T('Inside the linear range.','Linear range အတွင်းမှာ ရှိတယ်။'),1);});
},
cfgw(el){
 el.innerHTML=sel(T('Circuit','Circuit'),'ct',['Inverting','Non-inverting','Buffer'],1)+sl('Vin (V)','cin',-2,2,0.1,0.5)+sl('Rin/Rg (kΩ)','cr1',1,100,1,10)+sl('Rf (kΩ)','crf',1,200,1,40)+'<div class="res" id="c1r"></div><div class="lcd" id="c2r"></div><div class="msg" id="c3r"></div>';
 wire(el,()=>{const t=val(el,'ct'),v=val(el,'cin'),r=val(el,'cr1'),f=val(el,'crf'),g=t===0?-f/r:t===1?1+f/r:1,raw=g*v,o=clamp(raw,-12,12);
  for(const id of ['cr1','crf'])el.querySelector('#'+id).parentElement.style.display=t===2?'none':'';
  out(el,'ocin',v.toFixed(1)+' V');out(el,'ocr1',r+' kΩ');out(el,'ocrf',f+' kΩ');
  out(el,'c1r','Gain = '+g.toFixed(2)+' | ±12 V');out(el,'c2r','Vout = '+o.toFixed(2)+' V');
  if(Math.abs(raw)>12)msgc(el,'c3r',T('✗ Clipping: the output cannot pass the supply.','✗ Clipping: output က supply ထက် မကျော်နိုင်ဘူး။'),0);
  else msgc(el,'c3r',T('✓ Linear.','✓ Linear။'),1);});
},
cmpw(el){let on=false;
 el.innerHTML='<div id="kg"></div>'+sl('Vin (V)','kv1',0,5,0.05,2)+sl('Vref (V)','kr1',1,4,0.1,2.5)+sl('H (V)','kh',0,1,0.05,0.4)+'<div class="res" id="km1"></div><div class="msg" id="km2"></div>';
 wire(el,()=>{const v=val(el,'kv1'),r=val(el,'kr1'),h=val(el,'kh'),hi=r+h/2,lo=r-h/2;
  if(v>hi)on=true;else if(v<lo||h===0)on=false;
  out(el,'okv1',v.toFixed(2)+' V');out(el,'okr1',r.toFixed(1)+' V');out(el,'okh',h.toFixed(2)+' V');
  const x=a=>30+a*52;
  draw(el,'kg',svg(70,'<rect x="'+x(lo)+'" y="14" width="'+(h*52)+'" height="30" fill="var(--ex)"/>'+ln(30,44,290,44,'stroke="var(--mute)"')+
   ln(x(hi),10,x(hi),48,'stroke="var(--acc)" stroke-width="2"')+ln(x(lo),10,x(lo),48,'stroke="var(--acc2)" stroke-width="2"')+
   '<circle cx="'+x(v)+'" cy="30" r="7" fill="var(--ink)"/>'+X(30,62,'0 V',MU,10)+X(290,62,'5 V',MU,10)+
   '<circle cx="308" cy="30" r="9" fill="'+(on?'var(--acc)':'none')+'" stroke="var(--ink)" stroke-width="2"/>'));
  out(el,'km1','ON > '+hi.toFixed(2)+' V | OFF < '+lo.toFixed(2)+' V');
  msgc(el,'km2',(on?'Output HIGH':'Output LOW')+(v>=lo&&v<=hi&&h>0?T(' (holding the last state)',' (နောက်ဆုံးအခြေအနေ ဆက်ထား)'):''),on?1:2);});
},
clsw(el){
 const E=[0.2,0.6,0.9];
 el.innerHTML=sel('Class','ac1',['A','AB','D'],1)+sl('P out (W)','ap',1,50,1,20)+barH('abar')+'<div class="res" id="a1"></div><div class="msg" id="a2"></div>';
 wire(el,()=>{const e=E[val(el,'ac1')],p=val(el,'ap'),pin=p/e,heat=pin-p;
  out(el,'oap',p+' W');bar(el,'abar',e,T('efficiency ','efficiency ')+Math.round(e*100)+'%');
  out(el,'a1','P in = '+pin.toFixed(1)+' W | '+T('Heat','အပူ')+' = '+heat.toFixed(1)+' W');
  msgc(el,'a2',heat<5?T('✓ Small or no heatsink.','✓ Heatsink သေးသေး ဒါမှမဟုတ် မလို။'):heat<20?T('⚠ Needs a heatsink.','⚠ Heatsink လိုတယ်။'):T('✗ Large heatsink needed.','✗ Heatsink ကြီးကြီး လိုတယ်။'),heat<5?1:heat<20?2:0);});
},
flw(el){
 el.innerHTML='<div id="fg1"></div>'+sel(T('Type','အမျိုးအစား'),'ft',['Low-pass','High-pass'],0)+sl('R (kΩ)','frr',1,100,1,10)+sl('C (nF)','fc1',10,1000,10,100)+sl('f','ff',0,5,0.05,2)+'<div class="res" id="fl1"></div>';
 wire(el,()=>{const hp=val(el,'ft'),R=val(el,'frr')*1000,C=val(el,'fc1')*1e-9,f=Math.pow(10,val(el,'ff')),fc=1/(2*Math.PI*R*C),g=x=>{const k=x/fc;return (hp?k:1)/Math.sqrt(1+k*k);};
  out(el,'ofrr',val(el,'frr')+' kΩ');out(el,'ofc1',val(el,'fc1')+' nF');out(el,'off',f<1000?f.toFixed(0)+' Hz':(f/1000).toFixed(1)+' kHz');
  const x=v=>30+Math.log10(v)/5*270,y=v=>110-v*90;let d='';for(let i=0;i<=100;i++){const q=Math.pow(10,i/20);d+=(i?'L':'M')+x(q).toFixed(1)+','+y(g(q)).toFixed(1);}
  draw(el,'fg1',svg(137,ln(30,110,300,110,'stroke="var(--mute)"')+ln(30,y(0.707),300,y(0.707),'stroke="var(--acc2)" stroke-dasharray="4 3"')+X(27,y(0.707)+3,'0.7',MU,9,'end')+X(27,y(1)+3,'1',MU,9,'end')+
   pa(d,'class="w"')+'<circle cx="'+x(f)+'" cy="'+y(g(f))+'" r="6" fill="var(--acc2)"/>'+X(30,125,'1 Hz',MU,9)+X(138,125,'100 Hz',MU,9)+X(246,125,'10 kHz',MU,9)));
  out(el,'fl1','fc = '+fc.toFixed(0)+' Hz | Vout/Vin = '+g(f).toFixed(3)+' ('+(20*Math.log10(g(f))).toFixed(1)+' dB)');});
},
ne555w(el){
 el.innerHTML='<div id="ng"></div>'+sl('R1 (kΩ)','n1',1,100,1,1)+sl('R2 (kΩ)','n2',1,100,1,10)+sl('C (µF)','nc',0.1,100,0.1,10)+'<div class="res" id="nr"></div>';
 wire(el,()=>{const a=val(el,'n1'),b=val(el,'n2'),c=val(el,'nc'),th=0.693*(a+b)*c/1000,tl=0.693*b*c/1000,T1=th+tl,D=th/T1;
  out(el,'on1',a+' kΩ');out(el,'on2',b+' kΩ');out(el,'onc',c.toFixed(1)+' µF');
  let d='M20,60';for(let i=0;i<3;i++){const x=20+i*93;d+=' V15 H'+(x+93*D).toFixed(1)+' V60 H'+(x+93);}
  draw(el,'ng',svg(81,pa(d,'class="w"')+X(20,72,T('3 cycles','၃ ပတ်'),MU,9,'start')));
  const s=v=>v>=1?v.toFixed(2)+' s':(v*1000).toFixed(v<0.001?3:1)+' ms';
  out(el,'nr','f = '+(1/T1).toFixed(2)+' Hz | T = '+s(T1)+' | Duty = '+Math.round(D*100)+'%');});
},
condw(el){
 el.innerHTML=sl('I (mA)','di',0,24,0.5,12)+sel('Shunt','ds',['150 Ω','250 Ω'],0)+sl(T('Max (°C)','Max (°C)'),'dm',50,500,50,100)+'<div class="res" id="d1r"></div><div class="lcd" id="d2r"></div><div class="msg" id="d3r"></div>';
 wire(el,()=>{const i=val(el,'di'),R=val(el,'ds')?250:150,m=val(el,'dm'),v=i/1000*R,t=(i-4)/16*m,bad=i<=3.6||i>=21;
  out(el,'odi',i.toFixed(1)+' mA');out(el,'odm',m+' °C');
  out(el,'d1r','V = I × R = '+v.toFixed(2)+' V | 0-'+m+' °C');
  out(el,'d2r',bad?'FAULT':t.toFixed(1)+' °C');
  if(bad)msgc(el,'d3r',i<=3.6?T('✗ Too low: broken wire or dead sensor.','✗ နည်းလွန်း: ကြိုးပြတ် ဒါမှမဟုတ် sensor ပျက်။'):T('✗ Too high: short or sensor fault.','✗ များလွန်း: short ဒါမှမဟုတ် sensor fault။'),0);
  else if(v>3.3)msgc(el,'d3r',T('⚠ Above 3.3 V: too much for a 3.3 V ADC pin.','⚠ 3.3 V ကျော်: 3.3 V ADC pin အတွက် များတယ်။'),2);
  else msgc(el,'d3r',T('✓ Signal is valid.','✓ Signal မှန်တယ်။'),1);});
},
adcw(el){
 el.innerHTML=sl('Vin (V)','av1',0,3.3,0.01,1.65)+sl('Bits','ab',2,16,1,12)+barH('adb')+'<div class="res" id="ad1"></div><div class="lcd" id="ad2"></div>';
 wire(el,()=>{const v=val(el,'av1'),n=val(el,'ab'),N=2**n,step=3.3/N,code=Math.min(N-1,Math.floor(v/step+1e-9));
  out(el,'oav1',v.toFixed(2)+' V');out(el,'oab',n+' bit');bar(el,'adb',code/(N-1),Math.round(code/(N-1)*100)+'%');
  out(el,'ad1','Vref 3.3 V | '+N+T(' levels | step = ',' ဆင့် | step = ')+(step*1000).toPrecision(3)+' mV');
  out(el,'ad2','Code = '+code);});
},
dacw(el){
 el.innerHTML='<div id="pg"></div>'+sl('Code (8 bit)','pc',0,255,1,64)+'<div class="res" id="pw1"></div>';
 wire(el,()=>{const c=val(el,'pc'),D=c/256,v=D*3.3;
  out(el,'opc',c+'');
  let d='M20,70';for(let i=0;i<5;i++){const x=20+i*56;d+=' V15 H'+(x+56*D).toFixed(1)+' V70 H'+(x+56);}
  draw(el,'pg',svg(92,pa(d,'stroke="var(--mute)" stroke-width="2" fill="none"')+ln(20,70-D*55,300,70-D*55,'stroke="var(--acc)" stroke-width="3"')+X(20,82,'PWM',MU,9,'start')+X(300,82,T('average','ပျမ်းမျှ'),'var(--acc)',9,'end')));
  out(el,'pw1','Duty = '+(D*100).toFixed(1)+'% | V = '+c+' / 256 × 3.3 = '+v.toFixed(3)+' V');});
}
});

Object.assign(FIGS,{
opf(){return fig(147,
 '<rect x="20" y="40" width="80" height="50" rx="3" fill="#222"/><circle cx="30" cy="80" r="3" fill="#ddd"/>'+X(60,70,'LM358','#fff',11)+
 [32,51,70,89].map(x=>ln(x,24,x,40,'stroke="#999" stroke-width="3"')+ln(x,90,x,106,'stroke="#999" stroke-width="3"')).join('')+X(60,128,'DIP-8 (2 op-amps)',IK,10)+
 tri(180,65,1)+pa('M145,50 H180 M145,80 H180 M240,65 H285 M205,45 V18 M205,85 V112')+X(138,54,'V+',IK,11,'end')+X(138,84,'V−',IK,11,'end')+X(290,69,'Vout',IK,11,'start')+X(212,22,'+Vs',MU,10,'start')+X(212,112,'−Vs',MU,10,'start')+X(215,134,T('Symbol','သင်္ကေတ'),IK,10),
 'Op-amp chip and symbol','Op-amp chip နဲ့ သင်္ကေတ');},
cfgf(){return fig(160,'<g transform="translate(0,8)">'+
 /* inverting */
 tri(70,70,0)+res(35,55,'Rin')+res(100,20,'Rf')+pa('M5,55 H17 M53,55 H70 M60,55 V20 H82 M118,20 H142 V70 M130,70 H150 M70,85 H55 V100')+gnd(55,100)+X(8,48,'Vin',IK,10)+X(85,140,'Inverting',IK,11)+
 /* non-inverting */
 tri(215,55,1)+pa('M180,40 H215 M275,55 H310 M215,70 H200 V100 H222 M258,100 H290 V55 M200,100 V103 M200,137 V139')+res(240,100,'Rf')+res(200,121,'Rg',1)+gnd(200,139)+X(182,34,'Vin',IK,10)+X(268,140,'Non-inverting',IK,11)+'</g>',
 'The two basic gain circuits','အခြေခံ gain circuit နှစ်မျိုး');},
cmpf(){return fig(143,'<g transform="translate(0,6)">'+
 tri(120,60,1)+pa('M60,45 H120 M80,75 H120 M180,60 H290 M240,60 V55 M240,19 V12')+res(240,37,'10k',1)+X(240,10,'+3.3 V',IK,10)+X(55,49,'Vin',IK,11,'end')+X(75,79,'Vref',IK,11,'end')+X(292,54,'Out',IK,11)+
 X(150,115,'LM393',IK,11)+X(150,129,T('open collector needs a pull-up','open collector မို့ pull-up လို'),MU,9)+'</g>',
 'Comparator with pull-up resistor','Pull-up resistor ပါ comparator');},
clsf(){const w=(x,clip,name)=>{let d='';for(let i=0;i<=72;i++){const s=Math.sin(i/72*4*Math.PI);let v=s;if(clip==='B')v=Math.max(0,s);if(clip==='D')v=Math.sin(i/72*16*Math.PI)>-s*0.9?1:-1;d+=(i?'L':'M')+(x+i).toFixed(1)+','+(45-v*25).toFixed(1);}
  return ln(x,45,x+72,45,'stroke="var(--line)"')+pa(d,'class="w" style="stroke-width:2"')+X(x+36,92,name,IK,11);};
 return fig(100,w(5,'A','A: 360°')+w(123,'B','B: 180°')+w(241,'D','D: PWM'),
 'Current in one output transistor','Output transistor တစ်လုံးထဲက လျှပ်စီး');},
filf(){return fig(140,
 pa('M10,45 H35 M71,45 H130 M105,45 V60 M105,68 V95 M91,60 H119 M91,68 H119')+res(53,45,'R')+gnd(105,95)+X(122,68,'C',IK,11)+X(10,38,'in',IK,10)+X(130,38,'out',IK,10)+X(70,130,'Low-pass',IK,11)+
 pa('M180,45 H206 M206,30 V60 M214,30 V60 M214,45 H300 M270,45 V50 M270,86 V95')+res(270,68,'R',1)+gnd(270,95)+X(210,24,'C',IK,11)+X(180,38,'in',IK,10)+X(300,38,'out',IK,10)+X(240,130,'High-pass',IK,11),
 'RC low-pass and high-pass filters','RC low-pass နဲ့ high-pass filter');},
f555(){return fig(177,
 '<rect x="110" y="25" width="100" height="120" rx="6" fill="#222"/><circle cx="122" cy="37" r="4" fill="#ddd"/>'+X(160,90,'NE555','#fff',14)+
 [['1 GND',45],['2 TRIG',70],['3 OUT',95],['4 RST',120]].map(p=>ln(90,p[1],110,p[1],'stroke="#999" stroke-width="4"')+X(85,p[1]+4,p[0],IK,10,'end')).join('')+
 [['VCC 8',45],['DIS 7',70],['THR 6',95],['CTL 5',120]].map(p=>ln(210,p[1],230,p[1],'stroke="#999" stroke-width="4"')+X(235,p[1]+4,p[0],IK,10,'start')).join('')+X(160,164,'DIP-8',IK,10),
 '555 timer pinout (top view)','555 timer pin စီပုံ (အပေါ်မှ မြင်ကွင်း)');},
condf(){return fig(130,
 box(5,30,62,44,'Sensor')+arr(67,87,52)+box(87,30,68,44,T('Amplify','ချဲ့'),'gain')+arr(155,175,52)+box(175,30,62,44,'Filter','noise')+arr(237,257,52)+box(257,30,58,44,'ADC')+
 X(160,102,'4-20 mA → R shunt → V → ADC',IK,11)+X(160,118,T('protect every input','input တိုင်း ကာကွယ်ပါ'),MU,10),
 'A typical signal chain','ပုံမှန် signal လမ်းကြောင်း');},
adcf(){let d='M30,110';for(let i=0;i<8;i++)d+=' H'+(30+(i+0.5)*30)+' V'+(110-(i+1)*11);
 return fig(147,ln(30,110,290,110,'stroke="var(--mute)"')+ln(30,10,30,110,'stroke="var(--mute)"')+ln(30,110,270,22,'stroke="var(--mute)" stroke-dasharray="4 3"')+pa(d.replace(/ V22$/,' V22 H285'),'class="w"')+X(285,126,'Vin',IK,11)+X(34,16,'Code',IK,11,'start')+X(160,136,T('each step = 1 LSB','အဆင့်တစ်ခု = 1 LSB'),MU,10),
 'An ADC turns a smooth voltage into steps','ADC က ချောမွေ့တဲ့ ဗို့အားကို အဆင့်လိုက် ပြောင်းတယ်');},
dacf(){return fig(110,
 box(10,30,70,44,'MCU','PWM')+pa('M80,52 H110 M146,52 H200 V37 H215 M180,52 V62 M180,70 V85 M166,62 H194 M166,70 H194')+res(128,52,'R')+gnd(180,85)+X(197,70,'C',IK,11)+tri(215,52,1)+pa('M275,52 H310 M215,67 H205 V100 H290 V52')+X(300,44,'Vout',IK,11),
 'PWM, RC filter and buffer make an analog output','PWM + RC filter + buffer နဲ့ analog output');}
});
}
