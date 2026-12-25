(function(){
var K='nirvana_active_exam';
var E=[
{k:'UPSC',n:'UPSC CSE',s:'UPSC',g:'Prelims & CSAT',t:'120m · +2 / -0.66',p:['Prelims GS Paper-I','CSAT Paper-II'],m:'Chapter-wise, Micro-Themes & 1995-2025 PYQs'},
{k:'TGPSC',n:'TGPSC Groups',s:'TGPSC',g:'Group 1, 2 & 4',t:'150m · Official',p:['Group 1 Prelims','Group 2 Papers I-IV','Group 4 Paper-I & II'],m:'Separated Yearly PYQs & Telangana Special'},
{k:'APPSC',n:'APPSC Groups',s:'APPSC',g:'Group 1 & 2',t:'120m · -0.33 Neg',p:['Group 1 Prelims','Group 2 Screening & Mains'],m:'AP Economy, Bifurcation & Separated PYQs'},
{k:'SSC',n:'SSC Exams',s:'SSC',g:'Real CBT Auto-Lock',t:'60m · +2 / -0.50',p:['SSC CGL','SSC CHSL','SSC MTS','SSC GD','SSC CPO'],m:'Real-Time CBT Sectional Auto-Lock Timers (2026)'},
{k:'RRB',n:'RRB Railways',s:'RRB',g:'CBT-1 & CBT-2',t:'90m/60m · -0.33',p:['RRB NTPC','RRB Group D','RRB ALP 2026','RRB RPF'],m:'Official Shift PYQs & Chapter Drills'},
{k:'BANKING',n:'Banking Exams',s:'Banking',g:'20m Auto-Lock CBT',t:'20m/Sec · +1/-0.25',p:['SBI PO','IBPS PO','SBI Clerk','IBPS Clerk'],m:'Strict 20-Min Sectional Auto-Lock Timers'},
{k:'TG_POLICE',n:'TG Police (TGPRB)',s:'TG Police',g:'SI & Constable',t:'180m · 200 Qs',p:['TGPRB SCT SI','TGPRB SCT PC'],m:'Telangana History, Arithmetic & Reasoning'},
{k:'AP_POLICE',n:'AP Police (APSLPRB)',s:'AP Police',g:'SI & Constable',t:'180m · 200 Qs',p:['APSLPRB SCT SI','APSLPRB SCT PC'],m:'APSLPRB Official PYQs & English Drills'},
{k:'TET',n:'TET / DSC',s:'TET/DSC',g:'Paper-I & II',t:'150m · 0 Neg',p:['CTET Paper-I & II','TS/AP TET Paper-I & II'],m:'Child Pedagogy, Languages & Maths'}
];
var u=new URLSearchParams(location.search).get('exam');
if(u&&E.some(function(x){return x.k===u;}))localStorage.setItem(K,u);
function get(){var v=localStorage.getItem(K)||'';return E.some(function(x){return x.k===v;})?v:'';}
function set(v){if(v)localStorage.setItem(K,v);else localStorage.removeItem(K);window.dispatchEvent(new CustomEvent('nirvana:exam',{detail:{exam:v}}));}
window.NIRVANA_FLOW={E:E,get:get,set:set,find:function(k){return E.find(function(x){return x.k===k;})||null;}};
})();
