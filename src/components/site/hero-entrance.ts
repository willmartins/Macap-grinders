/**
 * Hero entrance hold, run in the head before the page paints (src/app/layout.tsx).
 *
 * The hero picture and its text animate in CSS (src/app/motion.css, Hero entrance). Without
 * this, the animation starts when the page paints, so on a slow photograph the frame fades
 * in empty, the title follows, and the picture appears later on its own.
 *
 * data-enter-hold on <html> says the hold can be lifted, so CSS keeps the hero still.
 * data-enter-ready lifts it once every hero photograph has loaded and decoded, or after
 * enterHoldLimit, whichever comes first. A page change starts a new hold
 * (holdHeroEntrance in src/components/site/motion.tsx).
 */
export const enterHoldLimit = 1800;

export const heroEntranceBootstrap = `(function(){
var d=document.documentElement,limit=${enterHoldLimit};
d.setAttribute("data-enter-hold","");
function ready(){d.setAttribute("data-enter-ready","")}
function check(){
var imgs=document.querySelectorAll("[data-enter-media] img");
if(!imgs.length)return;
for(var i=0;i<imgs.length;i++){if(!imgs[i].complete)return}
var waits=[];
for(var j=0;j<imgs.length;j++){if(imgs[j].decode)waits.push(imgs[j].decode().catch(function(){}))}
Promise.all(waits).then(ready);
}
function onImage(e){var t=e.target;if(t&&t.tagName==="IMG"&&t.closest("[data-enter-media]"))check()}
document.addEventListener("load",onImage,true);
document.addEventListener("error",onImage,true);
setTimeout(ready,limit);
})();`;
