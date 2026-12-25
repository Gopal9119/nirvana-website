(function(){
var F=window.NIRVANA_FLOW;if(!F||(location.pathname.split('/').pop()||'')!=='practice.html')return;
function init(){
var sv=document.getElementById('selectorView');if(!sv)return;
var hb=document.createElement('section');hb.id='nfPr';hb.className='hidden rounded-3xl bg-white border border-[#C49A45]/45 p-6 shadow-editorial space-y-5';
sv.insertAdjacentElement('afterend',hb);
var go=0,on='nf-p text-left p-4 rounded-2xl border border-[#183F32] bg-[#FAF7F0] ring-2 ring-[#C49A45]/40',off='nf-p text-left p-4 rounded-2xl border border-[#183F32]/15 bg-white hover:border-[#C49A45]';
function open(k){
var e=F.find(k),qv=document.getElementById('quizView');
if(!e){hb.classList.add('hidden');return;}
if(qv&&!qv.classList.contains('hidden'))return;
sv.classList.add('hidden');hb.classList.remove('hidden');
var ps=e.p.map(function(x,i){return '<button type="button" class="'+(i?off:on)+'"><div class="text-[10px] font-extrabold uppercase text-[#C49A45]">Track 0'+(i+1)+'</div><div class="text-sm font-bold text-[#183F32] mt-1">'+x+'</div></button>';}).join('');
hb.innerHTML='<div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#183F32]/10 pb-4"><div class="flex items-center gap-3"><button type="button" id="nfBk" class="px-3.5 py-1.5 rounded-full bg-[#E8C46A] text-[#0E2920] text-xs font-extrabold">← All Boards</button><div><div class="text-[10px] font-extrabold uppercase text-[#C49A45]">Step 2 of 3 · '+e.g+'</div><h2 class="font-display text-2xl font-semibold text-[#183F32]">'+e.n+'</h2></div></div><span class="px-3.5 py-1.5 rounded-full bg-[#0E2920] text-[#E8C46A] text-xs font-bold">'+e.t+'</span></div><p class="text-xs text-[#4F615A]">'+e.m+'</p><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">'+ps+'</div><div class="flex flex-wrap items-center justify-between gap-3 pt-2"><button type="button" id="nfGo" class="px-6 py-3 rounded-full bg-[#183F32] text-[#E8C46A] text-xs font-extrabold">Start '+e.s+' Practice →</button><div class="flex gap-2"><a href="notes.html?exam='+e.k+'" class="px-4 py-2 rounded-full border border-[#183F32]/15 text-xs font-bold text-[#183F32]">Notes</a><a href="current-affairs.html?exam='+e.k+'" class="px-4 py-2 rounded-full border border-[#183F32]/15 text-xs font-bold text-[#183F32]">Daily CA</a></div></div>';
hb.querySelectorAll('.nf-p').forEach(function(b){b.onclick=function(){hb.querySelectorAll('.nf-p').forEach(function(x){x.className=off;});b.className=on;};});
document.getElementById('nfBk').onclick=function(){hb.classList.add('hidden');sv.classList.remove('hidden');};
document.getElementById('nfGo').onclick=function(){hb.classList.add('hidden');go=1;var o=document.querySelector('#examSelectorGrid [data-start="'+e.k+'"]');if(o)o.click();setTimeout(function(){go=0;},100);};
}
document.addEventListener('click',function(ev){var b=ev.target.closest('#examSelectorGrid [data-start]');if(b&&!go){ev.preventDefault();ev.stopImmediatePropagation();var k=b.getAttribute('data-start');F.set(k);open(k);}},true);
window.addEventListener('nirvana:exam',function(ev){if(ev.detail.exam)open(ev.detail.exam);else{hb.classList.add('hidden');sv.classList.remove('hidden');}});
var t=setInterval(function(){var g=document.getElementById('examSelectorGrid');if(g&&g.children.length){clearInterval(t);if(F.get())open(F.get());}},200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
