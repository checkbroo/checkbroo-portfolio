import React,{useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {motion,MotionConfig,AnimatePresence,useScroll,useTransform,useSpring,useInView,useMotionValue} from 'framer-motion';
import './styles.css';
import ME from './about/me.jpg';
import {PROJECTS,PLACEHOLDERS,CATEGORIES} from './projects.js';
const tx=(v,l)=>v==null?'':typeof v==='string'?v:(v[l]||v.en||'');
const RATIO={youtube:'16/9',social:'4/5',branding:'4/3'};

const EASE=[.76,0,.24,1],OUT=[.16,1,.3,1];

const ART=[
()=><><defs><pattern id="h" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.5" fill="#0b0b0a"/></pattern></defs><rect width="400" height="500" fill="#ff4a1c"/><circle cx="190" cy="260" r="160" fill="url(#h)"/><circle cx="250" cy="200" r="98" fill="#ece8df"/><path d="M0 410Q200 300 400 430V500H0Z" fill="#0b0b0a"/><text x="24" y="470" fontFamily="DM Mono" fontSize="14" fill="#ece8df">ATLAS / 01</text></>,
()=><><rect width="400" height="500" fill="#0b0b0a"/><text x="-18" y="390" fontFamily="Syne" fontWeight="800" fontSize="440" letterSpacing="-24" fill="#ece8df">Ag</text><circle cx="312" cy="110" r="58" fill="#2d3cff"/><rect x="24" y="440" width="352" height="2" fill="#ff4a1c"/><text x="24" y="470" fontFamily="DM Mono" fontSize="13" fill="#ece8df">NOCTIS GROTESK 800</text></>,
()=><><defs><radialGradient id="g" cx=".32" cy=".3"><stop offset="0" stopColor="#fff"/><stop offset=".35" stopColor="#ff8a5c"/><stop offset="1" stopColor="#7a1d00"/></radialGradient></defs><rect width="400" height="500" fill="#ece8df"/><ellipse cx="200" cy="420" rx="130" ry="20" fill="#0b0b0a" opacity=".25"/><circle cx="200" cy="250" r="140" fill="url(#g)"/><ellipse cx="200" cy="250" rx="200" ry="46" fill="none" stroke="#0b0b0a" strokeWidth="3" transform="rotate(-18 200 250)"/><ellipse cx="200" cy="250" rx="200" ry="46" fill="none" stroke="#2d3cff" strokeWidth="1.5" transform="rotate(24 200 250)"/></>,
()=><><rect width="400" height="500" fill="#2d3cff"/>{[40,80,120,160,200,240].map(r=><circle key={r} cx="200" cy="250" r={r} fill="none" stroke="#ece8df" strokeWidth={r%80?1:2.5}/>)}<circle cx="318" cy="150" r="22" fill="#ff4a1c"/><text x="24" y="470" fontFamily="Instrument Serif" fontStyle="italic" fontSize="44" fill="#ece8df">orbit club</text></>,
()=><><rect width="400" height="500" fill="#ece8df"/>{[0,1,2,3,4,5,6].map(i=><rect key={i} x={24+i*52} y={30+i*10} width="34" height={380-i*34} fill="#0b0b0a"/>)}<text x="70" y="470" fontFamily="Instrument Serif" fontStyle="italic" fontSize="190" fill="#ff4a1c" style={{mixBlendMode:'multiply'}}>No.5</text></>,
()=><><rect width="400" height="500" fill="#0b0b0a"/>{Array.from({length:22},(_,i)=><path key={i} d={`M0 ${40+i*20}Q100 ${i%2?10+i*20:70+i*20} 200 ${40+i*20}T400 ${40+i*20}`} fill="none" stroke={i%7==0?'#ff4a1c':'#ece8df'} strokeWidth={i%7==0?2.5:1} opacity={i%7==0?1:.6}/>)}<rect x="130" y="150" width="150" height="150" fill="none" stroke="#ece8df" strokeWidth="2" transform="rotate(14 205 225)"/></>];
const Art=({k})=>{const A=ART[k];return <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><A/></svg>};

function Cursor(){const x=useMotionValue(-100),y=useMotionValue(-100);const sx=useSpring(x,{stiffness:520,damping:40,mass:.4}),sy=useSpring(y,{stiffness:520,damping:40,mass:.4});const [lab,setLab]=useState('');
useEffect(()=>{let last=null;const mv=e=>{x.set(e.clientX);y.set(e.clientY);const tg=e.target;if(tg===last)return;last=tg;const t=tg.closest&&tg.closest('[data-cursor]');setLab(t?t.dataset.cursor:'')};addEventListener('mousemove',mv,{passive:true});return()=>removeEventListener('mousemove',mv)},[]);
return <motion.div className={'cur'+(lab?' big':'')} style={{x:sx,y:sy}}><span>{lab}</span></motion.div>}

function Loader({done}){const [n,setN]=useState(0);
useEffect(()=>{let v=0;const t=setInterval(()=>{v=Math.min(100,v+Math.ceil(Math.random()*9));setN(v);if(v>=100){clearInterval(t);setTimeout(done,350)}},55);return()=>clearInterval(t)},[]);
return <motion.div className="loader" exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:1,ease:EASE}}><div className="ld-t">CHEKBROO ©26</div><div className="ld-n">{String(n).padStart(3,'0')}</div></motion.div>}

const Letters=({w,d,go})=>w.split('').map((c,i)=><span className="lw" key={i}><motion.span className="lt" initial={{y:'118%',rotate:9}} animate={go?{y:0,rotate:0}:{}} transition={{duration:1.2,delay:d+i*.08,ease:OUT}}>{c}</motion.span></span>);

function Twist({m}){return <div className={m?"tw tw-m":"tw"} aria-hidden="true"><div className="tw-in">{Array.from({length:15},(_,i)=><i key={i} style={{'--i':i}}/>)}</div></div>}
function Hero({go}){const s=S[React.useContext(L)];const {scrollY}=useScroll();const sh=innerWidth>=1100?40:0;const a=useTransform(scrollY,[0,700],[0,-sh]),b=useTransform(scrollY,[0,700],[0,sh]),o=useTransform(scrollY,[0,500],[1,0]);
return <section className="hero" id="top"><div className="tag">{s.tag}</div><Twist m/>
<motion.div className="ln" style={{x:a}}><Letters w="CHECK" d={.1} go={go}/></motion.div>
<motion.div className="ln r" style={{x:b}}><Twist/><Letters w="BROO" d={.4} go={go}/></motion.div>
<motion.div className="hero-b" style={{opacity:o}} initial={{opacity:0,y:30}} animate={go?{opacity:1,y:0}:{}} transition={{delay:1.3,duration:1,ease:OUT}}>
<p className="intro">{s.intro}</p>
<div className="hmeta">{s.m1}<br/>{s.m2}</div></motion.div></section>}

function Marq({t,dir,out}){const {scrollYProgress}=useScroll();const x=useTransform(scrollYProgress,[0,1],dir>0?['0%','-40%']:['-40%','0%']);
return <div className="mq"><motion.div style={{x}} className={out?'out':''}>{Array(5).fill(t).map((s,i)=><span key={i}>{s}<b>✦</b></span>)}</motion.div></div>}

const rgbOf=h=>{const n=parseInt(String(h).replace('#',''),16);return `${n>>16&255},${n>>8&255},${n&255}`};
const countDesigns=p=>(p.sections||[]).reduce((a,sc)=>a+sc.images.reduce((b,im)=>b+slidesOf(im).length,0),0);

function CountUp({to,plus}){const ref=useRef(null);const inV=useInView(ref,{once:true});const [v,setV]=useState(0);
useEffect(()=>{if(!inV)return;let r,t0=0;const tick=t=>{if(!t0)t0=t;const k=Math.min(1,(t-t0)/1600);setV(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)r=requestAnimationFrame(tick)};r=requestAnimationFrame(tick);return()=>cancelAnimationFrame(r)},[inV,to]);
return <span ref={ref}>{String(v).padStart(2,'0')}{plus?'+':''}</span>}

/* Selected Works card: brand-coloured tape + number, 3D tilt with glare, scroll float, vertical spine label, "designs" sticker and a spinning VIEW seal */
function Card({p,i,open}){const lang=React.useContext(L);const s=S[lang];const [bad,setBad]=useState(false);const ref=useRef(null);const inV=useInView(ref,{once:true,margin:'0px 0px -12% 0px'});const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
const real=!p.placeholder&&p.cover&&!bad;const y=useTransform(scrollYProgress,[0,1],real?['-3.5%','3.5%']:['-7%','7%']);const title=tx(p.title,lang);
const acc=p.accent||'#ff4a1c';const nd=countDesigns(p);
const fy=useTransform(scrollYProgress,[0,1],i%2?[34,-34]:[-26,26]);
const rx=useMotionValue(0),ry=useMotionValue(0);const sx=useSpring(rx,{stiffness:170,damping:15,mass:.5}),sy=useSpring(ry,{stiffness:170,damping:15,mass:.5});
const mv=e=>{if(e.pointerType!=='mouse'||!ref.current)return;const el=ref.current;el.__x=e.clientX;el.__y=e.clientY;if(el.__f)return;el.__f=requestAnimationFrame(()=>{el.__f=0;const r=el.getBoundingClientRect();const x=(el.__x-r.left)/r.width,yy=(el.__y-r.top)/r.height;ry.set((x-.5)*14);rx.set(-(yy-.5)*14);el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',yy*100+'%')})};
const lv=()=>{const el=ref.current;if(el&&el.__f){cancelAnimationFrame(el.__f);el.__f=0}rx.set(0);ry.set(0)};
return <article ref={ref} className={'card c'+(i%6)} style={{'--a':acc,'--ar':rgbOf(acc)}} data-cursor="" tabIndex={0} aria-label={title} onClick={()=>open(p)} onKeyDown={e=>{if(e.key==='Enter')open(p)}} onPointerMove={mv} onPointerLeave={lv}>
<motion.div className="tilt" style={{y:fy,rotateX:sx,rotateY:sy,transformPerspective:1100}}>
<i className="tape" aria-hidden="true"/>
<span className="spine" aria-hidden="true">{title} ✦ {p.year||'2026'} ✦ {tx(CATEGORIES[p.category],lang)}</span>
<motion.div className={'frame'+(p.placeholder?' ph':'')} style={{aspectRatio:p.ratio||RATIO[p.category]||'4/3',background:p.color||'#1a1a18'}} initial={{clipPath:'inset(100% 0 0 0)'}} animate={inV?{clipPath:'inset(0% 0 0 0)'}:{}} transition={{duration:1.3,ease:EASE}}>
<motion.div className={'art'+(real?' im':'')} style={{y}}>{real?<img src={p.cover} alt={title} style={{objectPosition:p.focus||"50% 50%"}} loading="lazy" decoding="async" onError={()=>setBad(true)}/>:<Art k={p.k??i%6}/>}</motion.div>
<i className="glare" aria-hidden="true"/>
{p.placeholder&&<span className="badge">{s.ph}</span>}</motion.div>
{nd>0&&<span className="chip">{String(nd).padStart(2,'0')} {s.stD}</span>}
<svg className="seal" viewBox="0 0 100 100" aria-hidden="true"><defs><path id={'sl'+i} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1 -74 0"/></defs><circle className="sd" cx="50" cy="50" r="49"/><g className="ring"><text><textPath href={'#sl'+i} textLength="228" lengthAdjust="spacing">{s.seal} ✦ {s.seal} ✦ </textPath></text></g><path className="arw" d="M39 61L61 39M43 39H61V57"/></svg>
<div className="meta"><span>{p.n}</span><h3>{title}</h3><em>{tx(CATEGORIES[p.category],lang)}</em></div>
</motion.div></article>}

/* the wall: dotted "paper" + a line that draws itself while you scroll past the works */
function Wall({list,open,empty}){const ref=useRef(null);const {scrollYProgress}=useScroll({target:ref,offset:['start 85%','end 55%']});
return <div className="wall" ref={ref}><svg className="squig" viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true"><motion.path d="M30 20C10 260 40 480 200 640S620 760 800 660 990 760 970 960 940 1300 780 1440 300 1500 120 1420" vectorEffect="non-scaling-stroke" style={{pathLength:scrollYProgress}}/></svg>
<div className="grid">{list.length?list.map((p,i)=><Card key={p.id} p={p} i={i} open={open}/>):<p className="empty">{empty}</p>}</div></div>}

function Word({w,p,r}){const o=useTransform(p,r,[.14,1]);return <motion.span style={{opacity:o}}>{w} </motion.span>}
function Statement({text,cls}){const ref=useRef(null);const {scrollYProgress}=useScroll({target:ref,offset:['start 85%','end 55%']});const ws=text.split(' ');
return <p ref={ref} className={'stm'+(cls?' '+cls:'')}>{ws.map((w,i)=>{const s=i/ws.length*.8;return <Word key={i} w={w} p={scrollYProgress} r={[s,s+.2]}/>})}</p>}

function Case({p,list,total,go,close}){const lang=React.useContext(L);const s=S[lang];const [bad,setBad]=useState(false);
useEffect(()=>{document.body.style.overflow='hidden';const k=e=>{if(e.key==='Escape')close()};addEventListener('keydown',k);return()=>{document.body.style.overflow='';removeEventListener('keydown',k)}},[]);
const real=!p.placeholder&&p.cover&&!bad;const title=tx(p.title,lang);const nx=list[(list.findIndex(x=>x.id===p.id)+1)%list.length];
return <motion.div className="case" initial={{clipPath:'inset(100% 0 0 0)'}} animate={{clipPath:'inset(0% 0 0 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:.9,ease:EASE}}>
<button className="x" data-cursor={s.cl} onClick={close}>{s.close}</button>
<motion.div className="case-art" initial={{scale:1.25}} animate={{scale:1}} transition={{duration:1.4,ease:OUT}} style={{overflow:'hidden',background:p.color||'#0b0b0a'}}>{real?<img className="cimg" src={p.cover} alt={title} onError={()=>setBad(true)}/>:<Art k={p.k??0}/>}</motion.div>
<div className="case-in"><motion.h2 initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.5,duration:.9,ease:OUT}}>{title}</motion.h2>
<dl><dt>{s.dl[0]}</dt><dd>{p.n} / {String(total).padStart(2,'0')}</dd><dt>{s.dl[1]}</dt><dd>{p.year||'—'}</dd><dt>{s.dl[2]}</dt><dd>{tx(CATEGORIES[p.category],lang)}</dd><dt>{s.dl[3]}</dt><dd>{tx(p.role,lang)||'—'}</dd>{(p.meta||[]).map((x,j)=><React.Fragment key={j}><dt>{tx(x.label,lang)}</dt><dd>{tx(x.value,lang)}</dd></React.Fragment>)}</dl>
<motion.p initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.7,duration:.9,ease:OUT}}>{tx(p.description,lang)}</motion.p>
{p.highlights&&<><h5 className="hh">{s.dd}</h5><ul className="hl">{p.highlights.map((h,j)=><li key={j}>{tx(h,lang)}</li>)}</ul></>}
{p.placeholder&&<p className="note">{s.phn}</p>}
{real&&p.images&&p.images.length>0&&<div className={'gal'+(p.layout==='grid'?' g2':'')}>{p.images.map((src,j)=><img className="gimg" key={src} src={src} alt={`${title} ${j+1}`} loading="lazy" decoding="async"/>)}</div>}
{list.length>1&&<button className="next" data-cursor={s.nxt} onClick={()=>go(nx)}>{s.nx} <em>{tx(nx.title,lang)}</em></button>}
</div></motion.div>}

const pad=n=>String(n).padStart(2,'0');
const slidesOf=im=>typeof im==='string'?[im]:im.slides;
function Lightbox({items,meta,i,go,close,s}){const mt=meta[i]||{n:1,si:0};
useEffect(()=>{const k=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[i]);
useEffect(()=>{[1,-1].forEach(d=>{const im=new Image();im.src=items[(i+d+items.length)%items.length]})},[i]);
const st=fn=>e=>{e.stopPropagation();fn()};
return <motion.div className="lb" role="dialog" aria-modal="true" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.35}} onClick={close}>
<div className="lb-top"><span>{pad(i+1)} / {pad(items.length)}{mt.n>1&&` · ${s.car} ${mt.si+1}/${mt.n}`}</span>{mt.n>1&&<div className="lb-dots" aria-hidden="true">{Array.from({length:mt.n},(_,k)=><i key={k} className={k===mt.si?'on':''}/>)}</div>}<button className="lb-x" data-cursor={s.cl} aria-label="Close" onClick={st(close)}>✕</button></div>
<AnimatePresence mode="wait" initial={false}><motion.img key={i} className="lb-img" src={items[i]} alt="" draggable={false} onClick={e=>e.stopPropagation()} onTap={()=>items.length>1?go(1):close()} data-cursor={items.length>1?s.nxt:s.cl} drag="x" dragConstraints={{left:0,right:0}} dragElastic={.35} onDragEnd={(e,n)=>{if(n.offset.x<-80)go(1);else if(n.offset.x>80)go(-1)}} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:.98}} transition={{duration:.3,ease:OUT}}/></AnimatePresence>
{items.length>1&&<><button className="lb-a l" aria-label="Previous" data-cursor="" onClick={st(()=>go(-1))}>←</button><button className="lb-a r" aria-label="Next" data-cursor="" onClick={st(()=>go(1))}>→</button></>}
</motion.div>}

function Sec({sc,i,setAct,refs,open}){const lang=React.useContext(L);const s=S[lang];const r=useRef(null);const inV=useInView(r,{margin:'-45% 0px -50% 0px'});
useEffect(()=>{if(inV)setAct(i)},[inV]);const label=tx(sc.label,lang);const start=k=>sc.images.slice(0,k).reduce((a,x)=>a+slidesOf(x).length,0);
return <section ref={el=>{r.current=el;refs.current[i]=el}} className="cs-sec" id={sc.id}>
<div className="cs-sh"><motion.h3 initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-10% 0px'}} transition={{duration:.9,ease:OUT}}><i>{pad(i+1)}</i>— {label}</motion.h3><p>{tx(sc.desc,lang)}</p></div>
{sc.images.length?<div className="cs-grid" data-n={sc.cols||Math.min(sc.images.length,3)}>{sc.images.map((im,k)=>{const sl=slidesOf(im),src=sl[0];return <motion.div key={src} initial={{opacity:0,y:60}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'0px 0px -8% 0px'}} transition={{duration:1,ease:OUT,delay:(k%3)*.08}}>
<button className={'shot'+(sl.length>1?' stack':'')} style={{aspectRatio:sc.ratio||'auto'}} data-cursor={s.view} aria-label={`${label} ${pad(k+1)}`} onClick={()=>open(start(k))}><img src={src} alt={`${label} ${pad(k+1)}`} loading="lazy" decoding="async"/><span className="shot-n">{pad(k+1)} ↗</span>{sl.length>1&&<span className="shot-c">{s.car} · {pad(sl.length)}</span>}</button></motion.div>})}</div>
:<div className="cs-empty"><span className="badge" style={{position:'static'}}>{s.ph}</span><p>{tx(sc.empty,lang)||s.soon}</p></div>}
</section>}

function useFit(ref,dep){useEffect(()=>{const el=ref.current;if(!el)return;const fit=()=>{const box=el.closest('.cs-intro')||document.documentElement;el.style.fontSize='100px';el.style.flexWrap='nowrap';const avail=box.clientWidth*.88;const full=100*avail/(el.scrollWidth||1);const ws=[...el.querySelectorAll('.wd')];const ww=Math.max(1,...ws.map(w=>w.offsetWidth));const cap=Math.min(innerWidth*.115,192);let fs;if(full>=34||ws.length<2){fs=Math.min(cap,full)}else{fs=Math.min(cap,100*avail/ww);el.style.flexWrap='wrap'}el.style.fontSize=Math.max(22,fs)+'px'};fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('resize',fit);return()=>removeEventListener('resize',fit)},[dep])}
function CaseStudy({p,list,go,close}){const lang=React.useContext(L);const s=S[lang];const title=tx(p.title,lang);const [lb,setLb]=useState(null);const lbRef=useRef(null);lbRef.current=lb;const [act,setAct]=useState(0);const refs=useRef([]);const tref=useRef(null);useFit(tref,title);
useEffect(()=>{document.body.style.overflow='hidden';const k=e=>{if(e.key==='Escape'&&!lbRef.current)close()};addEventListener('keydown',k);return()=>{document.body.style.overflow='';removeEventListener('keydown',k)}},[]);
const secs=p.sections||[];const nx=list[(list.findIndex(x=>x.id===p.id)+1)%list.length];
const info=[[s.dl[3],tx(p.role,lang)],...(p.meta||[]).map(x=>[tx(x.label,lang),tx(x.value,lang)])];
const items=lb?secs[lb.sec].images.flatMap(slidesOf):[];const meta=lb?secs[lb.sec].images.flatMap(im=>{const sl=slidesOf(im);return sl.map((_,si)=>({si,n:sl.length}))}):[];
return <motion.div className="cs" style={{'--g':p.accent||'#6fba63','--gr':p.accentRgb||'111,186,99','--gd':p.accentDark||'40,110,50'}} initial={{clipPath:'inset(100% 0 0 0)'}} animate={{clipPath:'inset(0% 0 0 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:.9,ease:EASE}}>
<button className="x" data-cursor={s.cl} onClick={close}>{s.close}</button>
<header className="cs-intro">
<div className="cs-glow" aria-hidden="true"><div className="cs-grid-bg"/><svg className="cs-wave" viewBox="0 0 1440 400" preserveAspectRatio="none"><defs><linearGradient id="wv" x1="0" x2="1"><stop offset="0" style={{stopColor:'var(--g)'}} stopOpacity="0"/><stop offset=".5" style={{stopColor:'var(--g)'}} stopOpacity=".7"/><stop offset="1" style={{stopColor:'var(--g)'}} stopOpacity="0"/></linearGradient></defs><motion.path d="M0 260C240 120 420 340 720 220S1200 90 1440 200" fill="none" stroke="url(#wv)" strokeWidth="2" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.6,delay:.8,ease:EASE}}/><motion.path d="M0 300C260 200 460 360 760 270S1200 160 1440 250" fill="none" stroke="url(#wv)" strokeWidth="1" opacity=".5" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:3,delay:1.1,ease:EASE}}/></svg><motion.i className="g1" animate={{x:[0,60,-30,0],y:[0,-40,30,0]}} transition={{duration:16,repeat:Infinity,ease:'easeInOut'}}/><motion.i className="g2" animate={{x:[0,-50,20,0],y:[0,30,-30,0]}} transition={{duration:19,repeat:Infinity,ease:'easeInOut'}}/></div>
{p.logo&&<div className="cs-logo"><motion.svg className="ring" viewBox="0 0 100 100" aria-hidden="true"><motion.circle cx="50" cy="50" r="49.2" fill="none" stroke="var(--g)" strokeWidth=".4" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.8,delay:.7,ease:EASE}}/></motion.svg>
<motion.b className="pulse" aria-hidden="true" initial={{opacity:0}} animate={{scale:[1,1.45],opacity:[.55,0]}} transition={{duration:3.2,repeat:Infinity,delay:2.4,ease:'easeOut'}}/>
<motion.img src={p.logo} alt={title+' logo'} initial={{opacity:0,scale:.55,filter:'blur(22px)'}} animate={{opacity:1,scale:1,filter:'blur(0px)'}} transition={{duration:1.5,delay:.5,ease:OUT}}/></div>}
<h2 className="cs-title" ref={tref} aria-label={title} style={{'--n':[...title].length}}>{(()=>{let k=0;return title.split(' ').map((w,wi)=><span className="wd" key={wi} aria-hidden="true">{[...w].map(c=>{const i=k++;return <span className="lw" key={i}><motion.span className="lt" initial={{y:'115%'}} animate={{y:0}} transition={{duration:1.1,delay:1.1+i*.06,ease:OUT}}>{c}</motion.span></span>})}</span>)})()}</h2>
<motion.p className="cs-sub" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:1.7,ease:OUT}}>{tx(p.subtitle,lang)}</motion.p>
<motion.p className="cs-int" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:1.9,ease:OUT}}>{tx(p.intro,lang)}</motion.p>
<motion.div className="cs-cue" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.4,duration:.8}}><motion.span animate={{y:[0,8,0]}} transition={{duration:2,repeat:Infinity,ease:'easeInOut'}}>{s.scr} ↓</motion.span></motion.div>
</header>
<div className="cs-info">{info.map(([a,b],i)=><div key={i}><span>{a}</span><b>{b}</b></div>)}</div>
<section className="cs-ov"><small>{s.ov}</small><div><p className="lead">{tx(p.description,lang)}</p>{p.highlights&&<><h5 className="hh">{s.dd}</h5><ul className="hl">{p.highlights.map((h,j)=><li key={j}>{tx(h,lang)}</li>)}</ul></>}</div></section>
<div className="cs-nav" role="navigation">{secs.map((sc,i)=><button key={sc.id} className={'pill'+(act===i?' on':'')} onClick={()=>refs.current[i]&&refs.current[i].scrollIntoView({behavior:'smooth',block:'start'})}>{pad(i+1)} — {tx(sc.label,lang)}<sup>{pad(sc.images.length)}</sup></button>)}</div>
{secs.map((sc,i)=><Sec key={sc.id} sc={sc} i={i} setAct={setAct} refs={refs} open={k=>setLb({sec:i,i:k})}/>)}
<footer className="cs-foot">{list.length>1?<button className="next" data-cursor={s.nxt} onClick={()=>go(nx)}>{s.nx} <em>{tx(nx.title,lang)}</em></button>:<button className="next" data-cursor={s.cl} onClick={close}>{s.back}</button>}</footer>
<AnimatePresence>{lb&&<Lightbox key="lb" items={items} meta={meta} i={lb.i} s={s} close={()=>setLb(null)} go={d=>setLb(v=>({...v,i:(v.i+d+items.length)%items.length}))}/>}</AnimatePresence>
</motion.div>}

const DIS=[['Branding','Building distinctive visual identities for brands.'],['Naming','Creating memorable names with meaning and character.'],['Social Media Design','Visual content that captures attention and builds brands.'],['YouTube Thumbnails','Turning first impressions into clicks.'],['Art Direction','Shaping creative ideas into cohesive visual concepts.'],['Motion Design','Bringing ideas to life through movement and animation.'],['Creative Concepts','Transforming bold ideas into striking visual experiences.'],['Instagram Profile Design','Creating visually appealing and cohesive Instagram profiles.'],['Typography','Creating visual impact through expressive typography.'],['Social Media Branding','Creating cohesive and professional Instagram identities through visual design.']];
const TG='https://t.me/checkbroo1',IG='https://instagram.com/khumoyunmirzzo';

const L=React.createContext('en');
const S={en:{tag:'Portfolio / Index 2026',intro:'Graphic & motion designer from Qo‘qon: loud ideas, quiet details.',m1:'Brand · Social · Motion · Thumbnails',m2:'Taking orders ↓',mq1:'Brand / Social / Reels / Thumbnails',mq2:'selected works 2024–2026',nav:['Work','Craft','Contact'],h1:'Selected',h2:'work',cnt:n=>`(${String(n).padStart(2,'0')}) Projects`,all:'All Projects',ph:'PLACEHOLDER',phn:'Placeholder slot — replace it with your real work in src/projects.js.',empty:'No projects in this category yet.',nx:'Next project →',nxt:'NEXT',car:'Carousel',dd:'Design direction',ov:'Overview',scr:'Scroll',soon:'Designs will be added here.',back:'← Back to works',craft:'(Craft)',st:'I build visual worlds where typography shouts, objects float and every pixel has been argued over. Part art director, part experimentalist, fully obsessed with detail.',dis:DIS,ct:['Taking','new'],ce:'orders.',foot:'Back to top ↑',dl:['Index','Year','Type','Role'],close:'Close ✕',view:'VIEW',cl:'CLOSE',wr:'WRITE',top:'TOP',stP:'projects',stD:'designs',stI:'ideas in progress',seal:'VIEW PROJECT'},
uz:{tag:'Portfolio / Indeks 2026',intro:'Qöqonlik grafik va motion dizayner: jarangdor ğoyalar, sokin tafsilotlar.',m1:'Brend · Ijtimoiy tarmoq · Motion · Thumbnail',m2:'Buyurtma qabul qilaman ↓',mq1:'Brend / Ijtimoiy tarmoq / Reels / Thumbnail',mq2:'tanlangan işlar 2024–2026',nav:['Işlar','Mahorat','Aloqa'],h1:'Tanlangan',h2:'işlar',cnt:n=>`(${String(n).padStart(2,'0')}) Loyihalar`,all:'Barça loyihalar',ph:'NAMUNA',phn:'Bu — namuna joy. Uni src/projects.js faylida haqiqiy işlaringiz bilan almaştiring.',empty:'Bu toifada hali loyiha yöq.',nx:'Keyingi loyiha →',nxt:'KEYIN',car:'Karusel',dd:'Dizayn yönalişi',ov:'Loyiha haqida',scr:'Pastga',soon:'Dizaynlar bu yerga qöşiladi.',back:'← Işlarga qaytiş',craft:'(Mahorat)',st:'Men tipografiya baqirib gapiradigan, buyumlar suzib yuradigan va har bir piksel ustida bahslaşilgan vizual dunyolar yarataman. Qisman art-direktor, qisman tajribaçi, tafsilotlarga töla berilganman.',dis:[['Brending','Brendlar uçun ajralib turadigan vizual kimlik yaratiş.'],['Nom yaratiş','Mazmunli va esda qoladigan nomlar yaratiş.'],['Ijtimoiy tarmoq dizayni','Diqqatni tortadigan va brendni östiradigan vizual kontent.'],['YouTube muqovalari','Birinçi taassurotni kliklarga aylantiriş.'],['Art-direksiya','Ijodiy ğoyalarni yaxlit vizual konsepsiyaga aylantiriş.'],['Motion dizayn','Ğoyalarni harakat va animatsiya orqali jonlantiriş.'],['Kreativ konsepsiyalar','Dadil ğoyalarni ta’sirçan vizual tajribaga aylantiriş.'],['Instagram profil dizayni','Jozibali va yaxlit Instagram profillarini yaratiş.'],['Tipografiya','Ifodali şriftlar orqali kuçli vizual ta’sir yaratiş.'],['Ijtimoiy tarmoq brendingi','Vizual dizayn orqali yaxlit va professional Instagram kimliklarini yaratiş.']],ct:['Buyurtma','qabul',''],ce:'qilaman.',foot:'Tepaga qaytiş ↑',dl:['Indeks','Yil','Tur','Rol'],close:'Yopiş ✕',view:'KÖRIŞ',cl:'YOPIŞ',wr:'YOZING',top:'TEPA',stP:'loyiha',stD:'dizayn',stI:'ğoyalar jarayonda',seal:'LOYIHANI OÇIŞ'}};
const AB={
en:{name:['XUMOYUN','MIRZO'],roles:['Graphic Designer','Motion Designer'],
 bio:'I’m 17 and I live in Qo‘qon, Fergana region. Since 2024 I’ve worked in graphic and motion design: brands, social media, Reels covers and YouTube thumbnails.',
 facts:[['Age','17'],['Based in','Qo‘qon, Fergana region'],['Experience','Since 2024 · 3 years'],['Projects','15+']],
 tools:'Tools',slogan:'I\u00a0DON’T DESIGN. I\u00a0DEFINE.',cta:'Taking orders ↗',ctaC:'TELEGRAM',seal:'TAKING ORDERS ✦ TAKING ORDERS ✦ TAKING ORDERS ✦ ',spec:'What I make',
 lead:'Tell me what you need. The message opens in my Telegram, ready to send.',
 svc:['Brand design','Social media','Reels covers','YouTube thumbnails'],nm:'Your name',msg:'What should I make? Idea, deadline…',send:'Send to Telegram ↗',
 hi:n=>`Hi! I’m ${n||'…'}.`,ord:'I’d like to order'},
uz:{name:['XUMOYUN','MIRZO'],roles:['Grafik dizayner','Motion dizayner'],
 bio:'Men 17 yoşdaman, Farğona viloyati Qöqon şahrida yaşayman. 2024-yildan beri grafik va motion dizayn sohasida işlayman: brendlar, ijtimoiy tarmoq dizayni, Reels muqovalari va YouTube thumbnaillar ustida.',
 facts:[['Yoş','17'],['Manzil','Qöqon, Farğona viloyati'],['Tajriba','2024-yildan · 3 yil'],['Loyihalar','15+']],
 tools:'Dasturlar',slogan:'I\u00a0DON’T DESIGN. I\u00a0DEFINE.',cta:'Buyurtma qabul qilaman ↗',ctaC:'TELEGRAM',seal:'BUYURTMA QABUL QILAMAN ✦ BUYURTMA QABUL QILAMAN ✦ ',spec:'Nima yasayman',
 lead:'Nima kerakligini yozing. Xabar tayyor holda mening Telegramimda oçiladi.',
 svc:['Brend dizayni','Ijtimoiy tarmoq','Reels muqovalari','YouTube muqovalari'],nm:'Ismingiz',msg:'Nima yasaş kerak? Ğoya, muddat…',send:'Telegramga yuboriş ↗',
 hi:n=>`Salom! Men ${n||'…'}.`,ord:'Buyurtma bermoqçiman'}};
const TOOLS=[['Ps','Photoshop'],['Ai','Illustrator'],['Ae','After Effects']];
function Seal({t}){return <svg className="ab-seal" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="99" fill="#ece8df"/><defs><path id="abc" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"/></defs><g className="ring"><text><textPath href="#abc" textLength="500" lengthAdjust="spacing">{t}</textPath></text></g><text className="mid" x="100" y="116" textAnchor="middle">✦</text></svg>}
function About(){const lang=React.useContext(L);const s=S[lang],ab=AB[lang];
return <section className="light" id="about"><div className="ab">
<small>{s.craft}</small>
<h2 className="ab-name" aria-label={ab.name.join('')}>{ab.name.map((w,i)=><span key={i}><motion.b initial={{y:'105%'}} whileInView={{y:0}} viewport={{once:true,margin:'-8%'}} transition={{duration:1.1,delay:i*.12,ease:OUT}}>{w}</motion.b></span>)}</h2>
<div className="ab-grid">
<motion.figure className="ab-ph" initial={{opacity:0,y:70,rotate:-5}} whileInView={{opacity:1,y:0,rotate:-1.5}} viewport={{once:true,margin:'-8%'}} transition={{duration:1.2,ease:OUT}}>
<i className="bk"/><div className="fr"><img src={ME} alt="Xumoyunmirzo" loading="lazy"/></div><i className="ab-tape"/>
<span className="ab-age"><b>17</b><em>{lang==='uz'?'yoş':'y/o'}</em></span><Seal t={ab.seal}/></motion.figure>
<div className="ab-info">
<div className="ab-roles"><span>{ab.roles[0]}</span><em>✦ {ab.roles[1]}</em></div>
<p className="ab-bio">{ab.bio}</p>
<dl className="ab-facts">{ab.facts.map(([k,v],i)=><div key={k}><dt>{k}</dt><dd>{i===3?<CountUp to={15} plus/>:v}</dd></div>)}</dl>
<div className="ab-tools"><small>{ab.tools}</small><div>{TOOLS.map(([a,b])=><span key={a}><i>{a}</i>{b}</span>)}</div></div>
<a className="ab-cta" href={TG} target="_blank" rel="noopener noreferrer" data-cursor={ab.ctaC}>{ab.cta}</a>
</div></div></div>
<div className="ab-sl"><Statement key={lang+'sl'} text={ab.slogan} cls="big"/></div>
<div className="dis"><small className="dis-h">{ab.spec}</small>{s.dis.map((d,i)=><div className="row" key={d[0]} data-cursor="◦"><span>{String(i+1).padStart(2,'0')}</span><h4>{d[0]}</h4><p>{d[1]}</p></div>)}</div></section>}
function Order(){const lang=React.useContext(L);const ab=AB[lang];const [n,setN]=useState('');const [m,setM]=useState('');const [pick,setPick]=useState([]);
const tog=i=>setPick(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i]);
const text=`${ab.hi(n.trim())} ${ab.ord}: ${pick.length?pick.map(i=>ab.svc[i]).join(', '):'—'}.${m.trim()?'\n'+m.trim():''}`;
return <div className="order"><p className="o-lead">{ab.lead}</p>
<div className="o-chips">{ab.svc.map((l,i)=><button type="button" key={i} className={pick.includes(i)?'on':''} aria-pressed={pick.includes(i)} onClick={()=>tog(i)}>{l}</button>)}</div>
<input className="o-in" value={n} onChange={e=>setN(e.target.value)} placeholder={ab.nm} aria-label={ab.nm} maxLength={60}/>
<textarea className="o-in" rows={3} value={m} onChange={e=>setM(e.target.value)} placeholder={ab.msg} aria-label={ab.msg} maxLength={500}/>
<a className="tg" href={`${TG}?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" data-cursor="TG">{ab.send}</a></div>}
function App(){const [ready,setReady]=useState(false);const [pr,setPr]=useState(null);const [lang,setLang]=useState('en');const s=S[lang];const [cat,setCat]=useState('all');const base=PROJECTS.length?PROJECTS:PLACEHOLDERS;const all=base.map((p,i)=>({...p,n:String(i+1).padStart(2,'0')}));const list=cat==='all'?all:all.filter(p=>p.category===cat);const cnt=k=>k==='all'?all.length:all.filter(p=>p.category===k).length;useEffect(()=>{document.documentElement.lang=lang==='uz'?'uz-Latn':'en'},[lang]);
return <L.Provider value={lang}>
<Cursor/>
<AnimatePresence>{!ready&&<Loader key="l" done={()=>setReady(true)}/>}</AnimatePresence>
<nav><a href="#top" data-cursor={s.top}>Chekbroo ©26</a><div><a href="#work">{s.nav[0]}</a><a href="#about">{s.nav[1]}</a><a href="#contact">{s.nav[2]}</a><span className="lang"><button className={lang==='en'?'on':''} aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button><span>/</span><button className={lang==='uz'?'on':''} aria-pressed={lang==='uz'} onClick={()=>setLang('uz')}>UZ</button></span></div></nav>
<Hero go={ready}/>
<Marq t={s.mq1} dir={1}/>
<Marq t={s.mq2} dir={-1} out/>
<section id="work"><div className="sh"><h2>{s.h1}<br/><em>{s.h2}</em><i className="spark" aria-hidden="true">✦</i></h2><span>{s.cnt(all.length)}</span></div>
<div className="wk-stats"><div><b><CountUp to={all.length}/></b><span>{s.stP}</span></div><div><b><CountUp to={all.reduce((a,p)=>a+countDesigns(p),0)} plus/></b><span>{s.stD}</span></div><div><b className="inf">∞</b><span>{s.stI}</span></div></div>
<div className="filters" role="tablist">{[['all',s.all],...Object.keys(CATEGORIES).map(k=>[k,tx(CATEGORIES[k],lang)])].map(([k,l])=><button key={k} role="tab" aria-selected={cat===k} className={'pill'+(cat===k?' on':'')} onClick={()=>setCat(k)}>{l}<sup>{String(cnt(k)).padStart(2,'0')}</sup></button>)}</div>
<Wall key={cat} list={list} open={setPr} empty={s.empty}/></section>
<About/>
<section className="contact" id="contact"><h2>{s.ct.map((l,i)=><React.Fragment key={i}>{i>0&&<br/>}{l}</React.Fragment>)} <em>{s.ce}</em></h2>
<Order/>
<div className="handles"><a href={TG} target="_blank" rel="noopener noreferrer" data-cursor="TG">Telegram <b>@checkbroo1</b> ↗</a><a href={IG} target="_blank" rel="noopener noreferrer" data-cursor="IG">Instagram <b>@khumoyunmirzzo</b> ↗</a></div>
<div className="foot"><span>© 2026 Chekbroo</span><span>{lang==='uz'?'Qöqon':'Qo‘qon'} · Uzbekistan</span><a href="#top">{s.foot}</a></div></section>
<AnimatePresence>{pr&&(pr.sections?<CaseStudy key={pr.id} p={pr} list={list} go={setPr} close={()=>setPr(null)}/>:<Case key={pr.id} p={pr} list={list} total={all.length} go={setPr} close={()=>setPr(null)}/>)}</AnimatePresence>
</L.Provider>}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>);
