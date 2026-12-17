/* Run from the project folder:  node tools/check.js
   Loads the site in a fake browser and checks every lesson for common mistakes. */
const vm=require('vm'),FS=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
const el=()=>new Proxy(function(){},{get:(t,k)=>k==='style'?{setProperty(){}}:k==='dataset'?{}:k==='querySelectorAll'?()=>[]:k==='querySelector'?()=>el():k==='getBoundingClientRect'?()=>({top:0}):el(),set:()=>true,apply:()=>el()});
global.document={querySelector:()=>el(),documentElement:{style:{},dataset:{}},body:{}};
global.localStorage={getItem:()=>null,setItem(){}};global.matchMedia=()=>({matches:false});
global.navigator={language:'en'};global.addEventListener=()=>{};global.scrollTo=()=>{};global.scrollY=0;
const html=FS.readFileSync('index.html','utf8');
const files=[...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]);
let errors=[];
for(const f of files){try{vm.runInThisContext(FS.readFileSync(f,'utf8'),{filename:f})}catch(e){errors.push(f+': '+e.message)}}
if(!errors.length){
 const res=vm.runInThisContext(`(()=>{const bad=[],ls=CH.flatMap(c=>c.lessons.map(l=>[c.id,l]));
  for(const [cid,l] of ls){
   for(const lg of ['en','my']){lang=lg;const b=l.b[lg];
    for(const m of b.matchAll(/data-fig="(\\w+)"/g))if(!FIGS[m[1]])bad.push(l.id+': missing figure '+m[1]);
    for(const m of b.matchAll(/data-w="(\\w+)"/g))if(!WIDGETS[m[1]])bad.push(l.id+': missing widget '+m[1]);
    try{const n=NOTES[l.id][lg];if(n.k.length<3)bad.push(l.id+': needs 3 key notes ('+lg+')');if(n.u.length<2)bad.push(l.id+': needs 2+ uses ('+lg+')')}catch(e){bad.push(l.id+': notes missing ('+lg+')')}
    if(!DETAILS[l.id])bad.push(l.id+': detailed explanation missing ('+lg+')');
    const p=PRACTICE[l.id];if(!p||p.length<3)bad.push(l.id+': needs 3 practice items');
    else{[0,1,2].forEach(i=>{if(!p.some(x=>x[0]===i))bad.push(l.id+': practice level '+i+' missing')});p.forEach(x=>{if(x.length!==5||x.some(y=>y===''||y==null))bad.push(l.id+': practice entry needs 5 filled fields')})}
   }
   const a=(l.b.en.match(/data-w=/g)||[]).length,b2=(l.b.my.match(/data-w=/g)||[]).length,c=(l.b.en.match(/data-fig=/g)||[]).length,d=(l.b.my.match(/data-fig=/g)||[]).length;
   if(a!==b2||c!==d)bad.push(l.id+': en and my use different numbers of widgets/figures');
   if(!/data-w=|data-fig=/.test(l.b.en))bad.push(l.id+': no simulation or figure');
  }
  return {lessons:ls.length,bad}})()`);
 errors=errors.concat(res.bad);console.log('lessons:',res.lessons);
}
if(errors.length){console.log('PROBLEMS:\n- '+errors.join('\n- '));process.exit(1)}else console.log('ALL OK');
