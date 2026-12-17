/* Detailed explanations for chapter 1 (opened with the button under each lesson). */
addDetails({
vir:{
en:`<h4>What is really moving?</h4><p>In a metal wire, free electrons drift from − to +. By convention we draw current from + to −. Every formula works with the conventional direction.</p>
<h4>Voltage is always between two points</h4><p>Saying "this point is 5 V" means 5 V higher than a chosen reference (ground). That is why a meter has two probes, and why a bird on one power line is not shocked.</p>
<h4>Which one hurts?</h4><p>Current through the body does the harm: a few tens of mA through the chest can kill. Voltage decides how much current can be pushed through skin, so mains voltage is dangerous.</p>
<h4>Power and energy</h4><p>Power is the rate; energy is power × time. A 100 W lamp on for 10 hours uses 1000 Wh = 1 kWh, the unit on an electricity bill.</p>`,
my:`<h4>တကယ် ရွေ့နေတာ ဘာလဲ</h4><p>သတ္တုကြိုးထဲမှာ free electron တွေက − ကနေ + ဘက်ကို ရွေ့တယ်။ ဒါပေမဲ့ သတ်မှတ်ချက်အရ လျှပ်စီးကို + ကနေ − ဆွဲကြတယ်။ ပုံသေနည်းအားလုံး ဒီ conventional ဦးတည်ရာနဲ့ မှန်တယ်။</p>
<h4>ဗို့အားက အမြဲ အမှတ်နှစ်ခုကြား</h4><p>"ဒီအမှတ်က 5 V" ဆိုတာ ရွေးထားတဲ့ reference (ground) ထက် 5 V မြင့်တယ်လို့ ဆိုလိုတယ်။ ဒါကြောင့် မီတာမှာ probe နှစ်ချောင်းရှိတာ၊ ကြိုးတစ်ချောင်းတည်းပေါ် နားတဲ့ ငှက် ဓာတ်မလိုက်တာ။</p>
<h4>ဘယ်ဟာက အန္တရာယ်ပေးလဲ</h4><p>ခန္ဓာကိုယ်ကို ဖြတ်တဲ့ လျှပ်စီးက ထိခိုက်စေတာ: ရင်ဘတ်ကို mA ဆယ်ဂဏန်း ဖြတ်ရင် သေနိုင်တယ်။ ဗို့အားက အရေပြားကို ဖြတ်ပြီး လျှပ်စီး ဘယ်လောက် တွန်းနိုင်မလဲ ဆုံးဖြတ်လို့ မီးလိုင်းဗို့အားက အန္တရာယ်ရှိတယ်။</p>
<h4>ပါဝါနဲ့ စွမ်းအင်</h4><p>ပါဝါက နှုန်း၊ စွမ်းအင်က ပါဝါ × အချိန်။ 100 W မီးလုံး ၁၀ နာရီ ဖွင့်ရင် 1000 Wh = 1 kWh (မီတာခ တွက်တဲ့ ယူနစ်)။</p>`},
ohm:{
en:`<h4>Why it matters</h4><p>With any two of V, I and R you can find the third. Use volts, amps and ohms, or volts, mA and kΩ (they also match).</p>
<h4>Common mistake</h4><p>V in V = I × R is the voltage <b>across that resistor</b>, not the supply voltage. In the LED example the resistor sees 3 V, not 5 V.</p>
<h4>When it does not hold</h4><p>Diodes, LEDs, transistors and lamps are not ohmic: their V/I ratio changes with current. A cold lamp filament has low resistance, so it draws a surge at switch-on.</p>
<h4>Temperature</h4><p>Metals gain resistance when hot. NTC thermistors lose it, which is why they make temperature sensors.</p>`,
my:`<h4>ဘာလို့ အရေးကြီးလဲ</h4><p>V, I, R ထဲက နှစ်ခုသိရင် တတိယတစ်ခု ရှာလို့ရတယ်။ V, A, Ω တွဲသုံး၊ ဒါမှမဟုတ် V, mA, kΩ တွဲသုံး (ဒါလည်း ကိုက်တယ်)။</p>
<h4>အမှားများတာ</h4><p>V = I × R ထဲက V က <b>အဲဒီ resistor ပေါ်က</b> ဗို့အား၊ supply ဗို့အား မဟုတ်ဘူး။ LED ဥပမာမှာ resistor က 3 V ပဲ ရတယ်၊ 5 V မဟုတ်ဘူး။</p>
<h4>မမှန်တဲ့ အခါ</h4><p>Diode, LED, transistor, မီးလုံးတွေက ohmic မဟုတ်ဘူး: V/I အချိုးက လျှပ်စီးနဲ့ ပြောင်းတယ်။ အေးနေတဲ့ filament က resistance နည်းလို့ ဖွင့်ဖွင့်ချင်း surge စားတယ်။</p>
<h4>အပူချိန်</h4><p>သတ္တုက ပူရင် resistance တက်တယ်။ NTC thermistor က ကျတယ်၊ ဒါကြောင့် temperature sensor လုပ်လို့ရတယ်။</p>`},
sp:{
en:`<h4>How to recognise them</h4><p><b>Series</b>: the same current must pass through both, with no branch between them. <b>Parallel</b>: both ends of each part join the same two points.</p>
<h4>Solving a mixed circuit</h4><p>Combine the innermost series or parallel group into one resistor, redraw, and repeat until one remains. Then work backwards to find each voltage and current.</p>
<h4>The divider trap</h4><p>A load across R2 is in parallel with R2, so V<sub>out</sub> drops. Keep the load at least 10 times R2, or add a buffer. A divider is for signals, not for powering things.</p>
<h4>In real wiring</h4><p>Sockets and lamps in a house are in parallel, so each gets full voltage. Switches and fuses are in series with what they protect.</p>`,
my:`<h4>ခွဲသိနည်း</h4><p><b>Series</b>: တူညီတဲ့ လျှပ်စီးက နှစ်ခုလုံးကို ဖြတ်ရတယ်၊ ကြားမှာ branch မရှိဘူး။ <b>Parallel</b>: ပစ္စည်းတိုင်းရဲ့ အစွန်းနှစ်ဖက်က တူညီတဲ့ အမှတ်နှစ်ခုကို ဆက်ထားတယ်။</p>
<h4>ရောနေတဲ့ circuit ဖြေရှင်းနည်း</h4><p>အတွင်းဆုံး series/parallel အုပ်စုကို resistor တစ်လုံးအဖြစ် ပေါင်း၊ ပြန်ဆွဲ၊ တစ်လုံးကျန်တဲ့အထိ ထပ်လုပ်။ ပြီးမှ နောက်ပြန်သွားပြီး ဗို့အားနဲ့ လျှပ်စီး ရှာပါ။</p>
<h4>Divider ထောင်ချောက်</h4><p>R2 ပေါ်ဆက်တဲ့ load က R2 နဲ့ parallel ဖြစ်လို့ V<sub>out</sub> ကျတယ်။ Load ကို R2 ရဲ့ အနည်းဆုံး ၁၀ ဆ ထားပါ၊ ဒါမှမဟုတ် buffer ထည့်ပါ။ Divider က signal အတွက်၊ ပစ္စည်းကို ပါဝါပေးဖို့ မဟုတ်ဘူး။</p>
<h4>တကယ့် wiring မှာ</h4><p>အိမ်က ပလပ်ပေါက်နဲ့ မီးတွေက parallel မို့ တစ်ခုချင်း ဗို့အားအပြည့် ရတယ်။ Switch နဲ့ fuse က ကာကွယ်မယ့်အရာနဲ့ series။</p>`},
kirch:{
en:`<h4>Why they are true</h4><p>KCL: charge cannot pile up at a junction. KVL: going round a loop you return to the same point, so the rises and drops of energy cancel.</p>
<h4>Signs</h4><p>Pick a current direction and walk round the loop. Crossing a resistor in the current direction is a drop (−IR); going from − to + through a source is a rise (+V). If an answer is negative, the current simply flows the other way.</p>
<h4>Two loops</h4><p>Write one KVL equation per loop and use KCL at the shared junction, then solve the equations together.</p>
<h4>Fault finding</h4><p>If the drops along a series circuit do not add to the supply, you have missed one, often a bad terminal or corroded contact dropping voltage.</p>`,
my:`<h4>ဘာလို့ မှန်လဲ</h4><p>KCL: junction မှာ charge စုပုံမနေနိုင်ဘူး။ KVL: loop တစ်ပတ်ပတ်ရင် မူလအမှတ် ပြန်ရောက်လို့ စွမ်းအင် တက်တာနဲ့ ကျတာ ချေဖျက်သွားတယ်။</p>
<h4>အပေါင်း/အနုတ်</h4><p>လျှပ်စီးဦးတည်ရာ တစ်ခုရွေးပြီး loop ပတ်ပါ။ Resistor ကို လျှပ်စီးအတိုင်း ဖြတ်ရင် ကျ (−IR)၊ source ကို − ကနေ + ဖြတ်ရင် တက် (+V)။ အဖြေ အနုတ်ထွက်ရင် လျှပ်စီးက ဆန့်ကျင်ဘက် စီးတာပဲ။</p>
<h4>Loop နှစ်ခု</h4><p>Loop တစ်ခုစီအတွက် KVL ညီမျှခြင်း ရေး၊ မျှသုံးတဲ့ junction မှာ KCL သုံးပြီး အတူတူ ဖြေပါ။</p>
<h4>ပြစ်ချက်ရှာခြင်း</h4><p>Series circuit မှာ ဗို့အားကျတာတွေ ပေါင်းလို့ supply မရရင် တစ်ခု ကျန်နေပြီ၊ များသောအားဖြင့် terminal ချောင်တာ ဒါမှမဟုတ် သံချေးတက်နေတဲ့ contact က ဗို့အားကျစေတာ။</p>`},
ac:{
en:`<h4>Why RMS?</h4><p>A sine wave averages zero, yet it still heats a resistor. RMS = square the values, take the mean, then the square root. For a sine this is V<sub>p</sub> / √2. Use RMS in P = V² / R.</p>
<h4>Only for sine waves</h4><p>The 0.707 factor is for a clean sine. A square wave has RMS equal to its peak. For chopped or distorted waves use a "true RMS" meter.</p>
<h4>Why grids use AC</h4><p>Transformers can raise AC to high voltage for transmission (less current, less loss) and lower it again for use.</p>
<h4>Three phase</h4><p>Industry uses three sine waves 120° apart: 400 V between phases, 230 V phase to neutral in many countries. Chapter 9 covers it. Mains work needs a qualified person and local regulations.</p>`,
my:`<h4>ဘာလို့ RMS လဲ</h4><p>Sine wave ရဲ့ ပျမ်းမျှက သုည၊ ဒါပေမဲ့ resistor ကို ပူစေတုန်းပဲ။ RMS = တန်ဖိုးတွေကို နှစ်ထပ်တင်၊ ပျမ်းမျှယူ၊ square root။ Sine အတွက် V<sub>p</sub> / √2 ရတယ်။ P = V² / R မှာ RMS သုံးပါ။</p>
<h4>Sine အတွက်ပဲ</h4><p>0.707 က sine သန့်သန့်အတွက်ပါ။ Square wave ရဲ့ RMS က peak နဲ့ ညီတယ်။ ဖြတ်ထား/ပုံပျက်နေတဲ့ လှိုင်းအတွက် "true RMS" မီတာ သုံးပါ။</p>
<h4>Grid က ဘာလို့ AC သုံးလဲ</h4><p>Transformer က AC ကို ဗို့အားမြင့်တင်ပြီး ပို့နိုင်တယ် (လျှပ်စီးနည်း၊ ဆုံးရှုံးမှုနည်း)၊ သုံးတဲ့နေရာမှာ ပြန်ချနိုင်တယ်။</p>
<h4>Three phase</h4><p>စက်ရုံမှာ 120° စီကွာတဲ့ sine ၃ ခု သုံးတယ်: နိုင်ငံတော်တော်များများမှာ phase ကြား 400 V၊ phase–neutral 230 V။ Chapter 9 မှာ လေ့လာမယ်။ မီးလိုင်းအလုပ်က ကျွမ်းကျင်သူနဲ့ ဒေသတွင်း စည်းမျဉ်းအတိုင်း ဖြစ်ရမယ်။</p>`},
rcc:{
en:`<h4>5 and 6 band resistors</h4><p>1% resistors usually have 5 bands: three digits, multiplier, tolerance. A 6th band gives the temperature coefficient.</p>
<div class="ex"><b class="t">Example</b>Brown, black, black, red, brown = 100 × 100 = 10 kΩ ±1%</div>
<h4>SMD codes</h4><p>"472" = 47 × 10² = 4.7 kΩ. "1002" = 100 × 10² = 10 kΩ. "4R7" = 4.7 Ω.</p>
<h4>Standard values</h4><p>Resistors come in series such as E12 (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82) and E24. Choose the nearest.</p>
<h4>When unsure</h4><p>Colors can be hard to read. Measure with a multimeter, with the resistor out of the circuit.</p>`,
my:`<h4>5 နဲ့ 6 band resistor</h4><p>1% resistor မှာ များသောအားဖြင့် band ၅ ခု: ဂဏန်း ၃ လုံး၊ multiplier၊ tolerance။ ၆ ခုမြောက်က temperature coefficient။</p>
<div class="ex"><b class="t">ဥပမာ</b>Brown, black, black, red, brown = 100 × 100 = 10 kΩ ±1%</div>
<h4>SMD ကုဒ်</h4><p>"472" = 47 × 10² = 4.7 kΩ။ "1002" = 100 × 10² = 10 kΩ။ "4R7" = 4.7 Ω။</p>
<h4>စံတန်ဖိုးများ</h4><p>Resistor က E12 (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82) နဲ့ E24 လို series နဲ့ လာတယ်။ အနီးဆုံးကို ရွေးပါ။</p>
<h4>မသေချာရင်</h4><p>အရောင်ဖတ်ရ ခက်တတ်တယ်။ Resistor ကို circuit ကနေ ဖြုတ်ပြီး multimeter နဲ့ တိုင်းပါ။</p>`},
sup:{
en:`<h4>Why sources are replaced that way</h4><p>A turned-off ideal voltage source holds 0 V, which is a wire. A turned-off ideal current source passes 0 A, which is a gap. A real source keeps its internal resistance.</p>
<h4>Watch the direction</h4><p>Give each partial result a sign. If one source pushes current the opposite way through a branch, subtract it.</p>
<h4>When to use it</h4><p>It is handy for two or three sources, or to see how much each contributes, such as a signal riding on a DC bias in an amplifier.</p>
<h4>Limit</h4><p>It works only for linear parts. Diodes and transistors (as switches) break it, and power must be calculated from the final total.</p>`,
my:`<h4>Source တွေကို ဘာလို့ အဲလို အစားထိုးလဲ</h4><p>ပိတ်ထားတဲ့ ideal voltage source က 0 V ဖြစ်လို့ ကြိုးနဲ့ တူတယ်။ ပိတ်ထားတဲ့ ideal current source က 0 A ဖြစ်လို့ ပြတ်နေတာနဲ့ တူတယ်။ တကယ့် source ဆိုရင် internal resistance ကျန်ထားရမယ်။</p>
<h4>ဦးတည်ရာ သတိထားပါ</h4><p>ရလဒ်တစ်ခုချင်းမှာ အပေါင်း/အနုတ် ထားပါ။ Source တစ်ခုက branch ထဲ ဆန့်ကျင်ဘက် တွန်းရင် နုတ်ပါ။</p>
<h4>ဘယ်အချိန် သုံးလဲ</h4><p>Source ၂-၃ ခုရှိရင်၊ ဒါမှမဟုတ် တစ်ခုချင်း ဘယ်လောက်ပါဝင်လဲ သိချင်ရင် အဆင်ပြေတယ်၊ ဥပမာ amplifier ထဲ DC bias ပေါ် signal စီးနေတာ။</p>
<h4>ကန့်သတ်ချက်</h4><p>Linear ပစ္စည်းအတွက်ပဲ ရတယ်။ Diode နဲ့ transistor switch ပါရင် မရဘူး၊ ပါဝါကို နောက်ဆုံး စုစုပေါင်းကနေ တွက်ရမယ်။</p>`},
thev:{
en:`<h4>What it really tells you</h4><p>V<sub>th</sub> is what you measure with nothing connected. R<sub>th</sub> tells how much the voltage sags under load.</p>
<h4>Finding R<sub>th</sub> on a bench</h4><p>Measure the open voltage, then connect a known load R<sub>L</sub> and measure V<sub>L</sub>.</p>
<div class="f">R<sub>th</sub> = R<sub>L</sub> × (V<sub>open</sub> − V<sub>L</sub>) / V<sub>L</sub></div>
<p>Never find it by shorting a battery or supply: the current can be dangerous.</p>
<h4>Real examples</h4><p>A battery is a voltage source with internal resistance that rises as it ages. That is why a weak battery reads 12 V but cannot start a motor.</p>
<h4>Maximum power is not maximum efficiency</h4><p>At R<sub>L</sub> = R<sub>th</sub> half the power is lost inside the source. That suits radio signals, not power supplies.</p>`,
my:`<h4>တကယ် ဘာပြောပြလဲ</h4><p>V<sub>th</sub> က ဘာမှမဆက်ဘဲ တိုင်းရတဲ့ ဗို့အား။ R<sub>th</sub> က load ဆက်ရင် ဗို့အား ဘယ်လောက်ကျမလဲ ပြတယ်။</p>
<h4>လက်တွေ့မှာ R<sub>th</sub> ရှာနည်း</h4><p>Open ဗို့အားကို တိုင်း၊ ပြီးရင် သိထားတဲ့ load R<sub>L</sub> ဆက်ပြီး V<sub>L</sub> တိုင်းပါ။</p>
<div class="f">R<sub>th</sub> = R<sub>L</sub> × (V<sub>open</sub> − V<sub>L</sub>) / V<sub>L</sub></div>
<p>Battery ဒါမှမဟုတ် supply ကို short လုပ်ပြီး ဘယ်တော့မှ မရှာပါနဲ့: လျှပ်စီးက အန္တရာယ်ရှိတယ်။</p>
<h4>တကယ့် ဥပမာ</h4><p>Battery က internal resistance ပါတဲ့ voltage source ပါ၊ ဟောင်းလာရင် resistance တက်တယ်။ ဒါကြောင့် အားနည်းတဲ့ battery က 12 V ပြပေမဲ့ မော်တာ မနှိုးနိုင်ဘူး။</p>
<h4>ပါဝါအများဆုံး ≠ efficiency အကောင်းဆုံး</h4><p>R<sub>L</sub> = R<sub>th</sub> မှာ ပါဝါတစ်ဝက် source ထဲမှာ ဆုံးတယ်။ Radio signal နဲ့ ကိုက်ပေမဲ့ power supply နဲ့ မကိုက်ဘူး။</p>`},
mm:{
en:`<h4>Before every measurement</h4><p>Check the dial, then the lead jacks, then the range. After measuring current, move the red lead back to V/Ω at once.</p>
<h4>Why parallel and series</h4><p>A voltmeter has very high resistance, so it takes almost no current. An ammeter has very low resistance, so placed across a supply it is a short.</p>
<h4>Finding a fault</h4><p>With power on, measure voltage from 0 V along the circuit. Where the voltage disappears is where the break is. A closed switch should show about 0 V across it.</p>
<h4>Safety for mains</h4><p>Use CAT III/IV rated meter and probes, check the meter on a known live source before and after, and keep fingers behind the probe guards. Work on mains only with qualified supervision and follow local regulations.</p>`,
my:`<h4>တိုင်းတိုင်း မတိုင်းခင်</h4><p>Dial၊ ပြီးရင် lead jack၊ ပြီးရင် range ကို စစ်ပါ။ လျှပ်စီးတိုင်းပြီးတာနဲ့ အနီ lead ကို V/Ω ဆီ ချက်ချင်း ပြန်ထိုးပါ။</p>
<h4>ဘာလို့ parallel နဲ့ series လဲ</h4><p>Voltmeter က resistance အရမ်းမြင့်လို့ လျှပ်စီး မယူသလောက်ပဲ။ Ammeter က resistance အရမ်းနည်းလို့ supply ကို ဖြတ်ဆက်ရင် short ဖြစ်တယ်။</p>
<h4>ပြစ်ချက်ရှာနည်း</h4><p>ပါဝါဖွင့်ထားပြီး 0 V ကနေ circuit တစ်လျှောက် ဗို့အားတိုင်းပါ။ ဗို့အား ပျောက်တဲ့နေရာမှာ ပြတ်နေတာ။ ပိတ် (closed) ထားတဲ့ switch ပေါ်မှာ 0 V လောက်ပဲ ရှိသင့်တယ်။</p>
<h4>မီးလိုင်း ဘေးကင်းရေး</h4><p>CAT III/IV rating မီတာနဲ့ probe သုံး၊ တိုင်းမီနဲ့ တိုင်းပြီး သိထားတဲ့ live source မှာ မီတာကို စစ်၊ လက်ချောင်းကို probe guard နောက်မှာ ထားပါ။ ကျွမ်းကျင်သူ ကြီးကြပ်မှုနဲ့ ဒေသတွင်း စည်းမျဉ်းအတိုင်းပဲ လုပ်ပါ။</p>`},
osc:{
en:`<h4>Trigger</h4><p>The scope starts each sweep when the signal crosses the trigger level in the chosen direction. If the picture rolls, move the level inside the waveform. Use single-shot to catch a one-time glitch.</p>
<h4>Probes</h4><p>×10 loads the circuit less and reaches higher frequency. Compensate it on the scope's square-wave test point until the corners are square.</p>
<h4>Bandwidth and sampling</h4><p>A 100 MHz scope shows a 100 MHz sine at about 70% height. Square waves need several times their frequency.</p>
<h4>Important safety</h4><p>On most bench scopes the probe ground clip is connected to mains earth. Clipping it to a live or floating high-voltage point makes a short circuit. Never probe mains directly; use a differential probe, under qualified supervision.</p>`,
my:`<h4>Trigger</h4><p>Signal က ရွေးထားတဲ့ ဦးတည်ရာနဲ့ trigger level ကို ဖြတ်တဲ့အခါ scope က sweep စတယ်။ ပုံ ပြေးနေရင် level ကို လှိုင်းအတွင်း ရွှေ့ပါ။ တစ်ခါပဲဖြစ်တဲ့ glitch ဖမ်းဖို့ single-shot သုံးပါ။</p>
<h4>Probe</h4><p>×10 က circuit ကို ဝန်ပိုနည်းစေပြီး frequency ပိုမြင့်ရတယ်။ Scope ရဲ့ square-wave test point မှာ ထောင့်တွေ ညီတဲ့အထိ compensate လုပ်ပါ။</p>
<h4>Bandwidth နဲ့ sampling</h4><p>100 MHz scope က 100 MHz sine ကို အမြင့် 70% လောက်ပဲ ပြတယ်။ Square wave ဆိုရင် သူ့ frequency ရဲ့ အဆများစွာ လိုတယ်။</p>
<h4>အရေးကြီး ဘေးကင်းရေး</h4><p>Bench scope အများစုမှာ probe ground clip က မီးလိုင်း earth နဲ့ ဆက်ထားတယ်။ Live ဒါမှမဟုတ် floating ဗို့အားမြင့်အမှတ်ကို ညှပ်ရင် short ဖြစ်တယ်။ မီးလိုင်းကို တိုက်ရိုက် မတိုင်းပါနဲ့၊ differential probe ကို ကျွမ်းကျင်သူ ကြီးကြပ်မှုနဲ့ သုံးပါ။</p>`}
});
