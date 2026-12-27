// Story content is built from display fields only. Do not capture the input form or screenshot user names.
export type Story = {
  quiz: string;
  en?: boolean;
  category: string;
  title: string;
  body: string;
  animal?: string;
  branch?: string;
  stats?: [string,string|number][];
  day?: string;
};
export const storySize = [1080,1920] as const;
const animalFiles="rat ox tiger rabbit dragon snake horse sheep monkey rooster dog pig".split(" ");
export function animalFile(d:Story) {
  const i="자축인묘진사오미신유술해".indexOf(d.branch || " ");
  const j="子丑寅卯辰巳午未申酉戌亥".indexOf(d.branch || " ");
  const animal=d.animal ?? animalFiles[Math.max(i,j)];
  return animalFiles.includes(animal) ? animal : "sheep";
}
export function storyLink(d:Story,origin:string) {
  const url=new URL((d.en?"/en/":"/")+d.quiz,origin);
  url.searchParams.set("utm_source","instagram");
  url.searchParams.set("utm_medium","social");
  url.searchParams.set("utm_campaign","story_"+d.quiz);
  return url.href;
}
export function wrapLines(text:string, width:number, measure:(s:string)=>number) {
  const out:string[]=[];
  let line="";
  for(const word of text.trim().split(/\s+/)){
    const next=line?line+" "+word:word;
    if (measure(next)<=width){line=next;continue;}
    if(line)out.push(line);
    line="";
    for (const letter of Array.from(word)) {
      if (line && measure(line+letter)>width) {out.push(line); line="";}
      line+=letter;
    }
  }
  if(line)out.push(line);
  // Balance two lines at a word boundary, preferring a natural pause.
  if(out.length===2){
    const words=text.trim().split(/\s+/);
    let best=Infinity;
    for(let i=1;i<words.length;i++){
      const left=words.slice(0,i).join(" "),right=words.slice(i).join(" ");
      const a=measure(left),b=measure(right);
      if(a>width||b>width)continue;
      const pause=/[,:!?…]$/.test(left);
      const cost=Math.abs(a-b)-(pause && Math.min(a,b)>=width*.23?width*.42:0);
      if(cost<best){out[0]=left;out[1]=right;best=cost;}
    }
  }
  return out;
}

export async function paintStory(canvas:HTMLCanvasElement,d:Story) {
  const [w,h]=storySize;
  canvas.width=w;
  canvas.height=h;
  const ctx=canvas.getContext("2d");
  if(!ctx) throw Error("Canvas unavailable");
  const c=ctx;
  const art=new Image();
  art.src="/images/animals/"+animalFile(d)+".webp";
  let loaded=true;
  try {await art.decode();} catch {loaded=false;}
  const palette=[
    ["#211b43","#71548c","#ffdda2"],
    ["#102e40","#287676","#f9dfab"],
    ["#381933","#a55061","#ffdcaf"],
    ["#18234c","#4d69a8","#ffd89b"],
    ["#30203c","#93604a","#ffe1a2"]
  ];
  const [base,glow,gold]=palette[(animalFiles.indexOf(animalFile(d))+d.quiz.length)%palette.length];
  const cream="#fff8e9";
  const cx=w/2,cy=623;
  c.textAlign="center";c.textBaseline="middle";
  const sky=c.createRadialGradient(cx,cy,60,cx,cy,1070);
  sky.addColorStop(0,glow);sky.addColorStop(.46,base);sky.addColorStop(1,"#0b1025");
  c.fillStyle=sky;c.fillRect(0,0,w,h);
  function ring(x:number,y:number,r:number,fill?:string,stroke?:string,lw=2){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);
    if(fill){c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}
  }
  function star(x:number,y:number,r:number,color:string){
    c.beginPath();
    for(let n=0;n<=8;n++){
      const a=n*Math.PI/4,t=n%2?r*.24:r;
      c.lineTo(x+Math.cos(a)*t,y+Math.sin(a)*t*1.35);
    }
    c.fillStyle=color;c.fill();
  }
  const sans='"Segoe UI","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
  const serif='Georgia,"AppleMyungjo","Batang",serif';
  function fit(value:string,y:number,width:number,size:number,lines:number,weight:number,color:string,family=sans,x=cx){
    let parts:string[]=[];
    for(;size>=18;size-=2) {
      c.font=weight+" "+size+"px "+family;
      parts=wrapLines(value,width,t=>c.measureText(t).width);
      if(parts.length<=lines)break;
    }
    if(parts.length>lines){
      parts=parts.slice(0,lines);
      let final=parts[lines-1];
      while(final.length && c.measureText(final+"…").width>width) final=final.slice(0,-1);
      parts[lines-1]=final+"…";
    }
    c.fillStyle=color;
    parts.forEach((part,i)=>c.fillText(part,x,y+(i-(parts.length-1)/2)*size*1.22,width));
  }
  // Deterministic star field with empty space around the overlaid story controls.
  let seed=41+d.title.length;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<270;i++){
    const x=rand()*w,y=rand()*h;
    if(y>900 && y<1690 && x>85 && x<w-85)continue;
    ring(x,y,rand()*2.6+.4,rand()<.5?"#ffffff68":"#ffdea397");
  }
  c.strokeStyle=gold+"66";c.lineWidth=2;
  c.beginPath();c.roundRect(44,72,w-88,h-144,72);c.stroke();
  for(const side of [-1,1]){
    star(cx+side*401,242,12,gold);
    star(cx+side*347,cy+side*101,25,gold);
    star(cx+side*301,cy-side*152,10,cream);
    star(cx+side*400,cy-side*65,8,cream);
    star(cx+side*300,1645,9,gold);
  }
  c.letterSpacing=d.en?"9px":"5px";
  fit(d.en?"KOREAN SAJU":"사주×심리.zip",231,670,29,1,600,gold);
  c.letterSpacing="0px";
  fit(d.category,306,860,42,1,650,cream);
  ring(cx,cy,264,undefined,gold+"55");
  ring(cx,cy,241,undefined,gold,3);
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24;
    ring(cx+Math.cos(a)*264,cy+Math.sin(a)*264,i%4?2.5:6,gold);
  }
  c.save();
  ring(cx,cy,228,"#12182f");c.clip();
  if(loaded) {
    const edge=Math.min(art.naturalWidth,art.naturalHeight);
    c.drawImage(art,(art.naturalWidth-edge)/2,(art.naturalHeight-edge)/2,edge,edge,cx-229,cy-229,458,458);
  }else{
    ring(cx,cy,145,gold);ring(cx+65,cy-45,135,"#12182f");star(cx+63,cy+10,38,gold);
  }
  c.restore();
  star(cx,cy+266,23,cream);
  fit(d.title,1040,901,87,2,700,cream,d.en?serif:sans);
  fit(d.body,1230,835,42,3,450,"#e7dfed");
  const stats=(d.stats??[]).slice(0,4);
  if(stats.length){
    const col=886/stats.length;
    c.fillStyle="#ffffff0d";c.strokeStyle=gold+"4a";c.lineWidth=2;
    c.beginPath();c.roundRect(97,1355,886,177,38);c.fill();c.stroke();
    stats.forEach(([key,value],i)=>{
      const x=97+(i+.5)*col;
      if(i){c.fillStyle=gold+"50";c.fillRect(96+i*col,1392,2,102);}
      fit(key,1409,col-24,30,1,500,"#e9dfec",sans,x);
      // Long values wrap onto two readable lines instead of shrinking to tiny type.
      const text=String(value);
      c.font="700 34px "+sans;
      if(c.measureText(text).width<=col-24)fit(text,1470,col-24,49,1,700,gold,sans,x);
      else fit(text,1476,col-24,34,2,700,gold,sans,x);
    });
  } else {
    star(cx,1440,26,gold);
    for(const s of [-1,1]) {c.fillStyle=gold+"66";c.fillRect(cx+s*223-158,1440,316,2);}
  }
  fit(d.en?"What’s your result?":"당신의 결과는?",1600,740,32,1,500,"#d1cbdf");
  fit("SAJU2027.COM",1664,655,48,1,700,gold);
  return new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("PNG unavailable")),"image/png"));
}
