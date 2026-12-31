/* One viewport-level study controls dock. Never modifies learning data. */
(function(root){
'use strict';
function bottom(layoutHeight,navTop,visibleBottom){
 const h=Number(layoutHeight)||0;
 const nav=Number.isFinite(navTop)?navTop:h-52;
 const vis=Number.isFinite(visibleBottom)?visibleBottom:h;
 return Math.max(8,Math.ceil(h-Math.min(nav,vis)+8));
}
function create(doc,win){
 let observing=false;
 const view=()=>doc.querySelector('#view'),dock=()=>doc.querySelector('#studyDock'),nav=()=>doc.querySelector('#bottomNav');
 function measure(){
  const d=dock(),v=view(),n=nav();if(!d||!v||!n||d.hidden||!d.firstElementChild)return;
  const h=doc.documentElement.clientHeight||win.innerHeight,visual=win.visualViewport;
  const vis=visual?visual.offsetTop+visual.height:h;
  const offset=bottom(h,n.getBoundingClientRect().top,vis);
  d.style.setProperty('--study-dock-bottom',offset+'px');
  // At any scroll position the last content is reachable above controls.
  v.style.setProperty('--study-controls-space',Math.ceil(d.getBoundingClientRect().height+offset+12)+'px');
 }
 function clear(){const d=dock(),v=view();if(!d?.replaceChildren)return;d.replaceChildren();d.hidden=true;v?.style?.removeProperty('--study-controls-space')}
 function mount(){
  const d=dock(),v=view(),n=nav();if(!d?.replaceChildren||!v||!n)return;
  const controls=v.querySelector('[data-study-actions]');if(!controls){clear();return}
  d.replaceChildren(controls);d.hidden=false;
  if(!observing){
   observing=true;
   if(win.ResizeObserver){const ro=new win.ResizeObserver(measure);ro.observe(d);ro.observe(n)}
   win.addEventListener('resize',measure);win.visualViewport?.addEventListener('resize',measure);win.visualViewport?.addEventListener('scroll',measure)
  }
  measure();
 }
 return {mount,clear,measure};
}
root.CPAStudyDock=Object.freeze({create,bottom});
})(globalThis);
