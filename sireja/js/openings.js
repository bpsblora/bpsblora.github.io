const EPS = 1e-6;
const horizontal = s => Math.abs(s[3]-s[1]) < EPS;
const start = s => horizontal(s) ? Math.min(s[0],s[2]) : Math.min(s[1],s[3]);
const length = s => Math.hypot(s[2]-s[0],s[3]-s[1]);
const axis = s => horizontal(s) ? s[1] : s[0];
const sameLine = (a,b) => horizontal(a)===horizontal(b) && Math.abs(axis(a)-axis(b))<EPS;

export function segment(run, offset=run.low, width=run.high-run.low) {
  return run.horizontal ? [offset,run.axis,offset+width,run.axis,run.type] : [run.axis,offset,run.axis,offset+width,run.type];
}

export function readOpenings(map) {
  // Tiled records doors as gaps. Restore the full supporting wall before cutting any new gaps.
  const runs=[];
  const pieces=[...map.walls,...map.doors.map(s=>{
    const neighbour=map.walls.find(w=>sameLine(s,w) && (Math.abs(start(w)+length(w)-start(s))<EPS || Math.abs(start(s)+length(s)-start(w))<EPS));
    return [...s.slice(0,4),neighbour?.[4] || (axis(s)>=23?"luar":"dalam")];
  })].sort((a,b)=>Number(horizontal(a))-Number(horizontal(b)) || axis(a)-axis(b) || start(a)-start(b));
  for(const s of pieces){
    const last=runs.at(-1), low=start(s),high=low+length(s);
    if(last && last.horizontal===horizontal(s) && Math.abs(last.axis-axis(s))<EPS && low<=last.high+EPS){
      last.high=Math.max(last.high,high);
      if(s[4]==="luar")last.type="luar";
    }else runs.push({horizontal:horizontal(s),axis:axis(s),low,high,type:s[4]});
  }
  const items=[];
  for(const [kind,segments] of [["door",map.doors],["window",map.wins]]){
    segments.forEach((s,i)=>{
      const run=runs.findIndex(r=>sameLine(segment(r),s) && start(s)>=r.low-EPS && start(s)+length(s)<=r.high+EPS);
      if(run>=0)items.push({kind,id:kind+i,run,offset:start(s),width:length(s),label:kind==="door"?s[4]:""});
    });
  }
  return {runs,items};
}
export function cutWalls(runs,items){
  const walls=[],doors=[],wins=[];
  runs.forEach((r,index)=>{
    let cursor=r.low;
    for(const item of items.filter(o=>o.run===index).sort((a,b)=>a.offset-b.offset)){
      if(item.offset>cursor+EPS)walls.push(segment(r,cursor,item.offset-cursor));
      const opening=segment(r,item.offset,item.width);
      if(item.kind==="door")doors.push(opening);
      else {wins.push(opening);walls.push(opening);}
      cursor=item.offset+item.width;
    }
    if(r.high>cursor+EPS)walls.push(segment(r,cursor,r.high-cursor));
  });
  return {walls,doors,wins};
}
export function fitsOpening(runs,items,item){
  const r=runs[item.run],end=item.offset+item.width;
  if(!r || item.width<.5 || item.offset<r.low-EPS || end>r.high+EPS)return false;
  if(items.some(o=>o.id!==item.id && o.run===item.run && o.offset<end-EPS && o.offset+o.width>item.offset+EPS))return false;
  return !runs.some(b=>b.horizontal!==r.horizontal && b.axis>item.offset+EPS && b.axis<end-EPS && r.axis>=b.low-EPS && r.axis<=b.high+EPS);
}
