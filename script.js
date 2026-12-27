'use strict';
const photos=[
['lounge-wide','Entertainment lounge','living','Pool and gaming tables beside modern sofas, pendant lighting and a feature wall'],
['dining-sculpture','Statement dining room','dining','Dining table with red and blue abstract art and a sculpture'],
['kitchen-wide','Contemporary kitchen','kitchen','White cabinetry, black countertops and an island with stools'],
['lounge-pool','Social lounge','living','Pool table and gaming seating with herringbone flooring'],
['sculptural-wall','Sculptural feature wall','details','Geometric wall panels, sculptural artwork and seating'],
['bar-and-lounge','Neon bar','living','Custom bar styling, neon sign and gaming table'],
['dining-table','Dining table styling','dining','Colorful table settings, curated art and decorative objects'],
['kitchen-island','Kitchen island','kitchen','Black island and floating shelves with curated objects'],
['entryway','Entrance styling','details','Entry hall with plants, artwork and an orange rug'],
['gaming-table','Gaming corner','living','Gaming table framed by sculptural illuminated floor fixtures'],
['dining-art','Art and accents','dining','Decorative console, paintings and a dining table'],
['lounge-hero','Living and games room','living','White sectional seating, pool table and automotive decor'],
['bar-detail','Bar details','details','Bottles, glassware and accent lighting on bar counter'],
['kitchen-detail','Kitchen finishing touches','kitchen','Floating shelves, flowers and cooking accessories'],
['dining-wide','Formal dining','dining','Long dining table with modern chairs and statement pendant lights'],
['entry-stair','Stairway and entry','details','Stairway with plants and a patterned runner'],
['lounge-art','Lounge art wall','living','Large abstract art above a white sectional and billiards table'],
['dining-side','Dining room perspective','dining','Dining room with orange place settings and large wall art']
];
const typeNames={living:'Living & entertainment',dining:'Dining',kitchen:'Kitchen',details:'Details'};
const gallery=document.querySelector('#gallery'),more=document.querySelector('#more');
let filter='all',expanded=false,index=0,activePhotos=[];
const dialog=document.querySelector('#lightbox'),lightImage=document.querySelector('#light-image'),lightCaption=document.querySelector('#light-caption'),lightCount=document.querySelector('#light-count');
function render(){
 activePhotos=photos.filter(p=>filter==='all'||p[2]===filter);
 gallery.replaceChildren();
 const shown=expanded?activePhotos:activePhotos.slice(0,6);
 shown.forEach((p,i)=>{
 const btn=document.createElement('button');btn.type='button';btn.className='photo';btn.setAttribute('aria-label','View '+p[1]);
 const frame=document.createElement('span');frame.className='photo-image';
 const img=document.createElement('img');img.src='assets/'+p[0]+'.webp';img.alt=p[3];img.loading='lazy';img.decoding='async';frame.append(img);
 const zoom=document.createElement('span');zoom.className='zoom';zoom.textContent='+';zoom.setAttribute('aria-hidden','true');frame.append(zoom);
 const info=document.createElement('span');info.className='photo-info';
 const title=document.createElement('strong');title.textContent=p[1];const cat=document.createElement('small');cat.textContent=typeNames[p[2]];info.append(title,cat);btn.append(frame,info);btn.addEventListener('click',()=>openPhoto(i));gallery.append(btn);
 });
 more.hidden=activePhotos.length<=6;more.textContent=expanded?'Show fewer photos':'View more photos';
}
function showPhoto(){const p=activePhotos[index];lightImage.src='assets/'+p[0]+'.webp';lightImage.alt=p[3];lightCaption.textContent=p[1];lightCount.textContent=(index+1)+' / '+activePhotos.length;}
function openPhoto(i){index=i;showPhoto();dialog.showModal();document.body.style.overflow='hidden';}
function move(step){index=(index+step+activePhotos.length)%activePhotos.length;showPhoto();}
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.querySelector('.previous').addEventListener('click',()=>move(-1));
dialog.querySelector('.next').addEventListener('click',()=>move(1));
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;expanded=false;document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});render();}));
more.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)document.querySelector('#work').scrollIntoView();});
render();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const form=document.querySelector('#brief'),output=document.querySelector('#output'),message=document.querySelector('#message'),status=document.querySelector('#copy-status');
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);message.value='Hello Pup & Kit! I would like to discuss an interior design project.\n\nName: '+data.get('client').trim()+'\nSpace: '+data.get('type')+'\nLocation: '+(data.get('location').trim()||'To be discussed')+'\nVision: '+data.get('details').trim()+'\n\nPlease let me know when we can chat. Thanks!';output.hidden=false;status.textContent='Request ready. Copy it and send it to Pup or Kit.';message.focus();});
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);status.textContent='Copied! Share it with Pup or Kit.';}catch{message.select();status.textContent='Text selected. Use your device’s Copy command.';}});
