const ADS=[
 {id:'aleads',title:'Side effects',client:'A-Leads',before:'the old computer and the laptop as ChatGPT generated them',
  say:'ChatGPT gave me two loose images: an old computer and a laptop with an empty screen. In the ad they had to read as the problem and the solution.',
  layers:[['1-base','ai','Two images, one scene','The old computer and the laptop were generated separately, then set side by side.'],
   ['2-error','d','Error text','Runs behind the old computer, so the problem comes out of the machine.'],
   ['3-cards','d','Contact cards','Product screens around the laptop.'],
   ['4-list','d','Problem against solution','Three lines on each side, in the same order.'],
   ['6-closing','d','Closing line',''],
   ['5-header','d','Header','Slanted block with the headline and logo.']]},
 {id:'realestate',title:'The go-to agent',client:'RealEstateContent.ai',link:'https://www.facebook.com/ads/library/?id=2325779217818342',plain:1,before:'the two characters as ChatGPT generated them',
  say:'One character in two moods, both made in ChatGPT. She carries the promise at the top and the problem inside the chart.',
  layers:[['1-listings','d','Property listings','Placed behind her to give depth.'],
   ['2-chart','d','Energy chart','Drawn for the ad.'],
   ['3-agent','ai','The agent','Cut out and faded into the white.'],
   ['4-stressed','ai','The tired version','Turned to grayscale and set on the falling line.'],
   ['5-headline','d','Headline and logo','']]},
 {id:'outrank',title:'Trade offer',client:'Outrank',before:'the character as ChatGPT generated it',
  say:'A known meme, rebuilt with a character made in ChatGPT and the client’s offer on two signs.',
  layers:[['0-bg','d','Background','Brand purple rising from the bottom.'],
   ['1-character','ai','The character','Cut out, with a soft shadow.'],
   ['2-cards','d','The two signs','Tilted on purpose, like the meme.'],
   ['3-headline','d','Headline',''],
   ['4-logo','d','Logo','']]}];
/* Shown only as its own page, never inside someone else's */
if(top!==self){document.documentElement.hidden=true;throw new Error('Framing is not allowed')}
const svg=(t,a)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const n in a)e.setAttribute(n,a[n]);return e};
const $=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n==='style'?e.style.cssText=v:n.startsWith('on')?e.addEventListener(n.slice(2),v):e.setAttribute(n,v);e.append(...k);return e};
document.getElementById('cells').replaceChildren(...Array.from({length:24},(_,i)=>svg('rect',{x:131+i%4*15.5,y:81+(i/4|0)*16.5,width:11.5,height:11.5,rx:1.5,fill:[2,9,19].includes(i)?'#DDE255':'none',stroke:'#1A1410','stroke-width':.8})));
const src=(a,l)=>`img/${a.id}-${l}.webp`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* The comparison bar moves on its own, only while it is on screen, until someone touches it */
const autoBar=(el,set)=>{if(still){set(50);el.classList.remove('auto');return()=>{}}
  let on=true,raf=0,t=0,last=0;const ease=p=>p*p*(3-2*p);el.classList.add('auto');set(94);
  const f=n=>{t+=Math.min(50,n-last);last=n;const c=t%6600;
    set(c<900?94:c<2900?94-88*ease((c-900)/2000):c<4600?6:6+88*ease((c-4600)/2000));raf=requestAnimationFrame(f)};
  const io=new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(on&&e.isIntersecting){last=performance.now();raf=requestAnimationFrame(f)}},{threshold:.35});io.observe(el);
  return()=>{if(!on)return;on=false;cancelAnimationFrame(raf);io.disconnect();el.classList.remove('auto')}};
{const p=document.getElementById('peek');autoBar(p,v=>p.style.setProperty('--x',v+'%'))}
ADS.forEach((a,ai)=>{
  const lazy=ai?'lazy':'eager';
  const cmp=$('div',{class:'cmp'},$('img',{src:src(a,'before'),alt:`Before: ${a.before}`,loading:lazy,draggable:'false'}),$('img',{class:'after',src:src(a,'final'),alt:`Finished ${a.client} ad`,loading:lazy,draggable:'false'}),$('div',{class:'bar'}));
  const range=$('input',{type:'range',min:0,max:100,step:1,'aria-label':'Compare the AI image with the finished ad'});
  const x=v=>{range.value=v;cmp.style.setProperty('--x',v+'%')};
  const stop=autoBar(cmp,x);
  const drag=e=>{const r=cmp.getBoundingClientRect();x(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)))};
  range.addEventListener('pointerdown',stop);range.addEventListener('keydown',stop);range.addEventListener('input',()=>{stop();x(range.value)});
  cmp.addEventListener('pointerdown',e=>{stop();cmp.setPointerCapture(e.pointerId);drag(e)});
  cmp.addEventListener('pointermove',e=>{if(cmp.hasPointerCapture(e.pointerId))drag(e)});

  /* Layers, always together: they arrive one by one until the ad is complete */
  const stack=$('div',{class:'stack',role:'img','aria-label':`${a.client} ad, built layer by layer`}),list=$('ol',{class:'layers'}),L=[];
  let timer=0,busy=false;
  const put=(i,on)=>{L[i].im.classList.toggle('off',!on);L[i].b.setAttribute('aria-pressed',on)};
  const now=i=>L.forEach((l,n)=>l.b.classList.toggle('now',n===i));
  const end=()=>{clearTimeout(timer);busy=false;now(-1);again.disabled=false};
  const step=i=>{if(i===L.length)return end();put(i,true);now(i);timer=setTimeout(step,1150,i+1)};
  const play=wait=>{clearTimeout(timer);busy=true;again.disabled=true;stack.classList.remove('pick');L.forEach((_,i)=>put(i,i===0));now(0);timer=setTimeout(step,wait,1)};
  const again=$('button',{type:'button',class:'again',onclick:()=>play(900)},'Play again');
  a.layers.forEach(([f,k,t,d],i)=>{
    const im=$('img',{src:src(a,f),alt:'',loading:lazy,draggable:'false'});stack.append(im);
    const b=$('button',{type:'button','aria-pressed':'true'},$('span',{},$('b',{},t),...(d?[$('small',{},d)]:[])),$('span',{class:'tag'+(k==='ai'?' ai':'')},k==='ai'?'AI image':'Design'));
    const hot=on=>{stack.classList.toggle('pick',on);im.classList.toggle('on',on)};
    b.addEventListener('click',()=>{const was=busy;if(was){end();L.forEach((_,n)=>put(n,true))}put(i,was?false:b.getAttribute('aria-pressed')!=='true');hot(false)});
    b.addEventListener('pointerenter',e=>{if(!busy&&e.pointerType==='mouse'&&b.getAttribute('aria-pressed')==='true')hot(true)});
    b.addEventListener('pointerleave',()=>hot(false));
    L.push({im,b});list.append($('li',{},b))});
  if(!still){L.forEach((_,i)=>put(i,i===0));
    const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();play(innerWidth>1000?2900:700)}},{threshold:.35});io.observe(stack)}
  const about=$('p',{class:'client'},a.title);
  if(a.link)about.append(' ',$('a',{href:a.link,target:'_blank',rel:'noopener noreferrer'},'See it in the Ad Library'));
  document.getElementById('ads').append($('section',{class:'ad',id:a.id},
    $('h2',{},$('span',{},`Customer ${ai+1}:`),' '+a.client),
    $('div',{class:'top'},about,$('p',{class:'say'},a.say)),
    $('div',{class:'view'},$('h3',{},'Before and after'),$('div',{class:'stage'},cmp),$('div',{},range,$('div',{class:'ends'},$('span',{},'AI image'),$('span',{},'Finished ad')))),
    $('div',{class:'view'},$('h3',{},'Layer by layer'),$('div',{class:'stage'},stack)),
    $('div',{class:'info'},$('div',{class:'bar-top'},$('h3',{},'What’s in it'),again),list)))});


/* AI image against the retouch, with close-ups */
{const sec=document.getElementById('retouch'),cmp=sec.querySelector('.cmp'),range=sec.querySelector('input'),fx=[...sec.querySelectorAll('.fixes button')];
 const x=v=>{range.value=v;cmp.style.setProperty('--x',v+'%')};
 const drag=e=>{const r=cmp.getBoundingClientRect();x(Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)))};
 let run=0;
 const sweep=()=>{const id=++run;if(still)return x(50);let t0;x(94);const f=t=>{if(id!==run)return;t0??=t;const p=Math.max(0,Math.min(1,(t-t0-900)/1500));x(94-88*(p*p*(3-2*p)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 const look=b=>{const[k,cx,cy]=b.dataset.v.split(',').map(Number),at=c=>Math.max((1-k)*100,Math.min(0,50-c*k*100));
  cmp.style.setProperty('--t',`translate(${at(cx)}%,${at(cy)}%) scale(${k})`);fx.forEach(o=>o.setAttribute('aria-pressed',o===b))};
 range.addEventListener('input',()=>{run++;x(range.value)});fx.forEach(b=>b.addEventListener('click',()=>{look(b);sweep()}));
 cmp.addEventListener('pointerdown',e=>{run++;cmp.setPointerCapture(e.pointerId);drag(e)});
 cmp.addEventListener('pointermove',e=>{if(cmp.hasPointerCapture(e.pointerId))drag(e)});x(50);look(fx[0]);
 /* the board also moves by dragging, so the slider keeps its own gestures */
 for(const el of[cmp,range])for(const ev of['pointerdown','keydown'])el.addEventListener(ev,e=>e.stopPropagation())}

/* Node board: same nodes and settings as the Magnific Space. Fixed size, never reflowed, only panned and zoomed */
const S=window.SYSTEM,W=4810,H=2080,LANE=660,world=document.getElementById('world'),vp=document.getElementById('viewport'),wires=world.querySelector('svg');
const st={s:0,m:6},N={},LINKS=[];
const node=(id,x,y,w,title,...kids)=>{const n=$('div',{class:'node',style:`left:${x}px;top:${y}px;width:${w}px`},$('h3',{},title),...kids);world.append(n);return N[id]=n};
const text=t=>$('p',{},t),me=t=>$('div',{class:'me'},$('img',{src:'brand/favicon-192.png',alt:'Constanza',draggable:'false'}),$('p',{},t)),chips=(...a)=>$('div',{class:'chips'},...a.map(t=>$('span',{},t)));
const opts=(names,label,pick)=>$('div',{class:'opts',role:'group','aria-label':label},...names.map((t,i)=>$('button',{type:'button',onclick:()=>{pick(i);render()}},t)));
const go=(s,m)=>{st.s=s;st.m=m;render()};
node('shots',60,420,430,'4 ad ideas',text('Each one shows what the product is good for.'),opts(S.shots.map(x=>x.name),'Idea',v=>st.s=v),$('p',{class:'about'}));
node('moments',60,850,430,'9 occasions',text('One for each seasonal workbook in the store. It changes the scene, the colors and the headline.'),opts(S.moments,'Occasion',v=>st.m=v));
node('look',60,1230,430,'Look',text('Warm and slightly muted color. Real paper, wood and fabric. No faces and no added text. Plain backgrounds when a piece has to be cut out.'));
S.products.forEach((p,i)=>{const y=170+i*LANE,k=n=>n+i;
  node(k('photo'),590,y,300,p.name,$('img',{class:'ref',src:`img/tobio/${p.ref}.webp`,alt:`Product photo of the ${p.name}`,draggable:'false'}),text('Your photo, as reference.'));
  node(k('what'),590,y+370,300,'Product',text(p.what));
  node(k('ask'),970,y+215,270,'Assistant',text('Crosses every idea with every occasion and returns a list of prompts.'),chips('GPT-5.6 Terra','List'));
  const cells=$('div',{class:'cells','aria-hidden':'true'});
  S.shots.forEach((_,s)=>S.moments.forEach((_,m)=>cells.append($('i',{onclick:()=>go(s,m)}))));
  node(k('list'),1320,y+115,450,'List of 36 prompts',cells,$('p',{class:'prompt'}),$('button',{type:'button',class:'more',onclick:()=>talk.showModal()},'See more'));
  node(k('gen'),1850,y+190,270,'Image generator',text('One image for each prompt.'),chips('GPT 2.5','Sunburst','4:5','1K','High'));
  node(k('res'),2200,y+(p.ai.length>3?20:90),400,'AI images',me('I choose. If the product or the light looks wrong, the image is out.'),$('div',{class:'shots3 ai'},...p.ai.map(([f,t,s,m])=>$('button',{type:'button','aria-label':`AI image: ${t}`,onclick:()=>go(s??st.s,m??st.m)},$('img',{src:`img/tobio/${f}.webp`,alt:'',draggable:'false'}),$('span',{},t)))));
  node(k('lay'),2720,y+225,280,'Layout',me('I design it, and check the contents and the offer against your store.'),text('Cut-out pieces, headline, labels, color and offer.'));
  node(k('ads'),3080,y+15,700,'Ad mockups',text('Design mockups to show each idea. Not finished ads.'),$('div',{class:'shots3'},...p.ads.map(([f,s,t])=>$('button',{type:'button','aria-label':`See the mockup large: ${t}`,onclick:()=>{big.querySelector('img').src=`img/tobio/ads/${f}.webp`;big.querySelector('img').alt=`Design mockup for the ${p.name}: ${t}`;big.showModal()}},$('img',{src:`img/tobio/ads/${f}.webp`,alt:'',draggable:'false'}),$('span',{},S.shots[s].name)))));
  LINKS.push([k('photo'),k('gen'),1],[k('what'),k('ask')],['shots',k('ask')],['moments',k('ask')],['look',k('ask')],[k('ask'),k('list')],[k('list'),k('gen')],[k('gen'),k('res')],[k('res'),k('lay')],['brand',k('lay'),2],[k('lay'),k('ads')],[k('ads'),'ps'])});
node('brand',2720,40,280,'Tobio’s brand',$('img',{class:'logo',src:'img/tobio/logo.webp',alt:'Tobio’s',draggable:'false'}),$('div',{class:'sw','aria-hidden':'true'},...['#003c36','#00a495','#fc8a84','#ee9154','#fff7ea'].map(c=>$('i',{style:'background:'+c}))),text('Soft serif headlines, hand-drawn arrows, flat blocks of color.'));
node('ps',3900,740,850,'Photoshop',me('I compare it with the real product and correct by hand whatever doesn’t match.'),document.getElementById('retouch'));
function render(){const press=(box,v)=>[...box.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===v)),sh=S.shots[st.s];
  press(N.shots.querySelector('.opts'),st.s);press(N.moments.querySelector('.opts'),st.m);
  N.shots.querySelector('.about').textContent=sh.about;
  S.products.forEach((p,i)=>{const l=N['list'+i];
    [...l.querySelectorAll('.cells i')].forEach((c,n)=>c.classList.toggle('on',n===st.s*S.moments.length+st.m));
    [...N['res'+i].querySelectorAll('button')].forEach((b,n)=>b.setAttribute('aria-pressed',p.ai[n][2]===null?p.ai[n][3]===st.m:p.ai[n][2]===st.s));[...N['ads'+i].querySelectorAll('button')].forEach((b,n)=>b.setAttribute('aria-pressed',p.ads[n][1]===st.s));
    l.querySelector('.prompt').textContent=p.starts[st.s][st.m]});wire()}
function wire(){const box=n=>({l:n.offsetLeft,r:n.offsetLeft+n.offsetWidth,t:n.offsetTop,b:n.offsetTop+n.offsetHeight,cx:n.offsetLeft+n.offsetWidth/2,cy:n.offsetTop+n.offsetHeight/2});
  let d='';const dots=[],dot=(cx,cy)=>dots.push(svg('circle',{cx,cy,r:8}));LINKS.forEach(([f,t,over])=>{const A=box(N[f]),B=box(N[t]),x=B.cx,h=Math.max(60,(B.l-A.r)/2),y=A.t+50;
    d+=over===2?`M${A.l} ${A.t+60}H${A.l-26}Q${A.l-46} ${A.t+60} ${A.l-46} ${A.t+80}V${B.t+12}Q${A.l-46} ${B.t+32} ${A.l-26} ${B.t+32}H${B.l}`:over?`M${A.r} ${y}H${x-60}Q${x} ${y} ${x} ${y+60}V${B.t}`:`M${A.r} ${A.cy}C${A.r+h} ${A.cy} ${B.l-h} ${B.cy} ${B.l} ${B.cy}`;
    if(over===2){dot(A.l,A.t+60);dot(B.l,B.t+32)}else{dot(A.r,over?y:A.cy);dot(over?x:B.l,over?B.t:B.cy)}});
  wires.replaceChildren(svg('path',{d}),...dots)}
const talk=document.getElementById('talk'),big=document.getElementById('big');
for(const d of[talk,big])d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.shut'))d.close()});
document.getElementById('copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('constanzamasi02@gmail.com');b.textContent='Copied'}catch{b.textContent='Select it above to copy'}setTimeout(()=>b.textContent='Copy my email',2200)});
let z=1;
const board=vp.parentElement,fits=()=>Math.min(vp.clientWidth/W,(vp.clientHeight-(board.classList.contains('idle')?150:0))/H)*.97;
const size=to=>{z=to;world.style.transform=`scale(${z})`;const sz=world.parentElement.style;sz.width=W*z+'px';sz.height=H*z+'px'};
function zoom(to){const fit=fits(),mid=(s,c,all)=>all*z<=c?all/2:(s+c/2)/z,cx=mid(vp.scrollLeft,vp.clientWidth,W),cy=mid(vp.scrollTop,vp.clientHeight,H);
  size(Math.max(fit,Math.min(1.4,to)));board.classList.toggle('whole',z<=fit*1.001);
  vp.scrollLeft=cx*z-vp.clientWidth/2;vp.scrollTop=cy*z-vp.clientHeight/2}
document.querySelector('.zoom').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.z;if(k==='ps'||k==='ads'){seen();const a=k==='ps'?N.ps:N.ads0,up=k==='ps'?44:0,h=a.offsetHeight+up,room=vp.clientHeight-86;zoom(Math.min(1,(vp.clientWidth-32)/a.offsetWidth,(room-16)/h));vp.scrollTo((a.offsetLeft+a.offsetWidth/2)*z-vp.clientWidth/2,(a.offsetTop-up+h/2)*z-room/2-8)}else if(k){seen();zoom(k==='all'?0:k==='in'?z*1.3:z/1.3)}});
/* The board starts complete. Taking it brings that point closer, and the same gesture keeps dragging */
const seen=()=>board.classList.remove('idle');
let grab=null,moved=false,diving=false;const at={x:0,y:0};
const anchor=()=>{grab={x:at.x,y:at.y,l:vp.scrollLeft,t:vp.scrollTop}};
const dive=(x,y)=>{if(diving)return;let b=world.getBoundingClientRect();const wx=Math.max(0,Math.min(W,(x-b.left)/z)),wy=Math.max(0,Math.min(H,(y-b.top)/z)),from=z,to=vp.clientWidth<900?.62:.72;
  at.x=x;at.y=y;seen();board.classList.remove('whole');moved=diving=true;let t0;
  const f=t=>{t0??=t;const p=still?1:Math.min(1,(t-t0)/480);b=vp.getBoundingClientRect();size(from+(to-from)*p*p*(3-2*p));vp.scrollLeft=wx*z-(at.x-b.left);vp.scrollTop=wy*z-(at.y-b.top);
    if(p<1)return requestAnimationFrame(f);diving=false;if(grab)anchor()};requestAnimationFrame(f)};
vp.addEventListener('pointerdown',e=>{moved=false;const mouse=e.pointerType==='mouse';at.x=e.clientX;at.y=e.clientY;
  if(mouse?e.button===0:board.classList.contains('whole'))anchor();if(mouse&&e.button===0&&board.classList.contains('idle'))dive(e.clientX,e.clientY)});
addEventListener('pointermove',e=>{if(!grab)return;at.x=e.clientX;at.y=e.clientY;const dx=at.x-grab.x,dy=at.y-grab.y;if(diving||!moved&&Math.hypot(dx,dy)<6)return;
  vp.classList.add('grabbing');if(board.classList.contains('whole'))return dive(at.x,at.y);moved=true;vp.scrollLeft=grab.l-dx;vp.scrollTop=grab.t-dy});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{grab=null;vp.classList.remove('grabbing');setTimeout(()=>moved=false)});
vp.addEventListener('click',e=>{const idle=board.classList.contains('idle');if(idle)dive(e.clientX,e.clientY);if(moved||idle){e.preventDefault();e.stopPropagation();moved=false}},true);
vp.addEventListener('keydown',e=>{const m={ArrowLeft:[-90,0],ArrowRight:[90,0],ArrowUp:[0,-90],ArrowDown:[0,90]}[e.key];if(!m)return;e.preventDefault();
  if(board.classList.contains('whole')){const b=vp.getBoundingClientRect();dive(b.left+b.width/2,b.top+b.height/2);moved=false}else vp.scrollBy(...m)});
render();document.fonts&&document.fonts.ready.then(()=>{wire();/* the fallback title font is taller */
  document.documentElement.classList.toggle('tall',![...document.fonts].some(f=>f.family.includes('astronef')&&f.status==='loaded'))});
zoom(0);new ResizeObserver(()=>{if(board.classList.contains('whole'))zoom(0)}).observe(vp);
/* Depth on the cover: number, piece and text move at different speeds */
if(!still&&matchMedia('(hover:hover)').matches)for(const h of document.querySelectorAll('.half'))h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();h.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));h.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
