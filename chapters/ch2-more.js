/* Detailed explanations for chapter 2 (opened with the button under each lesson). */
addDetails({
rtype:{
en:`<h4>Derating</h4><p>The printed wattage is for free air at about room temperature (often up to 70 °C). Inside a hot closed box the resistor can handle less. That is why we use the × 2 rule.</p>
<h4>Surge and voltage limits</h4><p>Small resistors also have a maximum voltage, for example about 200 V for many 1/4 W types, even if the power is low.</p>
<h4>Sharing heat</h4><p>Two equal resistors in parallel (double the value each) or in series (half each) split the power equally.</p>
<h4>Failure</h4><p>Overloaded resistors usually go open or rise in value, sometimes with a brown burn mark. Find why it overheated before replacing it.</p>`,
my:`<h4>Derating</h4><p>ရေးထားတဲ့ watt က အခန်းအပူချိန်လောက် လေဟာပြင်မှာ (များသောအားဖြင့် 70 °C အထိ) အတွက်ပါ။ ပူပြီး ပိတ်နေတဲ့ box ထဲမှာ ပိုနည်းနည်းပဲ ခံနိုင်တယ်။ ဒါကြောင့် × 2 စည်းမျဉ်း သုံးတာ။</p>
<h4>Surge နဲ့ ဗို့အား ကန့်သတ်ချက်</h4><p>Resistor သေးသေးမှာ အများဆုံးဗို့အားလည်း ရှိတယ်၊ ပါဝါနည်းနေရင်တောင် ဥပမာ 1/4 W အများစုက 200 V လောက်။</p>
<h4>အပူ ခွဲယူခြင်း</h4><p>တူတဲ့ resistor နှစ်လုံးကို parallel (တန်ဖိုး ၂ ဆစီ) ဒါမှမဟုတ် series (တစ်ဝက်စီ) ဆက်ရင် ပါဝါ အညီ ခွဲယူတယ်။</p>
<h4>ပျက်ပုံ</h4><p>ဝန်ပိုတဲ့ resistor က များသောအားဖြင့် open ဖြစ်တာ ဒါမှမဟုတ် တန်ဖိုးတက်တာ၊ တစ်ခါတလေ အညိုကွက် ပေါ်တယ်။ မလဲခင် ဘာလို့ ပူလွန်လဲ ရှာပါ။</p>`},
cap:{
en:`<h4>What sets the capacitance</h4><p>Larger plates and a thinner insulator give more capacitance. A thinner insulator also breaks down at a lower voltage, so high C and high V means a big part.</p>
<h4>ESR</h4><p>A real capacitor has a small series resistance. Old electrolytics dry out: ESR rises, they heat and may bulge. This is a very common power-supply fault.</p>
<h4>Ceramic bias effect</h4><p>Some ceramic types (X7R, Y5V) lose much of their capacitance when DC voltage is applied. C0G/NP0 stays stable.</p>
<h4>Discharging safely</h4><p>Use a resistor on insulated leads, not a screwdriver, then measure. For high-voltage equipment leave this to a qualified person.</p>`,
my:`<h4>Capacitance ကို ဘာက သတ်မှတ်လဲ</h4><p>ပြားကြီးပြီး insulator ပါးရင် capacitance များတယ်။ Insulator ပါးရင် ဗို့အားနိမ့်နိမ့်နဲ့ ဖောက်ထွက်လို့ C များပြီး V မြင့်ချင်ရင် ပစ္စည်းကြီးမယ်။</p>
<h4>ESR</h4><p>တကယ့် capacitor မှာ series resistance နည်းနည်း ရှိတယ်။ Electrolytic ဟောင်းရင် ခြောက်လာတယ်: ESR တက်၊ ပူ၊ ဖောင်းနိုင်တယ်။ Power supply ပျက်ရခြင်း အဖြစ်အများဆုံးထဲက တစ်ခုပါ။</p>
<h4>Ceramic bias effect</h4><p>Ceramic တချို့ (X7R, Y5V) က DC ဗို့အား ပေးရင် capacitance အတော်ကျတယ်။ C0G/NP0 က တည်ငြိမ်တယ်။</p>
<h4>ဘေးကင်းစွာ အားထုတ်ခြင်း</h4><p>Screwdriver နဲ့ မဟုတ်ဘဲ insulated lead တပ်ထားတဲ့ resistor သုံးပြီး တိုင်းပါ။ ဗို့အားမြင့် ပစ္စည်းဆို ကျွမ်းကျင်သူကို လုပ်ခိုင်းပါ။</p>`},
rc:{
en:`<h4>Why the curve bends</h4><p>At first the capacitor is empty, so the whole supply is across R and the current is largest. As it fills, the voltage across R shrinks, the current drops and filling slows.</p>
<h4>Finding the time for a given voltage</h4><div class="f">t = R × C × ln(V / (V − V<sub>C</sub>))</div>
<h4>Which R is it?</h4><p>Use the resistance the capacitor actually sees (its Thevenin resistance). Charge and discharge paths can differ, giving two different τ.</p>
<h4>Practical tolerance</h4><p>Electrolytic capacitors can be ±20%, so do not rely on RC for accurate timing. Use an MCU timer or a crystal.</p>`,
my:`<h4>မျဉ်းကွေးရတဲ့ အကြောင်း</h4><p>အစမှာ capacitor ဗလာမို့ supply အားလုံး R ပေါ်ကျပြီး လျှပ်စီး အများဆုံး။ ပြည့်လာတာနဲ့ R ပေါ်က ဗို့အား ငယ်လာ၊ လျှပ်စီး ကျ၊ အားသွင်းတာ နှေးလာတယ်။</p>
<h4>ဗို့အားတစ်ခု ရောက်ဖို့ အချိန်</h4><div class="f">t = R × C × ln(V / (V − V<sub>C</sub>))</div>
<h4>ဘယ် R ကို ယူရမလဲ</h4><p>Capacitor က တကယ်မြင်ရတဲ့ resistance (Thevenin resistance) ကို သုံးပါ။ အားသွင်းလမ်းနဲ့ အားထုတ်လမ်း မတူရင် τ နှစ်မျိုး ဖြစ်မယ်။</p>
<h4>လက်တွေ့ tolerance</h4><p>Electrolytic က ±20% ရှိနိုင်လို့ တိကျတဲ့ အချိန်အတွက် RC ကို အားမကိုးပါနဲ့။ MCU timer ဒါမှမဟုတ် crystal သုံးပါ။</p>`},
ind:{
en:`<h4>The opposite of a capacitor</h4><p>A capacitor resists changes in voltage; an inductor resists changes in current. At switch-on an inductor looks open, after 5τ it looks like its wire resistance.</p>
<h4>Saturation</h4><p>A core can only hold so much magnetism. Past the saturation current the inductance collapses and current shoots up. Check this rating in power supplies.</p>
<h4>Snubbers for AC coils</h4><p>A flyback diode works only on DC. For AC coils use an RC snubber or a varistor.</p>
<h4>Release time</h4><p>A flyback diode makes a relay release a little slower. Adding a Zener in series with the diode speeds it up, within the transistor's voltage rating.</p>`,
my:`<h4>Capacitor ရဲ့ ပြောင်းပြန်</h4><p>Capacitor က ဗို့အားပြောင်းတာကို၊ inductor က လျှပ်စီးပြောင်းတာကို ဆန့်ကျင်တယ်။ ဖွင့်ဖွင့်ချင်း inductor က open လို၊ 5τ ပြီးရင် ကြိုး resistance လိုပဲ ဖြစ်တယ်။</p>
<h4>Saturation</h4><p>Core က သံလိုက်ဓာတ် အကန့်အသတ်ပဲ ခံနိုင်တယ်။ Saturation current ကျော်ရင် inductance ပြုတ်ကျပြီး လျှပ်စီး ထိုးတက်တယ်။ Power supply မှာ ဒီ rating ကို စစ်ပါ။</p>
<h4>AC ကွိုင်အတွက် snubber</h4><p>Flyback diode က DC မှာပဲ ရတယ်။ AC ကွိုင်အတွက် RC snubber ဒါမှမဟုတ် varistor သုံးပါ။</p>
<h4>Release အချိန်</h4><p>Flyback diode ကြောင့် relay လွှတ်တာ နည်းနည်းနှေးတယ်။ Diode နဲ့ series Zener ထည့်ရင် မြန်တယ် (transistor ဗို့အား rating အတွင်း)။</p>`},
imp:{
en:`<h4>Why they differ with frequency</h4><p>A capacitor must charge and discharge: the faster the AC, the more current flows each second. An inductor fights changes, and faster AC means faster changes.</p>
<h4>Power factor</h4><p>When current and voltage are not in step, only part of V × I does real work.</p>
<div class="f">P = V × I × cos φ &nbsp; cos φ = R / Z</div>
<div class="ex"><b class="t">Example</b>R = 40 Ω, Z = 50 Ω: cos φ = 0.8. At 230 V, I = 4.6 A, P = 230 × 4.6 × 0.8 = 846 W, but the wires carry 1058 VA.</div>
<p>Factories add capacitors to cancel motor inductance and reduce current.</p>`,
my:`<h4>Frequency နဲ့ ဘာလို့ ကွဲလဲ</h4><p>Capacitor က အားသွင်းအားထုတ် လုပ်ရတယ်: AC မြန်လေ တစ်စက္ကန့်မှာ လျှပ်စီး များလေ။ Inductor က ပြောင်းလဲမှုကို ဆန့်ကျင်တယ်၊ AC မြန်ရင် ပြောင်းလဲမှုလည်း မြန်တယ်။</p>
<h4>Power factor</h4><p>လျှပ်စီးနဲ့ ဗို့အား ခြေမညီရင် V × I ရဲ့ တစ်စိတ်တစ်ပိုင်းပဲ တကယ် အလုပ်လုပ်တယ်။</p>
<div class="f">P = V × I × cos φ &nbsp; cos φ = R / Z</div>
<div class="ex"><b class="t">ဥပမာ</b>R = 40 Ω, Z = 50 Ω: cos φ = 0.8။ 230 V မှာ I = 4.6 A, P = 230 × 4.6 × 0.8 = 846 W၊ ဒါပေမဲ့ ကြိုးက 1058 VA သယ်ရတယ်။</div>
<p>စက်ရုံတွေက မော်တာ inductance ကို ချေဖို့ capacitor ထည့်ပြီး လျှပ်စီး လျှော့တယ်။</p>`},
rlc:{
en:`<h4>What happens at resonance</h4><p>Energy swings back and forth between the capacitor's electric field and the inductor's magnetic field, like a pendulum. The source only has to replace what R wastes.</p>
<h4>Large voltages inside</h4><p>In series resonance the voltage across L or C can be Q times the source. With 10 V and Q = 30 that is 300 V, so rate the parts for it.</p>
<h4>Bandwidth</h4><p>The bandwidth is the range where the current stays above 0.707 of the peak. A narrow one picks a single radio station; a wide one passes more.</p>
<h4>Real parts</h4><p>Coil wire resistance and core loss are part of R, so real Q is lower than calculated from the external resistor alone.</p>`,
my:`<h4>Resonance မှာ ဘာဖြစ်လဲ</h4><p>စွမ်းအင်က capacitor ရဲ့ electric field နဲ့ inductor ရဲ့ magnetic field ကြား ချိန်သီးလို ဟိုဘက်ဒီဘက် လွှဲနေတယ်။ Source က R ဖြုန်းသွားတာကိုပဲ ဖြည့်ပေးရတယ်။</p>
<h4>အတွင်းမှာ ဗို့အားမြင့်</h4><p>Series resonance မှာ L ဒါမှမဟုတ် C ပေါ်က ဗို့အားက source ရဲ့ Q ဆ ဖြစ်နိုင်တယ်။ 10 V, Q = 30 ဆို 300 V ဖြစ်လို့ ပစ္စည်း rating ကို အဲဒီအတိုင်း ရွေးပါ။</p>
<h4>Bandwidth</h4><p>လျှပ်စီးက peak ရဲ့ 0.707 အထက် ရှိနေတဲ့ အပိုင်းအခြားပါ။ ကျဉ်းရင် radio station တစ်ခုတည်း ရွေးနိုင်၊ ကျယ်ရင် ပိုများများ ဖြတ်တယ်။</p>
<h4>တကယ့် ပစ္စည်း</h4><p>ကွိုင်ကြိုး resistance နဲ့ core loss က R ထဲ ပါလို့ တကယ့် Q က အပြင် resistor နဲ့ပဲ တွက်တာထက် နိမ့်တယ်။</p>`},
xfmr:{
en:`<h4>Losses</h4><p>Real transformers lose power in wire resistance (copper loss) and in the core (iron loss). The core is made of thin insulated sheets to reduce eddy currents.</p>
<h4>VA, not watts</h4><p>Heating depends on current and voltage whatever the load's power factor, so the rating is in VA. Choose some margin above the load.</p>
<h4>Regulation</h4><p>Small transformers may give 10-30% more than the label with no load. This matters before a regulator.</p>
<h4>Never do this</h4><p>Do not open the secondary of a <b>current transformer</b> while the primary carries current: a dangerous high voltage appears. Mains transformers are for qualified, supervised work under local regulations.</p>`,
my:`<h4>ဆုံးရှုံးမှုများ</h4><p>တကယ့် transformer က ကြိုး resistance (copper loss) နဲ့ core (iron loss) မှာ ပါဝါဆုံးတယ်။ Eddy current လျှော့ဖို့ core ကို insulator ခြားထားတဲ့ သံပြားပါးတွေနဲ့ လုပ်တယ်။</p>
<h4>Watt မဟုတ်ဘဲ VA</h4><p>အပူက load ရဲ့ power factor ဘယ်လိုပဲဖြစ်ဖြစ် လျှပ်စီးနဲ့ ဗို့အားပေါ် မူတည်လို့ rating ကို VA နဲ့ ပေးတယ်။ Load ထက် အနည်းငယ် ပိုရွေးပါ။</p>
<h4>Regulation</h4><p>Transformer သေးသေးက load မရှိရင် label ထက် 10-30% ပိုထွက်နိုင်တယ်။ Regulator ရှေ့မှာ အရေးကြီးတယ်။</p>
<h4>ဘယ်တော့မှ မလုပ်ရ</h4><p>Primary မှာ လျှပ်စီးရှိနေတုန်း <b>current transformer</b> ရဲ့ secondary ကို မဖြုတ်ပါနဲ့: အန္တရာယ်ရှိတဲ့ ဗို့အားမြင့် ထွက်တယ်။ မီးလိုင်း transformer ကို ကျွမ်းကျင်သူ ကြီးကြပ်မှုနဲ့ ဒေသတွင်း စည်းမျဉ်းအတိုင်း လုပ်ပါ။</p>`},
relay:{
en:`<h4>NO or NC?</h4><p>"Normal" means with no power on the coil (or nothing pressing the switch). Ask: what should happen if a wire breaks or power fails? For stop and alarm circuits the answer must be the safe state.</p>
<h4>Contact wear</h4><p>Each switching makes a small arc. Motors and capacitive loads have large inrush that can weld contacts, so derate them.</p>
<h4>Relay, contactor, SSR</h4><p>A contactor is a heavy relay for motors and heaters. A solid-state relay has no moving parts, switches silently and often, but leaks a little and gets hot.</p>
<h4>Latching</h4><p>A contact of the relay wired in parallel with the start button keeps the coil on after release: the basic motor start/stop circuit.</p>`,
my:`<h4>NO လား NC လား</h4><p>"Normal" ဆိုတာ ကွိုင်မှာ ပါဝါမရှိတဲ့ (ဒါမှမဟုတ် switch ကို ဘာမှမဖိတဲ့) အခြေအနေ။ ကြိုးပြတ်ရင် ဒါမှမဟုတ် မီးပျက်ရင် ဘာဖြစ်သင့်လဲ မေးပါ။ Stop နဲ့ alarm circuit မှာ အဖြေက ဘေးကင်းတဲ့ အခြေအနေ ဖြစ်ရမယ်။</p>
<h4>Contact ပွန်းစားမှု</h4><p>ဖွင့်ပိတ်တိုင်း arc သေးသေး ထွက်တယ်။ မော်တာနဲ့ capacitive load က inrush များလို့ contact ကပ်သွားနိုင်တယ်၊ rating လျှော့သုံးပါ။</p>
<h4>Relay, contactor, SSR</h4><p>Contactor က မော်တာနဲ့ heater အတွက် relay ကြီးပါ။ Solid-state relay က ရွေ့တဲ့အပိုင်း မပါ၊ တိတ်ဆိတ်ပြီး မကြာခဏ ဖွင့်ပိတ်နိုင်ပေမဲ့ နည်းနည်း ယိုပြီး ပူတယ်။</p>
<h4>Latching</h4><p>Relay ရဲ့ contact ကို start button နဲ့ parallel ဆက်ရင် လက်လွှတ်ပြီးလည်း ကွိုင် ဆက်ဖွင့်နေတယ်: အခြေခံ မော်တာ start/stop circuit ပါ။</p>`},
prot:{
en:`<h4>Overload versus short circuit</h4><p>An overload is a moderately high current for a long time; the thermal strip bends and trips. A short is a huge current; the magnetic coil trips in milliseconds.</p>
<h4>Breaking capacity</h4><p>A breaker must be able to interrupt the largest possible fault current, for example 6 kA. Too small and it can fail violently.</p>
<h4>Selectivity</h4><p>The device nearest the fault should trip first, so the rest keeps working.</p>
<h4>Testing</h4><p>Press the RCD test button regularly. If a device keeps tripping, find the cause; never fit a bigger one to stop it. All panel work needs a qualified electrician and local regulations.</p>`,
my:`<h4>Overload နဲ့ short circuit</h4><p>Overload က အတန်အသင့်များတဲ့ လျှပ်စီး အချိန်ကြာကြာ: thermal ပြားက ကွေးပြီး trip။ Short က လျှပ်စီး အရမ်းကြီး: magnetic ကွိုင်က millisecond အတွင်း trip။</p>
<h4>Breaking capacity</h4><p>Breaker က ဖြစ်နိုင်တဲ့ အကြီးဆုံး fault current ကို ဖြတ်နိုင်ရမယ်၊ ဥပမာ 6 kA။ သေးလွန်းရင် ပြင်းထန်စွာ ပျက်နိုင်တယ်။</p>
<h4>Selectivity</h4><p>Fault နဲ့ အနီးဆုံး device က အရင် trip သင့်တယ်၊ ကျန်တာ ဆက်အလုပ်လုပ်နိုင်အောင်။</p>
<h4>စမ်းသပ်ခြင်း</h4><p>RCD test button ကို ပုံမှန် နှိပ်စမ်းပါ။ ခဏခဏ trip ရင် အကြောင်းရင်းရှာပါ၊ ရပ်အောင် ပိုကြီးတာ ဘယ်တော့မှ မထည့်ပါနဲ့။ Panel အလုပ်အားလုံး ကျွမ်းကျင် electrician နဲ့ ဒေသတွင်း စည်းမျဉ်း လိုတယ်။</p>`}
});
