// Calculatrice : tous les écrans où elle est proposée (« À toi », « Rappel », « Je vérifie », « Je connais déjà »), avant et après la réponse, à chaque étape. Usage : node outils/verif/calculatrice.js [largeur] [hauteur] [tirages] [chapitres, ex. aire,pyth] [dossier de captures]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),R=path.join(__dirname,'..','..'),W=+process.argv[2]||360,H=+process.argv[3]||740,REP=+process.argv[4]||4,ONLY=(process.argv[5]||'').split(',').filter(Boolean),OUT=process.argv[6];
(async()=>{const M={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(R,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html')),(e,d)=>{r.writeHead(e?404:200,{'content-type':M[path.extname(q.url.split('?')[0])||'.html']||'application/octet-stream'});r.end(d||'')})).listen(0);
const b=await chromium.launch(),errs=[],ko={};let n=0,todo=null,shot=0;
await Promise.all([0,1,2].map(async()=>{const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForTimeout(150);
 const jobs=await p.evaluate(only=>{state.hero.asked=true;state.settings.asked=true;state.settings.grade=4;UI.applySettings();window.confirm=()=>true;
  return CHAPTER_ORDER.filter(id=>!only.length||only.includes(id)).flatMap(id=>(CHAPTERS[id].course||[]).flatMap(l=>[...l.pages.flatMap((g,i)=>g.t==='try'||g.t==='quiz'?[[id,l.id,i]]:[]),...(l.level?[[id,l.id,-1]]:[])]))},ONLY);
 if(!todo)todo=jobs;
 for(let j;j=todo.shift();){const r=await p.evaluate(async([id,lid,i,REP])=>{
   const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))),$=s=>[...document.querySelectorAll('#app '+s)].filter(x=>x.offsetHeight>0),res=[];let n=0;
   const see=k=>{n++;const e=document.documentElement,o=e.scrollHeight-innerHeight;if(o>1)res.push(k+' +'+o);if(e.scrollWidth>innerWidth)res.push(k+' large')};
   for(let r=0;r<(i<0?1:REP);r++){if(i<0)UI.go('placement',id,lid);else UI.go('courseLesson',id,lid,i);await wait();
    for(let s=0;s<12;s++){if(!$('.calcbtn').length&&!s&&i>=0&&CHAPTERS[id].course.find(l=>l.id===lid).pages[i].t==='try')break;const has=$('.calcbtn').length;if(has)see('avant'+s);
     const num=$('input.num').find(x=>!x.disabled),pad=$('.wpad button').find(x=>/^\d$/.test(x.textContent)),ch=$('.choice').filter(x=>!x.disabled&&!x.closest('.wpad'));
     if(num){num.value='1';const v=$('button').find(x=>x.textContent==='Valider');if(v)v.click()}else if(pad){for(let k=0;k<4;k++){const v=$('button').find(x=>x.textContent==='Valider');if(!v)break;if(!k)pad.click();v.click()}}else if(ch.length){ch[0].click();const v=$('button').find(x=>x.textContent==='Valider'&&!x.disabled);if(v)v.click()}else break;
     await wait();if(has)see('après'+s);const nx=$('button').find(x=>/^(Étape|Question) suivante$/.test(x.textContent));if(!nx)break;nx.click();await wait()}}
   return{n,res}},[...j,REP]);
  n+=r.n;if(r.res.length){ko[j.join(' ')]=[...new Set(r.res)].slice(0,4);if(OUT&&shot++<12)await p.screenshot({path:path.join(OUT,'calc-'+j.join('-')+'.png')})}}}));
console.log(`${W}×${H} : ${n} écrans avec calculatrice, ${Object.keys(ko).length} défaut(s)`,JSON.stringify(ko),errs.slice(0,5));await b.close();srv.close()})();
