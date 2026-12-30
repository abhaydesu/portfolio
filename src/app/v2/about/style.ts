export const STYLE = `<style>
/* one thing at a time: the rest of the words step back for it */
#say h1,#say p{transition:color .25s}[data-peek] #say :is(h1,p){color:#ffffff4d}[data-peek] .peek:not(.on){color:#ffffff73}#say:has(.peek.on) :is(h1,p){color:#ffffff4d}#say:has(.peek.on) .peek:not(.on){color:#ffffff73}.peek{transition:color .2s}
#say,#end,#stage{transition:opacity .28s}[data-open] :is(#say,#end,#stage){opacity:0;transition-duration:.18s}[data-open] #drive{display:none}
[data-open] #leave{z-index:7}
:is(#hit,#shelf,#books-lay)[hidden]{display:none!important}
#props{position:fixed;inset:0;z-index:9;pointer-events:none}
#hit{all:unset;position:fixed;left:0;top:0;z-index:10;cursor:pointer;border-radius:22px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#hit:focus-visible,#shelf:focus-visible{outline:2px solid #fff;outline-offset:6px}
#shelf{position:fixed;z-index:10;cursor:pointer;outline:0;border-radius:8px;touch-action:none}
#lay{position:fixed;inset:0;z-index:8;overflow:hidden;pointer-events:none;color:#fff;font-weight:500}[data-open] #lay{pointer-events:auto}
html:not([data-open]) #lay{visibility:hidden}
#clear{all:unset;position:absolute;inset:0}
[data-open] #about{z-index:auto}[data-open] #leave{z-index:12}[data-open] #lay{animation:come .2s both}@keyframes come{from{opacity:0}}
#books-lay{pointer-events:none}
#cap{position:absolute;left:0;text-align:center;font-size:var(--t3,17px);line-height:1.45;color:#ffffffb8;font-weight:400;max-width:calc(100vw - 48px);transition:transform .45s cubic-bezier(.3,1.1,.4,1)}#cap b{display:block;font-weight:500;color:#fff;font-size:var(--t2,clamp(20px,1.6vw,26px));line-height:1.3;letter-spacing:-.015em;text-wrap:balance}
[data-peek=books] #cap{font-size:var(--t4,14px);line-height:1.4;max-width:min(420px,calc(100vw - 48px));animation:come .2s .22s both}[data-peek=books] #cap b{font-size:var(--t3,clamp(16px,1.2vw,20px))}
#said{position:absolute;left:0;top:0;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#tag{z-index:20!important}
/* the match: before the club's name the score as the television has it, which opens out as its line does */
.pics .box{display:block;overflow:visible;height:calc(var(--bh)*var(--u));width:calc(var(--bw)*var(--u));margin-right:.1em;transform:none;clip-path:inset(-4px 50%);transition:clip-path .22s,opacity .16s}
.box{--u:.0146em}.on .pics .box{clip-path:inset(-4px 0);transition:clip-path .32s cubic-bezier(.2,.7,.2,1) .04s,opacity .1s .03s}
.box text{font-variant-numeric:lining-nums}
@media (max-width:899px),(max-aspect-ratio:999/1000){#cap{font-size:var(--t3,16px)}[data-peek] #end{opacity:.18}}
@media (prefers-reduced-motion:reduce){.pics .box,.on .pics .box{transition:none!important}}
/* a small one of the thing, in its word's line. The line makes room as it comes up: quick to start, soft to stop */
.thing{cursor:pointer}
:is(.thing,.united) .slot{transition:width .26s cubic-bezier(.3,0,.2,1)}:is(.thing,.united).on .slot{transition:width .32s cubic-bezier(.2,.7,.2,1)}
.thing .pics>.small{position:relative;display:block;height:116%;aspect-ratio:var(--r);transform:none;opacity:1;transition:none}
.small img{position:absolute;inset:0;width:100%;height:100%;border-radius:0;object-fit:fill;opacity:0;transform-origin:50% 90%;transform:translateY(34%) rotate(var(--a,-7deg)) scale(.8);transition:transform .2s cubic-bezier(.4,0,.8,.6),opacity .14s}
.thing.on .small img{opacity:1;transform:none;transition:transform .38s cubic-bezier(.2,.8,.2,1) .03s,opacity .16s ease-out .03s}
.small.sketches{--a:8deg}
/* the books come up as one, and the two behind fan out */
.small.books img{--a:0deg}.small.books img:nth-child(1){transform:translate(-24%,34%) rotate(6deg) scale(.8)}.small.books img:nth-child(2){transform:translate(24%,34%) rotate(-8deg) scale(.8)}
.thing.on .small.books img{transform:none}.thing.on .small.books img:nth-child(-n+2){transition-duration:.44s,.16s;transition-delay:.07s,.04s}
/* out of its line: the line keeps its place */
.peek.out{color:#fff!important}#say .peek.out .slot{width:var(--w)}#say .peek.out .small img{transform:none;opacity:1;visibility:hidden;transition:none}
[data-peek] #lay{visibility:visible!important;pointer-events:auto}
#say h1,#say p,.peek{transition:color .2s}#say,#end,#stage{transition:opacity .26s .04s}[data-open] :is(#say,#end,#stage){transition:opacity .2s}
[data-open] #cap{animation:come .2s .22s both}
@media (prefers-reduced-motion:reduce){.small img,.thing.on .small img,:is(.thing,.united) .slot{transition:none!important}}
</style>`;
