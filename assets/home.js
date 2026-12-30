
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navLinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('#service').value=a.dataset.service}));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contactForm').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const brief=['ZAIKATECH — PROJECT ENQUIRY','', 'Name: '+data.get('name'),'Email: '+data.get('email'),'Service: '+data.get('service'),'','Requirements:',data.get('message')].join('\n');const blob=new Blob([brief],{type:'text/plain'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='ZaikaTech-Project-Brief.txt';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),250);document.querySelector('#status').textContent='Your project brief is ready to share.'});


