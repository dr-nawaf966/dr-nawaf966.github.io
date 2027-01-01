document.querySelectorAll('[data-share]').forEach(b=>{if(navigator.share)b.hidden=false});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.share){try{await navigator.share({title:d.t,text:d.t,url:d.share})}catch{}return}
 if(!d.copy)return;const t=b.textContent;
 try{await navigator.clipboard.writeText(d.copy);b.textContent='تم النسخ'}catch{const a=document.createElement('textarea');a.value=d.copy;document.body.append(a);a.select();b.textContent=document.execCommand('copy')?'تم النسخ':'تعذر النسخ';a.remove()}
 setTimeout(()=>b.textContent=t,1800)});
