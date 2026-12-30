const plans = {"website": {"title": "Website Development", "price": "$1,000", "description": "A complete professional website for your business.", "features": ["Up to 10 pages", "Custom UI/UX design", "Responsive mobile and desktop design", "Content management system", "Contact / enquiry form setup", "On-page SEO essentials", "2 rounds of revisions", "30 days of post-launch support"]}};

const choice=new URLSearchParams(window.location.search).get('plan');
const pack=plans[choice];
const pay=document.getElementById('stripe-pay');
const confirm=document.getElementById('agreement-confirm');
const status=document.getElementById('checkout-status');
let link="";
if(pack){
 document.getElementById('plan-name').textContent=pack.title;
 document.getElementById('plan-desc').textContent=pack.description;
 document.getElementById('plan-price').textContent=pack.price;
 const list=document.getElementById('plan-features');
 pack.features.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.appendChild(li)});
 document.getElementById('request-agreement').href='mailto:info@zaikatech.online?subject='+encodeURIComponent('Project agreement request: '+pack.title);
 try{
  const candidate=new URL((window.ZAIKATECH_PAYMENT_LINKS||{})[choice]||"");
  if(candidate.protocol==="https:"&&candidate.hostname==="buy.stripe.com"&&candidate.pathname.length>1)link=candidate.toString();
 }catch(e){}
}
function updatePay(){
 pay.disabled=!(pack&&link&&confirm.checked);
}
if(link){
 status.classList.add('connected');
 status.replaceChildren();
 const strong=document.createElement('strong');strong.textContent='Stripe checkout available.';
 const text=document.createElement('p');text.textContent='Confirm that you have signed your agreement and that the payment amount matches it. You will be redirected to Stripe.';
 status.append(strong,text);
}
confirm.addEventListener('change',updatePay);
pay.addEventListener('click',()=>{if(link&&confirm.checked)window.location.assign(link)});
updatePay();
