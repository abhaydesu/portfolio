// The way home on the About page: a pole reaching in from the left of the
// window with a diamond road sign on the end of it, a turn arrow. Made the way
// the home page's pole and signs are (street.js, sign.js): a white rim round a
// flat highway-green panel (distinct from Work's yellow), a dark side, thick
// ink, white collar. The pole stays put, and the panel is plain at rest like
// theirs; on hover the sign lifts and leans, diagonal stripes come up and roll
// across its face while the arrow surges in sync (coasting cleanly to rest on
// leave), and the car's reversing lamps light.
//
// 0,0 is the middle of the sign, and --k is how many pixels one unit is.

const INK = "#100c20";
const SIDE = "#66579f";
const GREEN = "#0fa459";
const GREEN_LIT = "#14b564";
const STRIPE = "#063b1f";
const PITCH = 30;

// a diamond with its corners rounded off; r is from the middle to where they'd be
const diamond = (r: number, soft: number) => {
  const a = r - soft;
  return `M${-soft} ${-a}Q0 ${-r} ${soft} ${-a}L${a} ${-soft}Q${r} 0 ${a} ${soft}L${soft} ${a}Q0 ${r} ${-soft} ${a}L${-a} ${soft}Q${-r} 0 ${-a} ${-soft}Z`;
};
const RIM = diamond(78, 11);
const PANEL = diamond(65, 10);
const STRIPE_MASK = diamond(60.5, 9.5);

// diagonal bars parallel to the diamond's edges (+45deg), spaced by PITCH so translating by -PITCH wraps seamlessly
const BARS = Array.from({ length: 11 }, (_, i) => {
  const x = -120 + i * PITCH;
  return `<rect x="${x - 5}" y="-120" width="10" height="240" transform="rotate(45 ${x} 0)"/>`;
}).join("");

// its thickness, seen from a little below
const DEPTH = [1, 0.8, 0.6, 0.4, 0.2, 0];
const side = (paint: string) =>
  DEPTH.map(
    (k) => `<path d="${RIM}" transform="translate(${k * 1.6} ${k * 6})" ${paint}/>`,
  ).join("");

// light lies along the top of a pole and it turns away into the dark underneath
const bands = (id: string, [base, lit, dark]: string[]) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${(
    [
      [0, base],
      [0.13, base],
      [0.14, lit],
      [0.3, lit],
      [0.31, base],
      [0.35, base],
      [0.36, lit],
      [0.41, lit],
      [0.42, base],
      [0.62, base],
      [0.74, dark],
      [1, dark],
    ] as [number, string][]
  )
    .map(([at, c]) => `<stop offset="${at}" stop-color="${c}"/>`)
    .join("")}</linearGradient>`;

const tube = (x: number, w: number, r: number, fill: string, round = 0) =>
  `<rect x="${x}" y="${-r}" width="${w}" height="${r * 2}" rx="${round}" fill="url(#${fill})" stroke="${INK}" stroke-width="3.4"/>`;

const ART = `<svg viewBox="-78 -78 156 156" aria-hidden="true"><defs>${bands("arm", ["#a398cf", "#d5cff0", "#6f60a5"])}${bands("cuff", ["#e6e1f8", "#ffffff", "#a092d2"])}<clipPath id="in-panel"><path d="${PANEL}"/></clipPath><clipPath id="in-stripes"><path d="${STRIPE_MASK}"/></clipPath></defs>
<g id="pole">${tube(-700, 700, 15, "arm")}${tube(-91, 18, 18, "cuff", 2)}
<g id="plate">${side(`fill="${INK}" stroke="${INK}" stroke-width="7.5" stroke-linejoin="round"`)}${side(`fill="${SIDE}"`)}
<path d="${RIM}" fill="#f3f0ff" stroke="${INK}" stroke-width="1.6"/><path id="panel-fill" d="${PANEL}" fill="${GREEN}"/>
<g clip-path="url(#in-stripes)"><g id="stripes" fill="${STRIPE}" opacity="0">${BARS}</g></g>
<g clip-path="url(#in-panel)"><g transform="scale(1.27)"><g id="turn" class="turn" fill="#ffffff" stroke="#ffffff"><path d="M15 23V-1Q15 -8 8 -8H-9" fill="none" stroke-width="11"/><path d="M-28 -8L-10 -20.5V4.5Z" stroke-width="3" stroke-linejoin="round"/></g></g></g></g></g></svg>`;

const LINK = `<a id="way-home" href="/v2" data-home data-tag="Back to home" aria-label="Back to the home page">${ART}</a>`;

const ARROW = `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M17 10H3.5M9 4.5L3.5 10L9 15.5"/></svg>`;

const GLOW = `<div id="reverse" aria-hidden="true"><i></i><i></i></div>`;

const STYLE = `<style>
:root{--k:clamp(.7px,.108svh,1.18px);--mid:calc(94*var(--k))}
#way-home{position:absolute;z-index:7;left:clamp(32px,5.3vw,104px);top:calc(var(--mid) - 78*var(--k));width:calc(156*var(--k));height:calc(156*var(--k));pointer-events:none;-webkit-tap-highlight-color:transparent}
#way-home::after{content:"";position:absolute;inset:-6px;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%);pointer-events:auto}
#way-home:focus-visible{outline:2px solid #fff;outline-offset:6px;border-radius:8px}[data-moving] #way-home::after,[data-open] #way-home::after{pointer-events:none}
#way-home svg{display:block;width:100%;height:100%;overflow:visible}
#pole{transform:translateX(-400px)}
#panel-fill{transition:fill .18s ease-out}[data-homeward] #panel-fill{fill:${GREEN_LIT}}
#say{padding-top:calc(var(--mid) + 104*var(--k))}
/* the car's reversing lamps */
#reverse{position:fixed;inset:0;z-index:6;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .22s}[data-homeward=lit] #reverse{opacity:1;transition-duration:.12s}
#reverse i{position:absolute;left:0;top:0;width:calc(.62*var(--s));height:calc(.46*var(--s));margin:calc(-.23*var(--s)) 0 0 calc(-.31*var(--s));background:radial-gradient(closest-side,#fff 0 9%,#fffbe8d9 20%,#fff3c470 42%,#fff0b826 68%,#fff0b800)}
/* the old button is only the way back out of the reading list now */
html:not([data-open]) #leave{display:none}
#leave{display:flex;align-items:center;gap:9px;width:auto;padding:0;font-size:17px}#leave svg{position:static;width:20px;height:20px}#leave path,#leave:hover path{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#leave:hover span{color:#fff;transform:none}
@media (max-width:899px),(max-aspect-ratio:999/1000){
 :root{--k:.62px;--mid:58px}#way-home{left:32px}#reverse{display:none}
}
@media (prefers-reduced-motion:reduce){#reverse{transition:none!important}#panel-fill{transition:none!important}}
</style>`;

const SCRIPT = `<script>(()=>{
const html=document.documentElement,data=html.dataset,$=id=>document.getElementById(id),link=$('way-home'),pole=$('pole'),plate=$('plate'),stripes=$('stripes'),turn=$('turn'),sheet=$('about');
const wide=matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)'),calm=matchMedia('(prefers-reduced-motion: reduce)');
// out: pole slide offset. lean: knock angle. lift/press: hover lift & click depress.
// phase/vel/coast: continuous treadmill cycle for diagonal stripes + in-sync arrow surge, coasting to rest on integer phase.
const OUT=-400,REST=-4,PITCH=${PITCH},CRUISE=1.35;
const s={out:OUT,vo:0,lean:0,vl:0,lift:0,vlift:0,press:0,phase:0,vel:0};
let raf=0,last=0,down=false,hovered=false,pressed=false,coast=null;
const here=()=>data.view==='about'&&data.open===undefined&&(data.moving===undefined||parseFloat(sheet.style.getPropertyValue('--in')||sheet.style.opacity)>.3);
const draw=()=>{
  pole.style.transform='translateX('+s.out.toFixed(2)+'px)';
  const deg=REST+s.lean-2.2*s.lift,sc=1+.045*s.lift-.055*s.press;
  plate.style.transform='rotate('+deg.toFixed(3)+'deg) scale('+sc.toFixed(4)+')';
  const frac=s.phase-Math.floor(s.phase),rad=frac*Math.PI*2;
  const pulse=.5-.5*Math.cos(rad),wave=Math.sin(rad);
  stripes.style.transform=frac?'translateX('+(-frac*PITCH).toFixed(2)+'px)':'';
  stripes.style.opacity=(.22*Math.max(0,s.lift,Math.min(1,s.vel/CRUISE))).toFixed(3);
  turn.style.transform=frac?'translate('+(-5.2*pulse).toFixed(2)+'px,'+(-1.3*wave).toFixed(2)+'px) rotate('+(-2.4*pulse).toFixed(2)+'deg)':'';
};
const startCoast=(p,v)=>{
  const lo=Math.floor(p+.001),hi=Math.ceil(p-.001);
  if(hi-p<.001)return{from:p,to:hi,dur:.001,t:0};
  if(p-lo<.3&&v<.6*CRUISE)return{from:p,to:lo,dur:.28,t:0};
  return{from:p,to:hi,dur:Math.min(.65,2*(hi-p)/Math.max(v,.6*CRUISE)),t:0};
};
const tick=t=>{
  raf=0;const dt=last?Math.min(.05,(t-last)/1000):1/60;last=t;
  const now=here();if(now!==down){down=now;if(!down)off();}
  const to=down?0:OUT;
  if(calm.matches){s.out=to;s.vo=s.lean=s.vl=s.lift=s.vlift=s.press=s.phase=s.vel=0;coast=null}
  else{
    for(let i=0,n=Math.ceil(dt/.008),h=dt/n;i<n;i++){
      const w=down?7.5:14,was=s.vo;s.vo+=((to-s.out)*w*w-2*w*s.vo)*h;s.out+=s.vo*h;
      s.vl+=(-s.lean*96-9.8*s.vl)*h+(down?(s.vo-was)*.05:0);s.lean+=s.vl*h;
      const lt=hovered?1:0;s.vlift+=((lt-s.lift)*180-22*s.vlift)*h;s.lift+=s.vlift*h;
      s.press+=((pressed?1:0)-s.press)*(1-Math.exp(-h/.055));
    }
    if(hovered){
      coast=null;
      s.vel+=(CRUISE-s.vel)*(1-Math.exp(-dt/.16));
      s.phase+=s.vel*dt;
    }else if(s.phase!==0||s.vel>0){
      coast??=startCoast(s.phase,s.vel);
      coast.t+=dt;
      const e=Math.min(1,coast.t/coast.dur),d=coast.to-coast.from;
      if(d>=0){s.phase=coast.from+d*(1-(1-e)*(1-e));s.vel=2*d/coast.dur*(1-e)}
      else{s.phase=coast.from+d*e*e*(3-2*e);s.vel=0}
      if(e>=1){s.phase=0;s.vel=0;coast=null}
    }
  }
  const busy=!calm.matches&&(hovered||pressed||s.phase!==0||s.vel>.001||Math.abs(to-s.out)>.05||Math.abs(s.vo)>.2||Math.abs(s.lean)>.02||Math.abs(s.vl)>.15||Math.abs((hovered?1:0)-s.lift)>.003||Math.abs(s.vlift)>.01||Math.abs((pressed?1:0)-s.press)>.005);
  if(!busy){s.out=to;s.vo=s.lean=s.vl=s.vlift=s.phase=s.vel=0;s.lift=hovered&&!calm.matches?1:0;s.press=pressed&&!calm.matches?1:0;coast=null}
  if(link.offsetHeight)draw();
  if(busy||data.moving!==undefined)raf=requestAnimationFrame(tick);else last=0};
const wake=()=>{raf||=requestAnimationFrame(tick)};
new MutationObserver(()=>{if(data.view!=='about')off();wake()}).observe(html,{attributes:true,attributeFilter:['data-view','data-moving','data-open']});
addEventListener('resize',()=>{wake();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(data.homeward)place()}))});

// where the two white lamps at the back of the car are on the page: read off the car itself, through the camera it's drawn with
const WHITE=10,TIP=.045,FAR=6.4,EYE=.8,PARKED=-2.363;let lamps=null;
const find=()=>{
  let scene=window.__car.props.g;while(scene.parent)scene=scene.parent;
  let body=null;scene.traverse(o=>{const n=o.geometry?.attributes.aMat?.count??0;if(n>(body?.geometry.attributes.aMat.count??0))body=o});
  const p=body.geometry.attributes.position,m=body.geometry.attributes.aMat,sides=[[],[]];
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(x<-1.6&&z>.628&&z<.712&&Math.abs(y)>.3&&m.getX(i)===WHITE)sides[y>0?0:1].push([x,y,z])}
  return{body,at:sides.map(s=>[0,1,2].map(k=>(Math.min(...s.map(q=>q[k]))+Math.max(...s.map(q=>q[k])))/2))}};
// false if there's no car to light, or it hasn't stopped yet
const place=()=>{
  if(!wide.matches||!window.__car||Math.abs(window.__car.state.yaw-PARKED)>.004)return false;
  try{
    lamps??=find();const css=getComputedStyle(html),px=k=>parseFloat(css.getPropertyValue(k)),s=px('--s'),panel=$('panel').getBoundingClientRect();
    const x0=panel.left+px('--pole')+1.1*s,y0=px('--ground')-.28*s,e=lamps.body.matrixWorld.elements,c=Math.cos(TIP),n=Math.sin(TIP),glow=document.querySelectorAll('#reverse i');
    lamps.at.forEach(([x,y,z],i)=>{
      const X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13]-EYE,Z=e[2]*x+e[6]*y+e[10]*z+e[14],k=s*FAR/(FAR-(Y*n+Z*c));
      glow[i].style.transform='translate('+(x0+X*k).toFixed(1)+'px,'+(y0-(Y*c-Z*n)*k).toFixed(1)+'px)'});
    return true
  }catch{return false}};

// knocked the way the pointer was going, by how fast it came
let px=0,pt=0,speed=0;
addEventListener('pointermove',e=>{const dt=e.timeStamp-pt;if(dt>0)speed=dt>120?0:speed*.5+(e.clientX-px)/dt*.5;px=e.clientX;pt=e.timeStamp},{passive:true,capture:true});
const on=()=>{if(!down||hovered||data.moving!==undefined)return;hovered=true;data.homeward=place()?'lit':'on';if(!calm.matches){const hard=Math.min(1,Math.abs(speed)/1.6);s.vl-=(speed<0?-1:1)*(34+62*hard);window.__car?.fx.play('sign',.1+.4*hard);wake()}},off=()=>{if(!hovered&&!pressed&&data.homeward===undefined)return;hovered=false;pressed=false;delete data.homeward;if(!calm.matches)wake()};
link.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')on()});link.addEventListener('pointerleave',off);
link.addEventListener('pointerdown',()=>{if(!down||data.moving!==undefined||calm.matches)return;pressed=true;wake()});
const up=()=>{if(!pressed)return;pressed=false;if(!calm.matches)wake()};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))on()});link.addEventListener('blur',off);
wake()})()</script>`;

// Puts the sign on the page in place of the outlined "Home" button. That button
// is also the way back out of the reading list, so it stays for that, as an
// arrow and a word
export const withSign = (html: string) =>
  html
    .replace("</head>", () => `${STYLE}</head>`)
    .replace(
      /(<a id="leave"[^>]*>)<svg[\s\S]*?<\/svg>/,
      (_, a) => `${GLOW}${LINK}${a}${ARROW}`,
    )
    .replace("</body>", () => `${SCRIPT}</body>`);
