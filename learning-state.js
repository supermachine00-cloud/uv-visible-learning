/* Progress stored locally; sync.js sends opt-in snapshots when configured. */
(function(){
 const KEY='uv-visible-lab-v13';
 const milestones=['profile','pretest','worksheet1','matching','sequence','graph','worksheet4','posttest'];
 function read(){try{const obj=JSON.parse(localStorage.getItem(KEY)||'{}');return obj&&typeof obj==='object'?obj:{}}catch(e){return {}}}
 function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){console.warn('Local storage unavailable',e)}}
 function complete(id,score,max){if(!milestones.includes(id))return;let o=read();o.completed=o.completed||{};const previous=o.completed[id];const current=Math.max(0,Number(score)||0);const best=previous?Math.max(Number(previous.score)||0,current):current;o.completed[id]={score:best,max:Number(max)||0,date:new Date().toISOString(),attempts:(Number(previous?.attempts)||0)+1};save(o);window.dispatchEvent(new Event('learning-progress'))}
 function has(id){return !!read().completed?.[id]}
 function allowed(id){const i=milestones.indexOf(id);return i===0||milestones.slice(0,i).every(has)}
 window.Learn={read,save,complete,has,allowed,milestones,reset(){localStorage.removeItem(KEY);localStorage.removeItem('uv-visible-v13-sync-meta');location.href='index.html'}};
})();