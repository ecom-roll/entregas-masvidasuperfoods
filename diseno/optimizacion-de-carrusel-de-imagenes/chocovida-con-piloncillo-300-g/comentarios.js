const ENDPOINT=(window.COMENTARIOS_ENDPOINT||'').trim();
const ENTREGA=entrega.claveComentarios.trim();
const LOCAL_KEY = "ecomroll-optimizacion:" + location.pathname + ":" + ENTREGA;
const store={list:[]};
const LSWHO='ecomroll-comentarios-nombre';
const LSOWNED='ecomroll-comentarios:' + ENDPOINT + ':' + ENTREGA;
let editKeys=new Map();
try{editKeys=new Map(JSON.parse(localStorage.getItem(LSOWNED)||'[]'))}catch(e){}
function saveOwned(id,key){try{editKeys.set(id,key);localStorage.setItem(LSOWNED,JSON.stringify([...editKeys]))}catch(e){}}
function removeOwned(id){try{editKeys.delete(id);localStorage.setItem(LSOWNED,JSON.stringify([...editKeys]))}catch(e){}}
async function apiPost(body){
  const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
  return r.json();
}
function fmt(ts){try{return new Date(ts).toLocaleString('es-AR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
function showEditForm(d,c){
  d.querySelector('.cm-edit-form')?.remove();
  const form=document.createElement('div');form.className='cm-edit-form';
  const ta=document.createElement('textarea');ta.value=c.txt;ta.maxLength=1500;
  const actns=document.createElement('div');actns.className='cm-edit-actions';
  const save=document.createElement('button');save.className='cm-save';save.textContent='Guardar';
  const cancel=document.createElement('button');cancel.className='cm-cancel';cancel.textContent='Cancelar';
  cancel.addEventListener('click',()=>form.remove());
  save.addEventListener('click',async()=>{
    const newTxt=ta.value.trim();if(!newTxt)return;
    save.disabled=true;save.textContent='Guardando…';
    try{
      const j=await apiPost({action:'edit',id:c.id,key:editKeys.get(c.id),txt:newTxt,website:''});
      if(j&&j.ok){c.txt=newTxt;render(store.list);}
      else{save.disabled=false;save.textContent='Guardar';}
    }catch(e){save.disabled=false;save.textContent='Guardar';}
  });
  actns.append(save,cancel);form.append(ta,actns);d.append(form);ta.focus();
}
async function deleteComment(id){
  if(!confirm('¿Eliminar este comentario?'))return;
  try{
    const j=await apiPost({action:'delete',id,key:editKeys.get(id),website:''});
    if(j&&j.ok){store.list=store.list.filter(c=>c.id!==id);removeOwned(id);render(store.list);}
  }catch(e){}
}
function render(list){
  document.querySelectorAll('.cm').forEach(cm=>{
    const box=cm.querySelector('.cm-list');box.textContent='';
    list.filter(c=>c.slot===cm.dataset.slot).sort((a,b)=>a.ts-b.ts).forEach(c=>{
      const d=document.createElement('div');d.className='cm-item';
      const s=document.createElement('small');s.textContent=c.who+' · '+fmt(c.ts);
      const p=document.createElement('p');p.textContent=c.txt;d.append(s,p);
      if(editKeys.has(c.id)){
        const acts=document.createElement('div');acts.className='cm-actions';
        const eb=document.createElement('button');eb.className='cm-btn';eb.textContent='Editar';
        eb.addEventListener('click',()=>showEditForm(d,c));
        const db=document.createElement('button');db.className='cm-btn del';db.textContent='Eliminar';
        db.addEventListener('click',()=>deleteComment(c.id));
        acts.append(eb,db);d.append(acts);
      }
      box.append(d);
    });
  });
}
async function load(){
  if(!ENDPOINT||!ENTREGA)return;
  try{
    const r=await fetch(ENDPOINT+(ENDPOINT.includes('?')?'&':'?')+'entrega='+encodeURIComponent(ENTREGA)+'&t='+Date.now());
    const j=await r.json();
    if(j&&Array.isArray(j.comments)){store.list=j.comments;render(store.list)}
  }catch(e){}
}
let savedWho='';try{savedWho=localStorage.getItem(LSWHO)||''}catch(e){}
document.querySelectorAll('.cm').forEach(cm=>{
  const f=cm.querySelector('form'),note=cm.querySelector('.cm-note'),btn=f.querySelector('button');
  if(savedWho)f.elements.who.value=savedWho;
  if (!ENDPOINT || !ENTREGA) {
    note.textContent = 'Vista previa · Los comentarios se guardan en este navegador.';
    f.addEventListener('submit', event => {
      event.preventDefault();
      const who = f.elements.who.value.trim();
      const txt = f.elements.txt.value.trim();
      if (!who || !txt || f.elements.website.value) return;
      const comentario = { who, txt, ts: Date.now(), slot: cm.dataset.slot };
      const lista = [...store.list, comentario];
      try {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(lista));
        store.list = lista;
        render(lista);
        f.elements.txt.value = '';
        note.textContent = 'Comentario guardado en este navegador.';
      } catch (_) {
        note.textContent = 'El navegador no pudo guardar el comentario.';
      }
    });
    return;
  }
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    btn.disabled=true;note.textContent='Enviando…';
    const c={entrega:ENTREGA,slot:cm.dataset.slot,who:f.elements.who.value.trim(),txt:f.elements.txt.value.trim(),website:f.elements.website.value};
    try{
      const r=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(c)});
      const j=await r.json();
      if(!j||!j.ok)throw new Error((j&&j.error)||'error');
      store.list.push({id:j.id,ts:j.ts||Date.now(),slot:c.slot,who:c.who,txt:c.txt});
      if(j.key)saveOwned(j.id,j.key);render(store.list);
      try{localStorage.setItem(LSWHO,c.who)}catch(_){}
      f.elements.txt.value='';note.textContent='Comentario enviado. ¡Gracias!';
    }catch(err){note.textContent='No pudimos guardar el comentario. Probá de nuevo en unos segundos.'}
    btn.disabled=false;
  });
});
if (ENDPOINT && ENTREGA) {
  load();
  setInterval(() => { if (!document.hidden) load(); }, 45000);
} else {
  try {
    const lista = JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
    if (Array.isArray(lista)) store.list = lista;
  } catch (_) {}
  render(store.list);
}
