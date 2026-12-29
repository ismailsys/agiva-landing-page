/**
 * AGIVA MILK PROTEIN — Conversion logic
 * Configurez le numéro WhatsApp, le pixel AGIVA et le webhook avant lancement.
 */
const CONFIG={currency:'DH',whatsappNumber:'',metaPixelId:'1640671104165646',orderEndpoint:'',product:{label:'AGIVA Milk Protein',price:140,compareAt:190}};
function initMetaPixel(){if(!CONFIG.metaPixelId)return;!(function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=true;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)})(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');window.fbq('init',CONFIG.metaPixelId);window.fbq('track','PageView');window.fbq('track','ViewContent',{content_name:CONFIG.product.label,content_type:'product',value:CONFIG.product.price,currency:'MAD'});}
function trackMetaEvent(n,p){if(typeof window.fbq==='function')window.fbq('track',n,p||{});}
function formatPrice(n){return `${n} ${CONFIG.currency}`;}
// Always open the Arabic landing page at the hero, never at the order form.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('pageshow', () => {
  if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}, { once: true });

document.addEventListener('DOMContentLoaded',()=>{
 initMetaPixel();
 const toggle=document.getElementById('nav-toggle'),nav=document.getElementById('main-nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');}));}
 const gallery=document.getElementById('gallery-main-img');
 document.querySelectorAll('.gallery-thumb').forEach(b=>b.addEventListener('click',()=>{const src=b.getAttribute('data-src');if(!gallery||!src)return;document.querySelectorAll('.gallery-thumb').forEach(x=>{x.classList.remove('is-active');x.setAttribute('aria-pressed','false');});b.classList.add('is-active');b.setAttribute('aria-pressed','true');gallery.src=src;gallery.alt=b.getAttribute('data-alt')||gallery.alt;}));
 const form=document.getElementById('order-form'),confirm=document.getElementById('order-confirmation'),wa=document.getElementById('whatsapp-order-btn'),reset=document.getElementById('order-reset-btn');
 if(wa&&!CONFIG.whatsappNumber)wa.hidden=true;
 const read=()=>({name:(document.getElementById('customer-name')?.value||'').trim(),phone:(document.getElementById('customer-phone')?.value||'').trim(),city:(document.getElementById('customer-city')?.value||'').trim()});
 const clear=id=>{document.getElementById(id)?.closest('.form-field')?.classList.remove('has-error');const e=document.getElementById(id+'-error');if(e)e.textContent='';};
 const error=(id,msg)=>{document.getElementById(id)?.closest('.form-field')?.classList.add('has-error');const e=document.getElementById(id+'-error');if(e)e.textContent=msg;};
 ['customer-name','customer-phone','customer-city'].forEach(id=>{document.getElementById(id)?.addEventListener('input',()=>clear(id));document.getElementById(id)?.addEventListener('change',()=>clear(id));});
 function valid(v){let ok=true;if(v.name.length<2){error('customer-name','يرجى إدخال الاسم الكامل.');ok=false;}if(v.phone.replace(/\D/g,'').length<9){error('customer-phone','يرجى إدخال رقم هاتف صحيح.');ok=false;}if(!v.city){error('customer-city','يرجى إدخال المدينة.');ok=false;}if(!ok)form?.querySelector('.has-error input,.has-error select')?.focus();return ok;}
 function waLink(v){const msg=['Bonjour, je souhaite commander AGIVA Milk Protein à 140 DH.',`Nom : ${v.name}`,`Téléphone : ${v.phone}`,`Ville : ${v.city}`,`Ville : ${v.city}`,'Paiement à la livraison.'].join('\n');return 'https://wa.me/'+CONFIG.whatsappNumber+'?text='+encodeURIComponent(msg);}
 if(wa&&CONFIG.whatsappNumber)wa.addEventListener('click',()=>{const v=read();if(!valid(v))return;trackMetaEvent('Contact',{content_name:CONFIG.product.label,value:140,currency:'MAD'});window.open(waLink(v),'_blank','noopener,noreferrer');});
 if(form&&confirm)form.addEventListener('submit',async e=>{e.preventDefault();const v=read();if(!valid(v))return;const ref='AGV-'+Math.floor(1000+Math.random()*9000),order={ref,product:CONFIG.product.label,total:140,currency:'DH',...v,status:'Nouvelle',source:'Meta Ads Landing Page',createdAt:new Date().toISOString()};try{const list=JSON.parse(localStorage.getItem('agiva_orders_v1')||'[]');list.unshift(order);localStorage.setItem('agiva_orders_v1',JSON.stringify(list));}catch(err){console.warn('Stockage local indisponible',err);}if(CONFIG.orderEndpoint){try{await fetch(CONFIG.orderEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(order)});}catch(err){console.warn('Webhook non joignable',err);}}trackMetaEvent('Lead',{content_name:CONFIG.product.label,content_type:'product',value:140,currency:'MAD'});document.getElementById('conf-ref').textContent='رقم الطلب: #'+ref;document.getElementById('conf-pack').textContent=CONFIG.product.label;document.getElementById('conf-total').textContent=formatPrice(140);document.getElementById('conf-name').textContent=v.name;document.getElementById('conf-phone').textContent=v.phone;document.getElementById('conf-location').textContent=v.city;form.style.display='none';confirm.classList.add('is-visible');confirm.scrollIntoView({behavior:'smooth',block:'center'});});
 if(reset&&form&&confirm)reset.addEventListener('click',()=>{form.reset();form.style.display='';confirm.classList.remove('is-visible');});
 document.querySelectorAll('.faq-item').forEach(item=>{const t=item.querySelector('.faq-trigger');if(!t)return;t.addEventListener('click',()=>{const open=item.classList.contains('is-open');document.querySelectorAll('.faq-item').forEach(x=>{x.classList.remove('is-open');x.querySelector('.faq-trigger')?.setAttribute('aria-expanded','false');});if(!open){item.classList.add('is-open');t.setAttribute('aria-expanded','true');}});});
 const sticky=document.getElementById('mobile-sticky'),hero=document.getElementById('top'),order=document.getElementById('commander');
 if(sticky&&hero&&order&&'IntersectionObserver'in window){let past=false,inOrder=false;const sync=()=>sticky.classList.toggle('is-visible',past&&!inOrder);new IntersectionObserver(es=>{past=!es[0].isIntersecting;sync();},{threshold:.1}).observe(hero);new IntersectionObserver(es=>{inOrder=es[0].isIntersecting;sync();},{threshold:.12}).observe(order);}
 const reveals=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const obs=new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('is-in');o.unobserve(x.target);}}),{threshold:.12});reveals.forEach(x=>obs.observe(x));}else reveals.forEach(x=>x.classList.add('is-in'));
});
