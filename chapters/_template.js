/* TEMPLATE for a new chapter. Copy to chapters/chN.js, then add its <script> tag in index.html.
 Replace c2 with the chapter id from course.js (c2 ... c10). */
addLessons('c2',[
{id:'example-lesson',                      // unique id, never change it later
 t:{en:'Lesson title',my:'ခေါင်းစဉ်'},
 b:{
 en:`<p>Text</p>
<div class="f">V = I × R</div>
<div class="ex"><b class="t">Example</b>...</div>
<div data-fig="parts"></div>`,
 my:`<p>စာ</p>
<div class="f">V = I × R</div>
<div class="ex"><b class="t">ဥပမာ</b>...</div>
<div data-fig="parts"></div>`}}
],{
/* notes */
'example-lesson':{
 en:{k:['Key point 1','Key point 2','Key point 3'],u:['Used for 1','Used for 2']},
 my:{k:['မှတ်ချက် ၁','မှတ်ချက် ၂','မှတ်ချက် ၃'],u:['သုံးတဲ့နေရာ ၁','သုံးတဲ့နေရာ ၂']}}
},{
/* practice: [level 0 easy / 1 medium / 2 hard, question en, question my, answer en, answer my] */
'example-lesson':[
 [0,'Question?','မေးခွန်း?','Answer','အဖြေ']
]
});

/* detailed explanation: opened with the button under the lesson */
addDetails({
'example-lesson':{
 en:`<h4>Why?</h4><p>Longer explanation</p>`,
 my:`<h4>ဘာလို့လဲ</h4><p>အသေးစိတ် ရှင်းပြချက်</p>`}
});
