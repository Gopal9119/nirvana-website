(function(){
var F=window.NIRVANA_FLOW;if(!F)return;
var pg=location.pathname.split('/').pop()||'index.html';
var st=[{i:'exams.html',l:'1. Exam Hub'},{i:'practice.html',l:'2. Practice'},{i:'notes.html',l:'3. Notes'},{i:'current-affairs.html',l:'4. Daily CA'}];
function bar(){
var hd=document.querySelector('header');if(!hd||document.getElementById('nfBar'))return;
var c=F.get(),d=document.createElement('div');d.id='nfBar';
d.className='bg-[#F3EDE0] border-b border-[#183F32]/12 text-[#183F32]';
var o='<option value="">All 9 Exams (Pick Yours)</option>'+F.E.map(function(e){return '<option value="'+e.k+'"'+(e.k===c?' selected':'')+'>'+e.n+'</option>';}).join('');
var n=st.map(function(s){var on=pg===s.i;return '<a href="'+s.i+(c?'?exam='+c:'')+'" data-h="'+s.i+'" class="nf-s shrink-0 px-3 py-1 rounded-full text-xs font-bold transition-all '+(on?'bg-[#183F32] text-[#E8C46A] shadow-sm':'text-[#183F32]/80 hover:bg-white')+'">'+s.l+'</a>';}).join('');
d.innerHTML='<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2"><div class="flex items-center gap-2"><span class="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#C49A45]">My Exam</span><select id="nfSel" aria-label="My Exam" class="px-3 py-1 rounded-full bg-white border border-[#C49A45]/60 text-xs font-extrabold text-[#183F32] cursor-pointer">'+o+'</select></div><div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">'+n+'</div></div>';
hd.insertAdjacentElement('afterend',d);
var sel=document.getElementById('nfSel');
function u(v){if(sel.value!==v)sel.value=v;d.querySelectorAll('.nf-s').forEach(function(a){a.href=a.getAttribute('data-h')+(v?'?exam='+v:'');});}
sel.onchange=function(){F.set(sel.value);u(sel.value);};
window.addEventListener('nirvana:exam',function(ev){u(ev.detail.exam||'');});
}
function ca(){
if(pg!=='current-affairs.html')return;
function g(k){var b=document.querySelector('#examFilters .exam-btn[data-exam="'+(k||'ALL')+'"]');if(b)b.click();}
window.addEventListener('nirvana:exam',function(ev){g(ev.detail.exam);});
setTimeout(function(){if(F.get())g(F.get());},300);
}
function b(){bar();ca();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',b);else b();
})();
