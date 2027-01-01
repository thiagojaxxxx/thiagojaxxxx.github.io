var e=document.querySelector(`[data-compose]`),t=JSON.parse(e.dataset.wants),n=t=>e.querySelector(t),r=n(`[data-who]`),i=n(`[data-want]`),a=()=>{let a=t[i.selectedIndex];n(`[data-answer]`).textContent=a.answer;let o=n(`[data-proof]`);o.textContent=a.proof[0],o.href=a.proof[1];let s=a.want[0].toUpperCase()+a.want.slice(1),c=`Hi Thiago,

I’m with ${r.value} and we want to ${a.want}.

What we’re working on:

When we’d like to start:

`;n(`[data-write]`).href=`mailto:${e.dataset.to}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(c)}`};r.addEventListener(`change`,a),i.addEventListener(`change`,a),a();var o=n(`[data-copy]`),s=n(`[data-copy-status]`);o.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(o.dataset.copy),s.textContent=`Copied`}catch{s.textContent=`Could not copy. Select the address below instead.`}setTimeout(()=>s.textContent=``,4e3)});