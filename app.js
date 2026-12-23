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
form.onsubmit = event => {
  event.preventDefault();
  const lines = ['Pet Taxi Los Angeles — Ride request'];
  for (const [field, value] of new FormData(form)) {
    if (!value.trim()) continue;
    const detail = field === 'LA time' ? value.replace('T', ' ') : value.trim();
    lines.push(field + ': ' + detail);
  }
  const message = lines.join('\n');
  const url = 'https://wa.me/14634644442?text=' + encodeURIComponent(message);
  $('#draft textarea').value = message;
  $('#retry').href = url;
  form.hidden = true;
  $('#draft').hidden = false;
  window.open(url, '_blank', 'noopener,noreferrer');
};
