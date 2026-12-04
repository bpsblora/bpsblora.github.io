import { fitsOpening, segment } from "./openings.js";
import { applyOpening, deleteOpening, undoEdit, F, ST } from "./world.js";
import { canUndoLayout } from "./api.js";

const el=id=>document.getElementById(id);
const mapView=el("wall-plan"), listBox=el("opening-list"), message=el("opening-message");
const title=o=>o.kind==="door"?"Pintu":"Jendela";
let selected, draft, pointer;
const data=()=>F[ST.f].openings;
function drawLine(s,color,width,parent,attrs={}){
  const line=document.createElementNS(mapView.namespaceURI,"line");
  for(const [k,v] of Object.entries({x1:s[0],y1:s[1],x2:s[2],y2:s[3],stroke:color,"stroke-width":width,...attrs}))line.setAttribute(k,v);
  parent.append(line);return line;
}
function render(){
  const {runs,items}=data();
  const shown=draft||selected;
  el("opening-wall").value=shown?.run??"";
  el("opening-offset").value=shown?.offset??"";
  mapView.replaceChildren();
  for(const run of runs)drawLine(segment(run),"#748476",.18,mapView);
  for(const item of items){
    const active=item.id===selected?.id;
    const s=segment(runs[item.run],item.offset,item.width);
    drawLine(s,item.kind==="door"?"#87521c":"#247c9a",active?.53:.36,mapView);
    drawLine(s,"transparent",.85,mapView,{"data-item":item.id});
  }
  if(draft)drawLine(segment(runs[draft.run],draft.offset,draft.width),
    fitsOpening(runs,items,draft)?"#3c9b56":"#d14343",.5,mapView,{"pointer-events":"none"});
  el("opening-apply").disabled=!draft || !fitsOpening(runs,items,draft);
  el("opening-remove").disabled=!items.some(o=>o.id===selected?.id);
  el("opening-undo").disabled=!canUndoLayout(ST.f);
  el("opening-wall").disabled=!selected;
  el("opening-offset").disabled=shown?.run==null;
}
function choose(item){
  selected=item;draft=null;markList();
  message.textContent=item?(data().items.some(o=>o.id===item.id)?"Ketuk dinding tujuan atau seret garis di denah untuk memindahkan "+title(item).toLowerCase()+" ini.":"Ketuk dinding di denah untuk menempatkan "+title(item).toLowerCase()+" baru."):"Belum ada pintu atau jendela di lantai ini. Tekan + Pintu atau + Jendela.";
  render();
}
function markList(){for(const b of listBox.children){const on=b.dataset.id===selected?.id;b.setAttribute("aria-selected",String(on));b.classList.toggle("on",on)}}
function list(){
  const items=data().items;
  listBox.replaceChildren(...(items.length?items.map((item,i)=>{
    const b=document.createElement("button");b.type="button";b.className="od-chip "+item.kind;b.dataset.id=item.id;b.setAttribute("role","option");
    b.textContent=title(item)+" "+(items.filter((o,n)=>o.kind===item.kind&&n<=i).length)+(item.label?" · "+item.label:"");
    b.onclick=()=>choose(data().items.find(o=>o.id===item.id));return b;
  }):[Object.assign(document.createElement("span"),{className:"od-none",textContent:"Belum ada bukaan di lantai ini."})]));
  markList();
}
el("edit-openings").onclick=()=>{
  el("opening-wall").replaceChildren(...data().runs.map((r,i)=>new Option((i+1)+" · "+(r.horizontal?"X":"Y")+" "+r.low+"–"+r.high,i)));
  list();choose(data().items[0]);el("opening-dialog").showModal();
};

const addOpening=kind=>choose({id:crypto.randomUUID(),kind,width:kind==="door"?1.5:2,label:""});
el("opening-add").onclick=()=>addOpening("door");
el("opening-add-window").onclick=()=>addOpening("window");
el("opening-remove").onclick=()=>{
  try {
    const index=data().items.findIndex(o=>o.id===selected?.id);
    if(index<0 || !deleteOpening(selected.id))return;
    list();choose(data().items[index] || data().items.at(-1));
    message.textContent="Bukaan dihapus. Dinding sudah ditutup kembali.";
  } catch {message.textContent="Bukaan gagal dihapus.";}
};
el("opening-undo").onclick=()=>{
  if (!undoEdit()) {render();return;}
  list();choose(data().items.find(o=>o.id===selected?.id) || data().items[0]);
  message.textContent="Perubahan terakhir di lantai ini diurungkan.";
};
el("opening-dialog").addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase()==="z" &&
     !e.target.closest("input,textarea,[contenteditable=true]")){
    e.preventDefault();e.stopPropagation();
    if(!e.repeat)el("opening-undo").click();
  }
});
function placement(e){
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(mapView.getScreenCTM().inverse());
  let nearest=Infinity,result=null;
  data().runs.forEach((r,run)=>{
    if(r.high-r.low<selected.width)return;
    const along=r.horizontal?p.x:p.y, perpendicular=r.horizontal?p.y:p.x;
    const offset=Math.max(r.low,Math.min(r.high-selected.width,Math.round((along-selected.width/2)*4)/4));
    const distance=Math.hypot(perpendicular-r.axis,along-offset-selected.width/2);
    if(distance<nearest){nearest=distance;result={...selected,run,offset};}
  });
  draft=nearest<=2?result:null;
  message.textContent=!draft?"Pilih posisi lebih dekat ke dinding.":fitsOpening(data().runs,data().items,draft)?"Posisi siap disimpan.":"Posisi bertabrakan dengan bukaan atau pertemuan dinding.";
  render();
}
mapView.onpointerdown=e=>{
  if(!selected)return;
  const item=data().items.find(o=>o.id===e.target.dataset.item);
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,onItem:!!item};
  if(item && selected.run!==undefined)choose(item);
  else{pointer.onItem=false;placement(e);}
  mapView.setPointerCapture(e.pointerId);
};
mapView.onpointermove=e=>{
  if(pointer?.id===e.pointerId && Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>3)placement(e);
};
mapView.onpointerup=e=>{if(pointer?.id===e.pointerId)pointer=null;};
mapView.onpointercancel=()=>{pointer=null;draft=null;render();};
el("opening-apply").onclick=()=>{
  try{
    if(!draft||!applyOpening(draft))return;
    const saved=draft;list();choose(saved);message.textContent=title(saved)+" tersimpan.";
  }catch{message.textContent="Penyimpanan gagal. Coba lagi.";}
};
el("opening-close").onclick=()=>el("opening-dialog").close();

el("opening-wall").onchange=()=>{
  const run=Number(el("opening-wall").value);
  draft={...selected,run,offset:data().runs[run].low};render();
};
el("opening-offset").onchange=()=>{
  const run=Number(el("opening-wall").value),offset=el("opening-offset").valueAsNumber;
  if(!Number.isFinite(offset))return;
  draft={...selected,run,offset};render();
};
