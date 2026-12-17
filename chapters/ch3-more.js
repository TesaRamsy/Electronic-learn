/* Detailed explanations for chapter 3 (opened with the button under each lesson). */
addDetails({
diode:{
en:`<h4>Inside the PN junction</h4><p>N-type has spare electrons, P-type has spare "holes". Where they meet they cancel and leave a thin empty region. Forward voltage squeezes it away and current flows; reverse voltage widens it and blocks.</p>
<h4>V<sub>F</sub> is not fixed</h4><p>It rises with current and falls about 2 mV per °C. 0.7 V is a working estimate.</p>
<h4>Reverse limits</h4><p>A small leakage current flows in reverse (larger in Schottky diodes, and more when hot). Beyond the reverse voltage rating the diode breaks down and is usually destroyed.</p>
<h4>Testing</h4><p>In diode mode a good diode reads about 0.5-0.7 V one way and "OL" the other. 0 both ways means shorted; OL both ways means open.</p>`,
my:`<h4>PN junction အတွင်း</h4><p>N-type မှာ electron ပိုနေ၊ P-type မှာ "hole" ပိုနေတယ်။ ဆုံတဲ့နေရာမှာ ချေဖျက်ပြီး ဗလာအလွှာပါးလေး ကျန်တယ်။ Forward ဗို့အားက အဲဒါကို ညှစ်ထုတ်လို့ စီးတယ်၊ reverse ဗို့အားက ကျယ်စေပြီး ပိတ်တယ်။</p>
<h4>V<sub>F</sub> က ပုံသေ မဟုတ်ဘူး</h4><p>လျှပ်စီးများရင် တက်တယ်၊ 1 °C တက်တိုင်း 2 mV လောက် ကျတယ်။ 0.7 V က ခန့်မှန်းတန်ဖိုးပါ။</p>
<h4>Reverse ကန့်သတ်ချက်</h4><p>Reverse မှာ leakage လျှပ်စီး နည်းနည်း စီးတယ် (Schottky မှာ ပိုများ၊ ပူရင် ပိုများ)။ Reverse voltage rating ကျော်ရင် breakdown ဖြစ်ပြီး များသောအားဖြင့် ပျက်တယ်။</p>
<h4>စမ်းသပ်ခြင်း</h4><p>Diode mode မှာ ကောင်းတဲ့ diode က တစ်ဘက် 0.5-0.7 V၊ နောက်တစ်ဘက် "OL" ပြတယ်။ နှစ်ဘက်လုံး 0 ဆို short၊ နှစ်ဘက်လုံး OL ဆို open။</p>`},
zener:{
en:`<h4>Design steps</h4><p>1. Choose R for the <b>lowest</b> input and the <b>largest</b> load, so the Zener still has a few mA. 2. Check Zener power at the <b>highest</b> input with <b>no</b> load. 3. Check the resistor's power too.</p>
<h4>Why it is not perfect</h4><p>V<sub>Z</sub> changes a little with current and temperature, and each part has a tolerance. Around 5 to 6 V Zeners are the most stable over temperature.</p>
<h4>Signal clamping</h4><p>A resistor plus a Zener stops a spike from reaching an input pin. Zeners have capacitance and leakage, so check this for fast or weak signals.</p>
<h4>Better references</h4><p>For accurate voltage use a reference IC such as the TL431.</p>`,
my:`<h4>Design အဆင့်များ</h4><p>1. Input <b>အနိမ့်ဆုံး</b>၊ load <b>အများဆုံး</b> မှာတောင် Zener ထဲ mA အနည်းငယ် ကျန်အောင် R ရွေးပါ။ 2. Input <b>အမြင့်ဆုံး</b>၊ load <b>မရှိ</b> မှာ Zener ပါဝါ စစ်ပါ။ 3. Resistor ပါဝါလည်း စစ်ပါ။</p>
<h4>ဘာလို့ မပြီးပြည့်စုံလဲ</h4><p>V<sub>Z</sub> က လျှပ်စီးနဲ့ အပူချိန်အလိုက် နည်းနည်း ပြောင်းပြီး ပစ္စည်းတိုင်းမှာ tolerance ရှိတယ်။ 5-6 V Zener တွေက အပူချိန်အပေါ် အတည်ငြိမ်ဆုံး။</p>
<h4>Signal clamp</h4><p>Resistor + Zener က spike ကို input pin မရောက်အောင် တားတယ်။ Zener မှာ capacitance နဲ့ leakage ရှိလို့ မြန်တဲ့/အားနည်းတဲ့ signal မှာ စစ်ပါ။</p>
<h4>ပိုကောင်းတဲ့ reference</h4><p>တိကျတဲ့ ဗို့အားလိုရင် TL431 လို reference IC သုံးပါ။</p>`},
led:{
en:`<h4>Why a resistor is needed</h4><p>Past V<sub>F</sub> a tiny voltage rise makes the current climb steeply. Without a resistor the LED takes too much, heats, V<sub>F</sub> falls and it takes even more.</p>
<h4>Series, not shared</h4><p>Give each parallel LED or string its own resistor. LEDs sharing one resistor do not split current equally.</p>
<h4>Brightness by PWM</h4><p>Switching fast and changing the duty dims an LED without changing its colour much.</p>
<h4>Power LEDs</h4><p>1 W and larger LEDs need a heatsink and a constant-current driver. Very bright LEDs can hurt the eyes, do not stare into them.</p>`,
my:`<h4>Resistor ဘာလို့ လိုလဲ</h4><p>V<sub>F</sub> ကျော်ရင် ဗို့အား နည်းနည်းတက်ရုံနဲ့ လျှပ်စီး ထိုးတက်တယ်။ Resistor မရှိရင် LED က များလွန်းစွာ စားပြီး ပူ၊ V<sub>F</sub> ကျ၊ ပိုတောင် စားတယ်။</p>
<h4>တစ်ခုစီ resistor</h4><p>Parallel LED (ဒါမှမဟုတ် string) တိုင်းကို သူ့ resistor သီးခြား ပေးပါ။ Resistor တစ်လုံး မျှသုံးရင် လျှပ်စီး အညီ မခွဲဘူး။</p>
<h4>PWM နဲ့ အလင်းချိန်</h4><p>မြန်မြန် ဖွင့်ပိတ်ပြီး duty ပြောင်းရင် အရောင် သိပ်မပြောင်းဘဲ မှိန်လို့ရတယ်။</p>
<h4>Power LED</h4><p>1 W နဲ့အထက် LED က heatsink နဲ့ constant-current driver လိုတယ်။ အရမ်းလင်းတဲ့ LED က မျက်စိ ထိခိုက်နိုင်လို့ စူးစိုက်မကြည့်ပါနဲ့။</p>`},
rect:{
en:`<h4>How the bridge steers current</h4><p>In each half cycle two diodes on opposite sides conduct, so current always leaves the + terminal. That is also why two diode drops (≈1.4 V) are lost.</p>
<h4>Current pulses</h4><p>The capacitor recharges only near the peaks, in short high pulses. The transformer and diodes must be rated well above the DC current; a common guide is a transformer of about 1.6 to 1.8 × the DC current.</p>
<h4>Too big a capacitor</h4><p>It makes a large inrush at switch-on and sharper pulses. Calculate, then add margin, not ten times.</p>
<h4>Today</h4><p>Most supplies are switching types: they rectify the mains, chop it at high frequency and use a tiny transformer. Their capacitors stay dangerously charged, so leave repairs to qualified people.</p>`,
my:`<h4>Bridge က လျှပ်စီးကို ဘယ်လိုလမ်းညွှန်လဲ</h4><p>Half cycle တိုင်းမှာ မျက်နှာချင်းဆိုင် diode ၂ လုံး စီးလို့ လျှပ်စီးက + terminal ကနေပဲ အမြဲထွက်တယ်။ ဒါကြောင့် diode drop ၂ ခု (≈1.4 V) ဆုံးတာ။</p>
<h4>လျှပ်စီး pulse</h4><p>Capacitor က peak နားမှာပဲ တိုတို အမြင့်မြင့် pulse နဲ့ အားဖြည့်တယ်။ Transformer နဲ့ diode rating က DC လျှပ်စီးထက် အတော်ပိုရမယ်၊ transformer ကို DC လျှပ်စီးရဲ့ 1.6-1.8 ဆ လောက် ရွေးလေ့ရှိတယ်။</p>
<h4>Capacitor ကြီးလွန်းရင်</h4><p>ဖွင့်ချိန် inrush များပြီး pulse ပိုစူးတယ်။ တွက်ပြီး margin နည်းနည်းထည့်ပါ၊ ၁၀ ဆ မထည့်ပါနဲ့။</p>
<h4>ယနေ့ခေတ်</h4><p>Supply အများစုက switching အမျိုးအစား: မီးလိုင်းကို rectify လုပ်၊ frequency မြင့်နဲ့ ဖြတ်၊ transformer သေးသေး သုံးတယ်။ သူတို့ capacitor မှာ အန္တရာယ်ရှိတဲ့ အား ကျန်လို့ ပြင်တာကို ကျွမ်းကျင်သူကို အပ်ပါ။</p>`},
vreg:{
en:`<h4>Heatsink calculation</h4><div class="f">T<sub>j</sub> = T<sub>ambient</sub> + P × (θ<sub>jc</sub> + θ<sub>sink</sub>)</div>
<p>TO-220: θ<sub>jc</sub> about 3-5 °C/W. Without a heatsink the total is about 50-65 °C/W.</p>
<h4>LDO</h4><p>Low-dropout types (for example AMS1117-3.3, about 1 V dropout) work with less headroom. Check which capacitor type they need to stay stable.</p>
<h4>Protection</h4><p>7805 and LM317 limit current and shut down when too hot. Reversed polarity can still destroy them; add a diode.</p>
<h4>Metal tab</h4><p>The tab is not always ground: on the 7805 it is GND, on the LM317 it is OUTPUT. Insulate it from a grounded heatsink when needed.</p>`,
my:`<h4>Heatsink တွက်နည်း</h4><div class="f">T<sub>j</sub> = T<sub>ambient</sub> + P × (θ<sub>jc</sub> + θ<sub>sink</sub>)</div>
<p>TO-220: θ<sub>jc</sub> က 3-5 °C/W လောက်။ Heatsink မပါရင် စုစုပေါင်း 50-65 °C/W လောက်။</p>
<h4>LDO</h4><p>Low-dropout အမျိုးအစား (ဥပမာ AMS1117-3.3, dropout 1 V လောက်) က ဗို့အားကွာဟချက် နည်းနည်းနဲ့ ရတယ်။ တည်ငြိမ်ဖို့ ဘယ် capacitor အမျိုးအစား လိုလဲ စစ်ပါ။</p>
<h4>ကာကွယ်မှု</h4><p>7805 နဲ့ LM317 က လျှပ်စီးကန့်သတ်ပြီး အပူလွန်ရင် ပိတ်တယ်။ Polarity ပြောင်းပြန်ဆို ပျက်နိုင်သေးလို့ diode ထည့်ပါ။</p>
<h4>သတ္တု tab</h4><p>Tab က အမြဲ ground မဟုတ်ဘူး: 7805 မှာ GND၊ LM317 မှာ OUTPUT။ လိုအပ်ရင် ground ချထားတဲ့ heatsink ကနေ insulate လုပ်ပါ။</p>`},
bjt:{
en:`<h4>Three regions</h4><p><b>Cut-off</b>: V<sub>BE</sub> below about 0.6 V. <b>Active</b>: I<sub>C</sub> = β I<sub>B</sub>, used for amplifiers. <b>Saturation</b>: the load limits the current, used for switches.</p>
<h4>Do not trust β</h4><p>β varies widely between parts, with current and temperature. Switch designs therefore use a "forced β" of about 10.</p>
<h4>Base resistors</h4><p>The base-emitter is a diode: without R<sub>B</sub> it takes huge current. A 10 kΩ from base to emitter keeps the transistor off when the pin floats.</p>
<h4>Darlington and arrays</h4><p>A Darlington pair multiplies the gains but drops about 1 V when on. The ULN2003 holds seven of them with flyback diodes for relays.</p>`,
my:`<h4>အခြေအနေ ၃ မျိုး</h4><p><b>Cut-off</b>: V<sub>BE</sub> 0.6 V လောက်အောက်။ <b>Active</b>: I<sub>C</sub> = β I<sub>B</sub>, amplifier အတွက်။ <b>Saturation</b>: load က လျှပ်စီးကို ကန့်သတ်တယ်၊ switch အတွက်။</p>
<h4>β ကို မယုံပါနဲ့</h4><p>β က ပစ္စည်းတစ်ခုနဲ့တစ်ခု၊ လျှပ်စီး၊ အပူချိန်အလိုက် အများကြီး ကွဲတယ်။ ဒါကြောင့် switch design မှာ "forced β" 10 လောက် သုံးတယ်။</p>
<h4>Base resistor</h4><p>Base-emitter က diode ဖြစ်လို့ R<sub>B</sub> မရှိရင် လျှပ်စီး အရမ်းစားတယ်။ Base-emitter ကြား 10 kΩ က pin လွတ်နေရင် transistor ပိတ်နေစေတယ်။</p>
<h4>Darlington နဲ့ array</h4><p>Darlington pair က gain မြှောက်ပေမဲ့ ဖွင့်ထားရင် 1 V လောက် ကျတယ်။ ULN2003 မှာ flyback diode ပါ ၇ ခု ပါလို့ relay မောင်းဖို့ ကောင်းတယ်။</p>`},
mosfet:{
en:`<h4>N and P channel</h4><p>N-channel turns on when the gate is above the source; it is the usual low-side switch. P-channel turns on when the gate is below the source and suits the high side.</p>
<h4>Switching losses</h4><p>The gate is a capacitor. While it charges, the MOSFET is half on and heats. At high PWM frequency use a gate driver to switch quickly.</p>
<h4>Body diode</h4><p>There is a diode inside from source to drain. It conducts if the drain goes below the source.</p>
<h4>Handling</h4><p>The gate oxide is thin: static electricity can destroy it. Keep V<sub>GS</sub> within the rating, often ±20 V or less. R<sub>DS(on)</sub> also rises when hot, roughly 1.5× at 100 °C.</p>`,
my:`<h4>N နဲ့ P channel</h4><p>N-channel က gate ဗို့အား source ထက်မြင့်ရင် ဖွင့်တယ်၊ low-side switch အဖြစ် အသုံးများ။ P-channel က gate က source ထက်နိမ့်ရင် ဖွင့်တယ်၊ high side နဲ့ ကိုက်တယ်။</p>
<h4>Switching loss</h4><p>Gate က capacitor ပါ။ အားသွင်းနေတုန်း MOSFET က တစ်ဝက်ဖွင့်ပြီး ပူတယ်။ PWM frequency မြင့်ရင် မြန်မြန် switch ဖို့ gate driver သုံးပါ။</p>
<h4>Body diode</h4><p>အတွင်းမှာ source ကနေ drain ဆီ diode ပါတယ်။ Drain က source ထက်နိမ့်ရင် စီးတယ်။</p>
<h4>ကိုင်တွယ်ခြင်း</h4><p>Gate oxide က ပါးလို့ static electricity က ဖျက်နိုင်တယ်။ V<sub>GS</sub> ကို rating အတွင်း (များသောအားဖြင့် ±20 V သို့ အောက်) ထားပါ။ R<sub>DS(on)</sub> က ပူရင် တက်တယ်၊ 100 °C မှာ 1.5 ဆ လောက်။</p>`},
thyr:{
en:`<h4>Zero-cross versus phase control</h4><p>Solid-state relays for heaters usually switch whole half cycles at the zero crossing, which makes little noise. Dimmers cut part of each half cycle, which creates interference and needs a filter.</p>
<h4>Triggering a TRIAC safely</h4><p>An opto-triac (MOC3021, or MOC3041 with zero-cross) isolates the MCU from the mains.</p>
<h4>Inductive loads</h4><p>A TRIAC may fail to turn off with motors because current lags voltage. An RC snubber helps.</p>
<h4>IGBT or MOSFET?</h4><p>MOSFET: lower voltage, high switching frequency. IGBT: hundreds to thousands of volts, large current, lower frequency. In VFDs the DC bus stays charged after switch-off; only qualified people should open them.</p>`,
my:`<h4>Zero-cross နဲ့ phase control</h4><p>Heater အတွက် solid-state relay က များသောအားဖြင့် zero crossing မှာ half cycle အပြည့်လိုက် ဖွင့်ပိတ်လို့ noise နည်းတယ်။ Dimmer က half cycle တစ်စိတ်ကို ဖြတ်လို့ interference ထွက်ပြီး filter လိုတယ်။</p>
<h4>TRIAC ကို ဘေးကင်းစွာ trigger လုပ်ခြင်း</h4><p>Opto-triac (MOC3021၊ zero-cross ပါ MOC3041) က MCU ကို မီးလိုင်းကနေ ခွဲထားပေးတယ်။</p>
<h4>Inductive load</h4><p>မော်တာမှာ လျှပ်စီးက ဗို့အားနောက်ကျလို့ TRIAC မပိတ်နိုင်တာ ဖြစ်တတ်တယ်။ RC snubber က ကူညီတယ်။</p>
<h4>IGBT လား MOSFET လား</h4><p>MOSFET: ဗို့အားနိမ့်၊ switching frequency မြင့်။ IGBT: ဗို့အား ရာ/ထောင်ချီ၊ လျှပ်စီးကြီး၊ frequency နိမ့်။ VFD ရဲ့ DC bus က ပိတ်ပြီးလည်း အားကျန်လို့ ကျွမ်းကျင်သူပဲ ဖွင့်သင့်တယ်။</p>`},
opto:{
en:`<h4>Choosing the resistor on the output</h4><p>A smaller pull-up switches faster but needs more I<sub>C</sub>. A large one saves current but makes slow edges. PC817 suits signals of a few kHz; for fast data use a high-speed type (6N137).</p>
<h4>CTR ageing</h4><p>The LED dims over years, so CTR falls. Leave at least a 2× margin.</p>
<h4>Protecting the input side</h4><p>Add a diode in reverse across the LED (it only stands about 6 V backwards). A Zener or second resistor can raise the on-threshold so that small leakage does not look like a signal.</p>
<h4>PLC inputs</h4><p>24 V PLC inputs are built this way, with a threshold and a filter against noise.</p>`,
my:`<h4>Output resistor ရွေးခြင်း</h4><p>Pull-up သေးရင် မြန်မြန် switch ပေမဲ့ I<sub>C</sub> ပိုလိုတယ်။ ကြီးရင် လျှပ်စီးချွေတာပေမဲ့ အစွန်း နှေးတယ်။ PC817 က kHz အနည်းငယ်အထိ ကိုက်တယ်၊ မြန်တဲ့ data အတွက် high-speed (6N137) သုံးပါ။</p>
<h4>CTR အိုမင်းခြင်း</h4><p>နှစ်ကြာရင် LED မှိန်လို့ CTR ကျတယ်။ အနည်းဆုံး ၂ ဆ margin ထားပါ။</p>
<h4>Input ဘက် ကာကွယ်ခြင်း</h4><p>LED ကို ဖြတ်ပြီး ပြောင်းပြန် diode ထည့်ပါ (LED က reverse 6 V လောက်ပဲ ခံနိုင်)။ Zener ဒါမှမဟုတ် ဒုတိယ resistor နဲ့ on-threshold မြှင့်ရင် leakage နည်းနည်းကို signal လို့ မထင်ဘူး။</p>
<h4>PLC input</h4><p>24 V PLC input တွေကို ဒီနည်းနဲ့ပဲ threshold နဲ့ noise filter ထည့်ပြီး လုပ်ထားတယ်။</p>`}
});
