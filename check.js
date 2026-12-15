
'use strict';
// Update this value after deploying the Google Apps Script endpoint.
const RSVP_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzObCiLmJXhW1FJIuZSTUTl_sfU3CDJalDrCh1pHCzHxcxaCRt6dG7PLtAjeV-BpV1m/exec';
const WEDDING_DATE = '2027-01-30T13:00:00+08:00';
const $ = (id) => document.getElementById(id);
const target = new Date(WEDDING_DATE).getTime();
function updateCountdown(){
  const remaining = Math.max(0, target - Date.now());
  $('days').textContent = Math.floor(remaining / 86400000);
  $('hours').textContent = String(Math.floor(remaining % 86400000 / 3600000)).padStart(2,'0');
  $('minutes').textContent = String(Math.floor(remaining % 3600000 / 60000)).padStart(2,'0');
  $('seconds').textContent = String(Math.floor(remaining % 60000 / 1000)).padStart(2,'0');
}
updateCountdown(); window.setInterval(updateCountdown,1000);
document.querySelector('.entourage-tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-panel]');if(!b)return;document.querySelectorAll('.entourage-tabs button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));document.querySelectorAll('.entourage-panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.panel))});
const nav = $('siteNav'), navLinks = $('navLinks'), menuBtn = $('menuBtn');
function updateNav(){nav.classList.toggle('solid',window.scrollY>24)}
window.addEventListener('scroll',updateNav,{passive:true}); updateNav();
menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open))});
navLinks.addEventListener('click',e=>{if(e.target.closest('a')){navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}});
const photos=[...$('galleryGrid').querySelectorAll('img')].map(img=>img.src);let photoIndex=0;
function showPhoto(index){photoIndex=(index+photos.length)%photos.length;$('lightboxImage').src=photos[photoIndex];$('lightbox').classList.add('open');document.body.style.overflow='hidden'}
function closePhoto(){$('lightbox').classList.remove('open');document.body.style.overflow=''}
$('galleryGrid').addEventListener('click',e=>{const button=e.target.closest('button[data-index]');if(button)showPhoto(Number(button.dataset.index))});
$('closeLightbox').addEventListener('click',closePhoto);$('prevPhoto').addEventListener('click',()=>showPhoto(photoIndex-1));$('nextPhoto').addEventListener('click',()=>showPhoto(photoIndex+1));
$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))closePhoto()});
document.addEventListener('keydown',e=>{if(!$('lightbox').classList.contains('open'))return;if(e.key==='Escape')closePhoto();if(e.key==='ArrowLeft')showPhoto(photoIndex-1);if(e.key==='ArrowRight')showPhoto(photoIndex+1)});
$('attendance').addEventListener('click',e=>{const button=e.target.closest('button[data-value]');if(!button)return;document.querySelectorAll('#attendance button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$('attendanceValue').value=button.dataset.value});
// Submit through a hidden iframe so the Apps Script can explicitly report
// whether the spreadsheet write succeeded, without a cross-origin fetch/CORS read.
const rsvpFrame=document.createElement('iframe');
rsvpFrame.name='rsvp-submit-frame';rsvpFrame.title='RSVP submission';rsvpFrame.hidden=true;
document.body.appendChild(rsvpFrame);
let rsvpTimer=null;
window.addEventListener('message',event=>{
  if(event.source!==rsvpFrame.contentWindow || !event.data || event.data.type!=='wedding-rsvp-result') return;
  if(!window.currentRsvpToken || event.data.token!==window.currentRsvpToken) return;
  window.clearTimeout(rsvpTimer);window.currentRsvpToken=null;
  const form=$('rsvpForm'),status=$('rsvpStatus'),submit=form.querySelector('[type="submit"]');
  submit.disabled=false;submit.querySelector('.submit-label').textContent='Send my reply';
  status.classList.remove('error','success');
  if(event.data.ok){
    status.classList.add('success');
    status.textContent='Thank you. Your reply has been recorded. If you need to change your response, please contact the couple.';
    form.reset();$('attendanceValue').value='Joyfully accepts';
    document.querySelectorAll('#attendance button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===0)));
  }else{
    status.classList.add('error');
    status.textContent=event.data.message || 'We could not save your reply. Please try again later.';
  }
});
$('rsvpForm').addEventListener('submit',e=>{
  e.preventDefault();const form=e.currentTarget,status=$('rsvpStatus'),submit=form.querySelector('[type="submit"]');
  if(!RSVP_ENDPOINT){status.textContent='RSVP is not connected yet. Please check back soon.';return}
  const name=$('guestName').value.trim(),attendance=$('attendanceValue').value,note=$('guestNote').value.trim();
  if(!name){$('guestName').focus();status.textContent='Please enter your name.';return}
  if(!['Joyfully accepts','Regretfully declines'].includes(attendance)){status.textContent='Please select your attendance.';return}
  submit.disabled=true;status.classList.remove('error','success');status.textContent='Sending your reply…';submit.querySelector('.submit-label').textContent='Sending your reply';
  const token=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+'-'+Math.random().toString(36).slice(2);
  window.currentRsvpToken=token;
  const post=document.createElement('form');post.method='POST';post.action=RSVP_ENDPOINT;post.target=rsvpFrame.name;post.acceptCharset='UTF-8';post.hidden=true;
  [['name',name],['attendance',attendance],['note',note],['token',token]].forEach(([key,value])=>{const input=document.createElement('input');input.type='hidden';input.name=key;input.value=value;post.appendChild(input)});
  document.body.appendChild(post);post.submit();post.remove();
  rsvpTimer=window.setTimeout(()=>{if(window.currentRsvpToken!==token)return;window.currentRsvpToken=null;submit.disabled=false;submit.querySelector('.submit-label').textContent='Send my reply';status.classList.add('error');status.textContent='We could not confirm the submission. Please check your connection and try again.';},25000);
});
