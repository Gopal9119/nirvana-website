(function(){
var pg=location.pathname.split('/').pop()||'index.html';
if(pg&&pg!=='index.html')document.body.classList.add('nf-inner');
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function fmtExp(raw){
var t=String(raw||'').replace(/\r/g,'').trim();
if(!t)return '';
t=t.replace(/\s+(?=(?:Option\s*[A-D]|Extra\s*Notes?|Key\s*(?:Takeaway|Fact|Point)s?|Correct\s*Answer)\s*[:\-])/gi,'\n');
t=t.replace(/\s*[•●▪]\s*/g,'\n• ');
var lines=t.split(/\n+/).map(function(x){return x.trim();}).filter(Boolean);
return '<div class="nf-exp-wrap">'+lines.map(function(ln){
var m=ln.match(/^Option\s*([A-D])\s*[:\-\.]\s*(.*)$/i);
if(m){
var isOk=/\b(correct|right answer)\b/i.test(m[2]);
return '<div class="nf-exp-row'+(isOk?' nf-ok':'')+'"><span class="nf-exp-badge">'+m[1].toUpperCase()+'</span><div>'+esc(m[2])+'</div></div>';
}
var b=ln.match(/^(?:•|\-|\*|\d+[\.\)])\s*(.*)$/);
if(b)return '<div class="nf-exp-row"><span class="nf-exp-badge">•</span><div>'+esc(b[1])+'</div></div>';
return '<div class="nf-exp-lead">'+esc(ln)+'</div>';
}).join('')+'</div>';
}
function watchExp(){
if(pg!=='practice.html')return;
var el=document.getElementById('explanationText');
if(!el)return;
var busy=false;
function run(){
if(busy)return;
var raw=el.textContent||'';
if(!raw.trim()||el.querySelector('.nf-exp-wrap'))return;
busy=true;el.innerHTML=fmtExp(raw);setTimeout(function(){busy=false;},30);
}
new MutationObserver(run).observe(el,{childList:true,characterData:true,subtree:true});
run();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watchExp);else watchExp();
})();
