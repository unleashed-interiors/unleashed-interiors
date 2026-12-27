'use strict';
const originalPhotos=[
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
const noirPhotos=[
 [
  "noir-open-plan",
  "Open-plan residence",
  "living",
  "Open-plan dining, living and kitchen zones with sculptural stairs"
 ],
 [
  "noir-clock-lounge",
  "Statement living room",
  "living",
  "Black sectional, illuminated wall and oversized clock feature"
 ],
 [
  "noir-kitchen-island",
  "Modern kitchen",
  "kitchen",
  "White kitchen cabinets, warm patterned island and three bar stools"
 ],
 [
  "noir-dining-stairs",
  "Dining and display wall",
  "dining",
  "Dining area with open staircase and illuminated display shelving"
 ],
 [
  "noir-bedroom",
  "Primary bedroom",
  "bedroom",
  "Dark bed frame, mustard throw, oversized clock and warm pendant lighting"
 ],
 [
  "noir-entrance",
  "Illuminated entrance",
  "details",
  "Purple-lit entry framed by foliage and sculptural decor"
 ],
 [
  "noir-open-plan-reverse",
  "Open-plan perspective",
  "living",
  "Kitchen island and dining area surrounding a moon-inspired feature wall"
 ],
 [
  "noir-holiday-lounge",
  "Seasonal living room",
  "living",
  "Modern seating, artwork and a decorated Christmas tree"
 ],
 [
  "noir-kitchen-detail",
  "Kitchen finishing touches",
  "kitchen",
  "Warm backsplash, recessed lighting and curated kitchen accessories"
 ],
 [
  "noir-dining-angle",
  "Dining room perspective",
  "dining",
  "Glass dining table, orange place settings and illuminated shelving"
 ],
 [
  "noir-dining-front",
  "Dining room styling",
  "dining",
  "Symmetrical shelving display behind a styled dining table"
 ],
 [
  "noir-bedroom-media",
  "Bedroom media wall",
  "bedroom",
  "Wood media cabinetry and collectible display shelves"
 ],
 [
  "noir-bedroom-seating",
  "Bedroom seating area",
  "bedroom",
  "Leather chair beside geometric wall art and dark doors"
 ],
 [
  "noir-reading-corner",
  "Quiet seating corner",
  "bedroom",
  "Leather seating, throw blanket and geometric wall shelves"
 ],
 [
  "noir-bathroom",
  "Monochrome bathroom",
  "bathroom",
  "Black mosaic tiles, glass shower and contrasting towels"
 ],
 [
  "noir-dressing-room",
  "Dressing room",
  "bedroom",
  "Open wardrobes, seating bench and geometric wall sculpture"
 ],
 [
  "noir-wardrobe",
  "Wardrobe details",
  "bedroom",
  "Custom wardrobe shelving, hanging clothes and accessories"
 ],
 [
  "noir-sitting-nook",
  "Elevated sitting nook",
  "living",
  "Two teal chairs framed by contemporary artwork"
 ],
 [
  "noir-moon-wall",
  "Moon-inspired feature wall",
  "details",
  "Circular wall art and suspended linear lights"
 ],
 [
  "noir-gallery-hall",
  "Gallery hallway",
  "details",
  "Dramatic lighting and a statement framed portrait"
 ],
 [
  "noir-private-seasonal",
  "Private suite · seasonal styling",
  "private",
  "Dark custom suite with a padded bench and seasonal decorations"
 ],
 [
  "noir-private-detail",
  "Private suite · accessories",
  "private",
  "Custom dark wall display and accessory trolley"
 ],
 [
  "noir-private-entry",
  "Private suite · entrance",
  "private",
  "Decorative metal partition and contrasting dark walls"
 ],
 [
  "noir-private-room",
  "Private suite · room styling",
  "private",
  "Padded bench and wall-mounted display in a dark themed room"
 ]
];
const projects={
  classic:{title:'The Entertainment Residence',photos:originalPhotos},
  noir:{title:'The Noir Residence',photos:noirPhotos}
};
const typeNames={living:'Living & entertainment',dining:'Dining',kitchen:'Kitchen',bedroom:'Bedroom & dressing',bathroom:'Bathroom',details:'Details',private:'Private suite'};
const projectButtons=[...document.querySelectorAll('.project-card')];
const filters=[...document.querySelectorAll('.filter')];
const galleryTitle=document.querySelector('#gallery-title');
const galleryCount=document.querySelector('#gallery-count');
let project='noir';
const gallery=document.querySelector('#gallery'),more=document.querySelector('#more');
let filter='all',expanded=false,index=0,activePhotos=[];
const dialog=document.querySelector('#lightbox'),lightImage=document.querySelector('#light-image'),lightCaption=document.querySelector('#light-caption'),lightCount=document.querySelector('#light-count');
function render(){
 const photos=projects[project].photos;
 const available=new Set(photos.map(p=>p[2]));
 filters.forEach(b=>{b.hidden=b.dataset.filter!=='all'&&!available.has(b.dataset.filter);b.classList.toggle('active',b.dataset.filter===filter);b.setAttribute('aria-pressed',String(b.dataset.filter===filter));});
 // Keep the private suite out of the general showcase; it remains accessible via its own category.
 activePhotos=photos.filter(p=>filter==='all'?p[2]!=='private':p[2]===filter);
 galleryTitle.textContent=projects[project].title;
 galleryCount.textContent=activePhotos.length+' photos'+(filter==='all'&&project==='noir'?' · Private suite available separately':'');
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
filters.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;expanded=false;render();}));
projectButtons.forEach(btn=>btn.addEventListener('click',()=>{
 project=btn.dataset.project;filter='all';expanded=false;
 projectButtons.forEach(b=>{b.classList.toggle('selected',b===btn);b.setAttribute('aria-pressed',String(b===btn));});
 render();
}));
more.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)document.querySelector('#gallery-title').scrollIntoView();});
render();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const serviceChoice=document.querySelector('#service');
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{serviceChoice.value=link.dataset.service;}));
const form=document.querySelector('#brief'),output=document.querySelector('#output'),message=document.querySelector('#message'),status=document.querySelector('#copy-status');
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);message.value='Hello Pup & Kit! I would like to discuss your interior design services.\n\nName: '+data.get('client').trim()+'\nService: '+data.get('service')+'\nSpace: '+data.get('type')+'\nLocation: '+(data.get('location').trim()||'To be discussed')+'\nVision: '+data.get('details').trim()+'\n\nPlease let me know when we can chat. Thanks!';output.hidden=false;status.textContent='Request ready. Copy it and send it to Pup or Kit.';message.focus();});
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);status.textContent='Copied! Share it with Pup or Kit.';}catch{message.select();status.textContent='Text selected. Use your device’s Copy command.';}});
