const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:360,height:740}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/TikiMaths/index.html');await p.waitForTimeout(400);
const ls=await p.evaluate(()=>CHAPTERS.pct.course.map(l=>[l.id,l.pages.map((x,i)=>[x.t,i]).filter(x=>x[0]==='cloze'||x[0]==='cahier')]));
const bad=[];
const H=()=>p.evaluate(()=>[document.documentElement.scrollHeight,document.documentElement.scrollWidth,document.body.innerText.includes('null')]);
for(const [lid,pgs] of ls){for(const [t,i] of pgs){
 await p.evaluate(([l,i])=>{state.hero.asked=true;state.hero.id='a';UI.go('courseLesson','pct',l,i)},[lid,i]);await p.waitForTimeout(250);
 if(t==='cloze'){
  const parts=await p.evaluate(([l,i])=>CHAPTERS.pct.course.find(x=>x.id===l).pages[i].parts.map(x=>Object.values(x.blanks)),[lid,i]);
  for(let k=0;k<parts.length;k++){
   let h=await H();if(h[0]>740||h[1]>360||h[2])bad.push([lid,i,'part',k,'vide',h]);
   for(const w of parts[k]){await p.evaluate(w=>{const c=[...document.querySelectorAll('.chip')].find(x=>(x._raw||x.textContent).trim()===w);c.click()},w);await p.locator('.blank:not(.filled)').first().click();}
   h=await H();if(h[0]>740||h[1]>360||h[2])bad.push([lid,i,'part',k,'rempli',h]);
   await p.getByText('Vérifier',{exact:true}).click();await p.waitForTimeout(80);
   h=await H();if(h[0]>740||h[1]>360||h[2])bad.push([lid,i,'part',k,'vérifié',h]);
   const nx=p.getByText('Partie suivante');if(await nx.count())await nx.click();
  }
 } else {
  for(let s=0;s<6;s++){const h=await H();if(h[0]>740||h[1]>360||h[2])bad.push([lid,i,'cahier chunk',s,h]);
   const nx=p.getByRole('button',{name:/Suivant/});if(!(await nx.count())||await nx.first().isDisabled())break;
   const hid=await p.evaluate(()=>{const bt=[...document.querySelectorAll('button')].find(x=>/Suivant/.test(x.textContent));return bt&&/Suivant ➜/.test(bt.textContent)});
   if(!hid)break;await nx.first().click();await p.waitForTimeout(80);}
 }}}
console.log(JSON.stringify(bad));await b.close()})()
