const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:360,height:740}});
await p.goto('file:///home/user/TikiMaths/index.html');await p.waitForTimeout(300);
for(const k of [0,1,2]){await p.evaluate(k=>{state.hero.asked=true;state.hero.id='a';UI._coursePg={pct:k};UI.go('cours','pct')},k);await p.waitForTimeout(150);console.log(k,await p.evaluate(()=>[document.documentElement.scrollHeight,[...document.querySelectorAll('.mc-name strong')].map(x=>x.innerText).join(' | ')]));}
await b.close()})()
