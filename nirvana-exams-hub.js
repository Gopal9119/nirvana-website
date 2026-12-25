(function(){
var F=window.NIRVANA_FLOW;if(!F)return;
if((location.pathname.split('/').pop()||'')!=='exams.html')return;
function init(){
var m=document.querySelector('main');if(!m)return;
var bx=document.createElement('section');bx.id='nfEx';m.prepend(bx);
function r(k){
var e=F.find(k);if(!e){bx.className='hidden';return;}
bx.className='rounded-3xl bg-[#0E2920] text-[#FAF7F0] p-6 sm:p-8 border border-[#C49A45]/40 shadow-editorial space-y-4';
var ps=e.p.map(function(x){return '<span class="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">'+x+'</span>';}).join('');
bx.innerHTML='<div class="flex flex-wrap items-start justify-between gap-3"><div><div class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E8C46A]">Selected Blueprint · '+e.g+'</div><h2 class="font-display text-2xl sm:text-3xl font-semibold mt-1">'+e.n+'</h2><p class="text-xs sm:text-sm text-[#FAF7F0]/75 mt-1">'+e.m+' · '+e.t+'</p></div><button type="button" id="nfClr" class="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold">Show All 9</button></div><div class="flex flex-wrap gap-2">'+ps+'</div><div class="flex flex-wrap gap-2.5 pt-1"><a href="practice.html?exam='+e.k+'" class="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#E8C46A] to-[#C49A45] text-[#0E2920] text-xs font-extrabold">Start '+e.s+' Practice →</a><a href="current-affairs.html?exam='+e.k+'" class="px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold">Open '+e.s+' Daily CA →</a><a href="notes.html?exam='+e.k+'" class="px-5 py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold">Study Notes →</a></div>';
document.getElementById('nfClr').onclick=function(){F.set('');};
}
window.addEventListener('nirvana:exam',function(ev){r(ev.detail.exam);});r(F.get());
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
