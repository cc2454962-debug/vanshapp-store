const searchInput=document.getElementById('searchInput');
const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.app-card')];
const count=document.getElementById('resultCount');
const empty=document.getElementById('emptyState');
let category='All';
function update(){
  const q=searchInput.value.trim().toLowerCase();let shown=0;
  cards.forEach(card=>{
    const matchCategory=category==='All'||card.dataset.category===category;
    const matchText=(card.dataset.name+' '+card.dataset.description+' '+card.dataset.category).toLowerCase().includes(q);
    const visible=matchCategory&&matchText;card.hidden=!visible;if(visible)shown++;
  });
  count.textContent=shown+' app'+(shown===1?'':'s');empty.hidden=shown!==0;
}
searchInput.addEventListener('input',update);
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(b=>b.classList.remove('active'));btn.classList.add('active');category=btn.dataset.category;update();
}));
const dialog=document.getElementById('appDialog');
document.querySelectorAll('.details-btn').forEach(btn=>btn.addEventListener('click',()=>{
  const card=btn.closest('.app-card');
  document.getElementById('dialogTitle').textContent=card.dataset.name;
  document.getElementById('dialogDescription').textContent=card.dataset.description;
  dialog.showModal();
}));
document.getElementById('closeDialog').addEventListener('click',()=>dialog.close());
document.getElementById('dialogOk').addEventListener('click',()=>dialog.close());
document.getElementById('year').textContent=new Date().getFullYear();
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
let deferredPrompt;const installBtn=document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false;});
installBtn.addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true;});
