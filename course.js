/* ============ COURSE DATA (chapter list, UI text) ============
 HOW TO ADD A CHAPTER'S LESSONS
 1. Copy chapters/_template.js to chapters/ch2.js and fill it in.
 2. Add <script src="chapters/ch2.js"></script> in index.html (before app.js).
 Each lesson needs: id (unique, never change it later), t (title) and b (body), both with en AND my.
 Mistakes show up as a red error banner at the top of the page. */

const CH=[
{id:'c1',t:{en:'1. Basic electricity',my:'၁။ အခြေခံ လျှပ်စစ်'},lessons:[]},
{id:'c2',t:{en:'2. Passive components',my:'၂။ Passive ပစ္စည်းများ'},lessons:[]},
{id:'c3',t:{en:'3. Semiconductors',my:'၃။ Semiconductor'},lessons:[]},
{id:'c4',t:{en:'4. Analog',my:'၄။ Analog'},lessons:[]},
{id:'c5',t:{en:'5. Digital',my:'၅။ Digital'},lessons:[]},
{id:'c6',t:{en:'6. Sensors & actuators',my:'၆။ Sensor နဲ့ Actuator'},lessons:[]},
{id:'c7',t:{en:'7. Microcontroller hardware',my:'၇။ Microcontroller Hardware'},lessons:[]},
{id:'c8',t:{en:'8. Communication',my:'၈။ Communication'},lessons:[]},
{id:'c9',t:{en:'9. Industrial electrical (PLC)',my:'၉။ Industrial Electrical (PLC)'},lessons:[]},
{id:'c10',t:{en:'10. Advanced',my:'၁၀။ Advanced'},lessons:[]}
];

const UI={
en:{ttl:'Electronics Course',tl:'Overall',pr:'Practice',e:'Easy',m:'Medium',h:'Hard',an:'Answer',nk:'Key notes',nu:'Where it is used',more:'Detailed explanation',les:'Lessons',soon:'Coming soon',prev:'Previous',next:'Next',mark:'Mark as learned',marked:'Learned ✓',dark:'Dark',light:'Light',lg:'မြန်မာ',
 v:'Voltage V',r:'Resistance R',i:'Current I',p:'Power P'},
my:{ttl:'အီလက်ထရောနစ် သင်တန်း',tl:'စုစုပေါင်း',pr:'လေ့ကျင့်ခန်း',e:'လွယ်',m:'အလယ်အလတ်',h:'ခက်',an:'အဖြေ',nk:'မှတ်သင့်တာများ',nu:'ဘယ်မှာသုံးလဲ',more:'အသေးစိတ် ရှင်းပြချက်',les:'သင်ခန်းစာများ',soon:'မကြာမီ ထည့်မည်',prev:'နောက်သို့',next:'ရှေ့သို့',mark:'သင်ပြီးပြီ ဟု မှတ်မည်',marked:'သင်ပြီးပြီ ✓',dark:'မှောင်',light:'လင်း',lg:'English',
 v:'ဗို့အား V',r:'ခုခံမှု R',i:'လျှပ်စီးကြောင်း I',p:'ပါဝါ P'}};

const NOTES={},PRACTICE={},DETAILS={};

/* Detailed explanation shown behind a button under each lesson: addDetails({lessonId:{en,my}}) */
function addDetails(map){
 const ids=new Set(CH.flatMap(c=>c.lessons.map(l=>l.id)));
 Object.entries(map).forEach(([id,d])=>{
  if(!ids.has(id))throw new Error('Details for unknown lesson: '+id);
  if(!d.en||!d.my)throw new Error('Details for "'+id+'" need both en and my text');
  if(DETAILS[id])throw new Error('Duplicate details: '+id);
  DETAILS[id]=d;});
}

/* Called by each chapter file. Checks for mistakes and registers the lessons. */
function addLessons(chId,lessons,notes,practice){
 const c=CH.find(x=>x.id===chId);
 if(!c)throw new Error('Unknown chapter id: '+chId);
 const used=new Set(CH.flatMap(x=>x.lessons.map(l=>l.id)));
 lessons.forEach(l=>{
  if(!l.id||!l.t||!l.b)throw new Error('A lesson in '+chId+' is missing id, t or b');
  if(!l.t.en||!l.t.my||!l.b.en||!l.b.my)throw new Error('Lesson "'+l.id+'" needs both en and my text');
  if(used.has(l.id))throw new Error('Duplicate lesson id: '+l.id);
  used.add(l.id);c.lessons.push(l);});
 Object.assign(NOTES,notes||{});Object.assign(PRACTICE,practice||{});
}
