const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const leadForm=document.getElementById('leadForm');
leadForm?.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(leadForm);
  const subject=encodeURIComponent('Monepro website inquiry — '+data.get('goal'));
  const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nLoan goal: ${data.get('goal')}\nMessage: ${data.get('message')||'—'}\n\nPlease do not reply with sensitive financial information.`);
  const status=document.querySelector('.form-status');
  if(status) status.textContent='Opening your email application with a draft addressed to Rickyp@Monepro.com.';
  window.location.href=`mailto:Rickyp@Monepro.com?subject=${subject}&body=${body}`;
});
