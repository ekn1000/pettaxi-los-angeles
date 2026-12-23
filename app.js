const $=s=>document.querySelector(s),dialog=$('dialog'),form=$('form'),time=$('input[type=datetime-local]');
function toggle(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>toggle(false);
function highlight(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')))}
window.onhashchange=highlight;highlight();
document.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>{
const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts().map(p=>[p.type,p.value]));
time.min=parts.year+'-'+parts.month+'-'+parts.day+'T'+parts.hour+':'+parts.minute;dialog.showModal()});
$('#close').onclick=()=>dialog.close();
$('#edit').onclick=()=>{form.hidden=false;$('#draft').hidden=true};
form.onsubmit=e=>{e.preventDefault();const body=Array.from(new FormData(form),([k,v])=>k+': '+v).join('\n');$('#draft textarea').value=body;form.hidden=true;$('#draft').hidden=false;location.href='mailto:pettaxiam@gmail.com?subject=Los%20Angeles%20Pet%20Taxi%20request&body='+encodeURIComponent(body)};
