const brochure=document.getElementById('brochure');
const toggleBtn=document.getElementById('toggleBtn');
const flipBtn=document.getElementById('flipBtn');

function toggleOpen(){
  if(brochure.classList.contains('open')){
    brochure.classList.remove('open');
    brochure.classList.add('closed');
    toggleBtn.textContent='펼치기';
  }else{
    brochure.classList.remove('closed');
    brochure.classList.add('open');
    toggleBtn.textContent='접기';
  }
}
toggleBtn.addEventListener('click',toggleOpen);
flipBtn.addEventListener('click',()=>brochure.classList.toggle('flipped'));
document.querySelector('.viewer').addEventListener('click',(e)=>{
  if(e.target.tagName!=='BUTTON') toggleOpen();
});
let startX=0;
document.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true});
document.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-startX;
  if(Math.abs(dx)>60) brochure.classList.toggle('flipped');
},{passive:true});
