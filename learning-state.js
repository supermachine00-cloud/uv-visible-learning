/* Progress for local prototype only. No data is transmitted. */
(function(){
 const KEY='uv-visible-lab-v11';
 const milestones=['profile','pretest','worksheet1','matching','sequence','graph','worksheet4','posttest'];
 function read(){try{const obj=JSON.parse(localStorage.getItem(KEY)||'{}');return obj&&typeof obj==='object'?obj:{}}catch(e){return {}}}
 function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){console.warn('Local storage unavailable',e)}}
 function complete(id,score,max){if(!milestones.includes(id))return;let o=read();o.completed=o.completed||{};o.completed[id]={score:Number(score)||0,max:Number(max)||0,date:new Date().toISOString()};save(o);window.dispatchEvent(new Event('learning-progress'))}
 function has(id){return !!read().completed?.[id]}
 function allowed(id){const i=milestones.indexOf(id);return i===0||milestones.slice(0,i).every(has)}
 window.Learn={read,save,complete,has,allowed,milestones,reset(){localStorage.removeItem(KEY);location.href='index.html'}};
})();