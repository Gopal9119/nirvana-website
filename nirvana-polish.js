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
(function(){
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function fmt(raw){
var t=String(raw||'').replace(/\r/g,'').trim().replace(/\s+(?=Option\s*[A-D]\b)/gi,'\n');
return '<div class="nf-exp-wrap">'+t.split(/\n+/).filter(Boolean).map(function(ln){
var m=ln.match(/^Option\s*([A-D])\s*(?:[:\-\.]|\s+is\s+|\s*\()/i);
if(m){var ok=/\bcorrect\b/i.test(ln);return '<div class="nf-exp-row'+(ok?' nf-ok':'')+'"><span class="nf-exp-badge">'+m[1].toUpperCase()+'</span><div>'+esc(ln.replace(/^Option\s*[A-D]\s*[:\-\.]?\s*/i,''))+'</div></div>';}
return '<div class="nf-exp-lead">'+esc(ln)+'</div>';
}).join('')+'</div>';
}
function runHome(){
var te=document.getElementById('triExplanation');
if(te){
var b=0,go=function(){if(b)return;var r=te.textContent||'';if(!r.trim()||te.querySelector('.nf-exp-wrap'))return;b=1;te.innerHTML=fmt(r);setTimeout(function(){b=0;},30);};
new MutationObserver(go).observe(te,{childList:true,characterData:true,subtree:true});go();
}
var cards=[['01 · PRACTICE ARENA','practice.html','Start Free Practice →','nf-cta nf-cta-gold'],['03 · STUDY NOTES','notes.html','Open Study Notes →','nf-cta nf-cta-dark'],['05 · REVISION TOOLKIT','exams.html','Explore 9 Exams →','nf-cta nf-cta-dark']];
document.querySelectorAll('#view-home div').forEach(function(el){
cards.forEach(function(c){
if(el.children.length===0&&el.textContent.trim().toUpperCase()===c[0]){
var box=el.parentElement;if(box&&!box.querySelector('.nf-cta')){var a=document.createElement('a');a.href=c[1];a.className=c[3];a.textContent=c[2];box.appendChild(a);}
}
});
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',runHome);else runHome();
})();
