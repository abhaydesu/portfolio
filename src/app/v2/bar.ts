// The bar along the bottom of the screen on a phone: home, work and about, a
// thumb away on every page. It's made the way the street's signs are: a white
// plate with a dark side and thick ink round it, and the panel of the sign for
// the page you're on, which slides along to the next. Wide windows don't have
// it. There the signs themselves, the briefcase and the side column do this.

const INK = "#100c20";
const SIDE = "#66579f";

// The signs' own little drawings (sign.js), and a house to go with them. What's
// cut out of them is the colour they're on, --on
const HOME =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 3.5H19v5h-2.5z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/><path d="M12 3.2 2.8 11h2v8.7h14.4V11h2Z" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9.6 20.8v-5.6a2.4 2.4 0 0 1 4.8 0v5.6z" fill="var(--on)"/></svg>';
const WORK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.2" y="3.4" width="19.6" height="17.2" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M2.2 4.5h19.6v3.2H2.2z" fill="currentColor"/><g fill="var(--on)"><circle cx="4.6" cy="5.4" r=".75"/><circle cx="6.9" cy="5.4" r=".75"/><circle cx="9.2" cy="5.4" r=".75"/></g><g fill="currentColor"><rect x="4.9" y="9.9" width="5" height="8" rx=".6"/><rect x="11.6" y="9.9" width="7.5" height="3.3" rx=".6"/><rect x="11.6" y="14.6" width="7.5" height="3.3" rx=".6"/></g></svg>';
const HEAD =
  "M-1.4-9.2H1.4A8 8 0 0 1 9.4-1.2V1.2A8.6 8.6 0 0 1 .8 9.8H-.8A8.6 8.6 0 0 1-9.4 1.2V-1.2A8 8 0 0 1-1.4-9.2Z";
const HAIR =
  "M-10.4 .2L-11.6-6.2-9.2-9.4-7.2-12.2-3.4-11.8-.2-14.2 2.4-12 6.6-12.8 8.6-9.4 11.4-6.6 10.4 .2 8.4-3.4 5.2-4 3.6-6 .2-3.6-1-5.8-5.2-3.4-8-3.6Z";
const ABOUT = `<svg viewBox="-13 -15.5 26 26" aria-hidden="true"><clipPath id="bar-head"><path d="${HEAD}"/></clipPath><g fill="currentColor"><circle cx="-9.7" cy="1.6" r="1.7"/><circle cx="9.7" cy="1.6" r="1.7"/><path d="${HEAD}"/></g><path d="${HAIR}" clip-path="url(#bar-head)" fill="none" stroke="var(--on)" stroke-width="3"/><path d="${HAIR}" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/><g fill="none" stroke="var(--on)" stroke-width="1.2" stroke-linecap="round"><rect x="-6.85" y="-1.3" width="5.9" height="5.4" rx="1.8"/><rect x=".95" y="-1.3" width="5.9" height="5.4" rx="1.8"/><path d="M-6.85 .7-9.2 .2M6.85 .7 9.2 .2M-.95 1Q0 .2 .95 1M-2.2 6.1Q0 7.6 2.2 6.1"/></g><g fill="var(--on)"><ellipse cx="-3.9" cy="1.4" rx="1.15" ry="1.75"/><ellipse cx="3.9" cy="1.4" rx="1.15" ry="1.75"/></g></svg>`;

// "see-work" is where the briefcase comes out of and goes back to when the
// street is out of sight (trip.js)
const BAR = `<div id="under" aria-hidden="true"></div><nav id="bar" aria-label="Main"><i aria-hidden="true"></i><a href="/v2" data-home data-to="home">${HOME}Home</a><a id="see-work" href="/v2/work" data-work data-to="work">${WORK}Work</a><a href="/v2/about" data-to="about">${ABOUT}About</a></nav>`;

const STYLE = `<style>
#bar,#under{display:none}
@media (max-width:899px),(max-aspect-ratio:999/1000){
 :root{--tall:54px;--low:max(18px,env(safe-area-inset-bottom,0px));--bar:calc(var(--tall) + var(--low) + 8px)}
 #bar{--n:0;--c:#0fa459;--ink:#fff;--deep:5px;position:fixed;z-index:7;left:0;right:0;bottom:var(--low);margin:auto;width:min(324px,100vw - 28px);height:var(--tall);padding:5px;display:flex;border-radius:17px;background:#f3f0ff;color:${INK};font:700 15.5px/1 Satoshi,system-ui,sans-serif;letter-spacing:-.02em;box-shadow:0 var(--deep) ${SIDE},0 0 0 2.5px ${INK},0 var(--deep) 0 2.5px ${INK};transition:transform .22s cubic-bezier(.3,1.8,.5,1),box-shadow .22s cubic-bezier(.3,1.8,.5,1);view-transition-name:bar;user-select:none;-webkit-user-select:none}
 #bar[data-on=work]{--n:1;--c:#ffc12e;--ink:#17122c}#bar[data-on=about]{--n:2;--c:#1257f6}
 /* the coloured panel */
 #bar i{position:absolute;left:5px;top:5px;bottom:5px;width:calc((100% - 10px)/3);border-radius:12px;background:var(--c);transform:translateX(calc(var(--n)*100%));transition:transform .42s cubic-bezier(.3,1.35,.5,1),background-color .25s}
 #bar a{--on:#f3f0ff;position:relative;flex:1;display:flex;align-items:center;justify-content:center;gap:7px;border-radius:12px;transition:color .2s;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
 #bar [aria-current]{--on:var(--c);color:var(--ink)}
 #bar svg{flex:none;width:25px;height:25px;overflow:visible}
 #bar a:focus-visible{outline:2.5px solid ${INK};outline-offset:-1px}
 /* it gives under a thumb, and the drawing hops when its panel gets there */
 #bar:has(a:active){--deep:2px;transform:translateY(3px);transition-duration:.06s}
 #bar.went [aria-current] svg{animation:bar-hop .5s .08s both}
 @keyframes bar-hop{0%,100%{transform:none}18%{transform:scale(1.14,.82)}48%{transform:translateY(-5px) scale(.94,1.08)}76%{transform:scale(1.1,.9)}}
 /* the page fades out behind it, so no words show in the gap underneath */
 #under{display:block;position:fixed;z-index:6;inset:auto 0 0;height:calc(var(--bar) + 22px);background:#fdfdfd;-webkit-mask:linear-gradient(#0000,#000 62%);mask:linear-gradient(#0000,#000 62%);pointer-events:none;transition:background-color .3s}[data-view=about] #under{background:#1c4cc3}
 /* something from the About page is out, and has the screen */
 [data-open] :is(#bar,#under){visibility:hidden}
}
/* a phone on its side */
@media (max-width:899px) and (max-height:480px){:root{--tall:44px;--low:max(12px,env(safe-area-inset-bottom,0px))}#bar{font-size:14px;border-radius:14px}#bar i,#bar a{border-radius:9px}#bar svg{width:21px;height:21px}}
@media (prefers-reduced-motion:reduce){#bar,#bar *{animation:none!important;transition:none!important}}
</style>`;

// Which one you're on, and what a tap does. Going to About is the sign's own
// movement, and a tap on the page you're on takes you to the top of it
const SCRIPT = `<script>{const h=document.documentElement,bar=document.getElementById('bar'),sign=document.getElementById('go-about');
const mark=()=>{const on=bar.dataset.on=h.dataset.view??'work';for(const a of bar.querySelectorAll('a'))a.dataset.to===on?a.ariaCurrent='page':a.removeAttribute('aria-current')};mark();
new MutationObserver(()=>{bar.classList.add('went');mark()}).observe(h,{attributes:true,attributeFilter:['data-view']});
bar.addEventListener('click',(e)=>{const a=e.target.closest('a');if(!a||!sign||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
if(a.dataset.to===h.dataset.view){e.preventDefault();e.stopPropagation();scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
else if(a.dataset.to==='about'){e.preventDefault();sign.click()}},true)}</script>`;

export const withBar = (html: string) =>
  html
    .replace("</head>", () => `${STYLE}</head>`)
    .replace(/<script type="speculationrules">/, (rules) => `${BAR}${SCRIPT}${rules}`);
