const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:360,height:740}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/user/TikiMaths/index.html');await p.waitForTimeout(400);
const H=()=>p.evaluate(()=>[document.documentElement.scrollHeight,document.documentElement.scrollWidth]);
const bad=[];
const pages=await p.evaluate(()=>CHAPTERS.pct.course.filter(l=>['l5','l10','l11','l12'].includes(l.id)).map(l=>[l.id,l.pages.map((x,i)=>[x.t,i,x.stepQ])]));
for(const [lid,pp] of pages)for(const [t,i,sq] of pp){
 await p.evaluate(([l,i])=>{state.hero.asked=true;state.hero.id='a';UI.go('courseLesson','pct',l,i)},[lid,i]);await p.waitForTimeout(200);
 let h=await H();if(h[0]>740||h[1]>360)bad.push([lid,i,t,h]);
 if(t==='try'){let n=0;while(n<4){await p.fill('input.num','1,5');await p.getByText('Valider').click();await p.waitForTimeout(100);h=await H();if(h[0]>740||h[1]>360)bad.push([lid,i,'try étape',n,h]);const nx=p.getByText('Étape suivante');if(await nx.count())await nx.click();else break;n++;}}
}
console.log(JSON.stringify(bad));await b.close()})()
