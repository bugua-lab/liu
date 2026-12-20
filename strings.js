function mountStrings(layer, works) {
  const host = layer.closest(".modal-card");
  host.classList.add("is-strings");
  const root = document.createElement("section");
  root.className = "strings";
  root.setAttribute("aria-label","跨越山海的弦乐 · 作品占位预览");
  root.innerHTML = '<div class="score"><b></b><div></div><em></em></div><button class="back" hidden>× 收起</button>';
  layer.append(root);
  const back = root.querySelector(".back"), title = root.querySelector("b"), hint = root.querySelector("em");
  const mobile = matchMedia("(pointer:coarse)"), reduced = matchMedia("(prefers-reduced-motion:reduce)");
  const groups = works[0].placeholderSlots;
  const hues = [224,228,232,236,240,244,248,252,256,260,264,268,271,274,270,265,259,252,244,236,228];
  const cards = hues.map((h,i)=>{
    const button = document.createElement("button"), tick = document.createElement("i");
    const label = groups[Math.floor(i*groups.length/hues.length)].label;
    const num = String(i+1).padStart(2,"0");
    button.className="shard";
    button.type="button";
    button.setAttribute("aria-label",label+" "+num+" · 占位");
    button.setAttribute("aria-expanded","false");
    button.innerHTML='<small>'+num+'</small><strong>'+label+'<span>作品整理中</span></strong>';
    const wave = 2.2*Math.sin(i*0.95);
    button.style.setProperty("--ice", `hsl(${h - 6} 58% ${76 + wave}% / 0.42)`);
    button.style.setProperty("--hue", `hsl(${h} 36% ${16 + wave}%)`);
    button.style.setProperty("--deep", `hsl(${h + 8} 32% ${8 + wave * 0.5}%)`);
    button.style.setProperty("--light", `hsl(${h - 10} 54% ${52 + wave}% / 0.24)`);
    root.append(button);
    root.querySelector(".score div").append(tick);
    button.onclick=e=>{
      e.stopPropagation();
      if(!dragged) select(open<0 ? (e.detail && pressed>=0 ? pressed : i) : -1);
    };
    button.onfocus=()=>{if(open<0 && button.matches(":focus-visible")) hover(i)};
    return {button,tick,label,num,lift:0,speed:0,spread:0,zoom:0};
  });
  let w,h,size,step,start,base,span,rise,frame,prev=0,begin,hot=-1,open=-1,pressed=-1,dragged=false,down=null;
  const n=cards.length;
  function resize(){
    w=root.clientWidth; h=root.clientHeight;
    size=Math.min(w*.225,h*.315,310);
    if(w<650) size=Math.min(w*.36,h*.31);
    span=size*.74*Math.cos(46*Math.PI/180);
    step=Math.min((w*.88-span)/(n-1),size*.29);
    start=(w-step*(n-1)-span)/2;
    rise=Math.min(h*.285,step*(n-1)*.33);
    base=h*.438;
    for(const {button} of cards){
      button.style.width=size*.74+"px";button.style.height=size+"px";
    }
  }
  const observer=new ResizeObserver(resize);
  observer.observe(root);resize();
  function hover(i){
    if(i===hot && title.textContent)return;
    hot=i;
    const c=cards[i];
    title.textContent=c?c.num+"  /  "+c.label:"页面模块  ·  站内视频  ·  网页动效";
    hint.textContent=open>=0?"作品整理中  ·  轻触空白处收起":(mobile.matches?"左右滑动，轻点展开":"划过卡片，点击展开")+"  /  作品整理中";
    cards.forEach(({tick},k)=>tick.classList.toggle("lit",k===i));
  }
  hover(-1);
  function select(i){
    const old=open;
    open=i;
    back.hidden=i<0;
    cards.forEach(({button},k)=>button.setAttribute("aria-expanded",String(i===k)));
    hot=-2;hover(i);
    if(i<0 && old>=0 && root.contains(document.activeElement))cards[old].button.focus({preventScroll:true});
  }
  function point(e){
    if(open>=0)return;
    const rect=root.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
    const i=Math.max(0,Math.min(n-1,Math.ceil((x-start-span)/step)));
    const center=base+rise*(.5-i/(n-1));
    hover(x<start-6||x>w-start+6||y<center-size*1.45||y>center+size*.84?-1:i);
  }
  root.onpointerdown=e=>{down=[e.clientX,e.clientY];dragged=false;point(e);pressed=hot};
  root.onpointermove=e=>{
    if(down && Math.hypot(e.clientX-down[0],e.clientY-down[1])>7)dragged=true;
    point(e);
  };
  root.onpointerleave=()=>{if(open<0)hover(-1)};
  root.onpointerup=root.onpointercancel=e=>{down=null;if(e.pointerType==="touch"&&open<0)hover(-1)};
  root.onclick=e=>{
    if(dragged)return;
    if(open>=0 && (e.target===root||e.target===back))select(-1);
    else if(pressed>=0 && e.target===root)select(pressed);
  };
  function keys(e){
    if(e.key==="Escape" && open>=0){e.stopPropagation();select(-1)}
    if(root.contains(e.target) && ["ArrowLeft","ArrowRight"].includes(e.key)){
      e.stopPropagation();e.preventDefault();
      const i=(Math.max(hot,0)+(e.key==="ArrowLeft"?n-1:1))%n;
      if(open>=0)select(i);
      cards[i].button.focus({preventScroll:true});
    }
    dragged=false;
  }
  window.addEventListener("keydown",keys,true);
  function draw(now){
    if(w<=0||h<=0){frame=requestAnimationFrame(draw);return}
    begin??=now;
    const dt=Math.min(.032,(now-prev)/1000);prev=now;
    const still=reduced.matches;
    const mix=still?1:1-Math.exp(-dt*10);
    const age=(now-begin)/1000;
    cards.forEach((c,i)=>{
      const d=hot<0?99:Math.abs(i-hot);
      const goal=open<0 ? .62*Math.exp(-d*d/3.8) : 0;
      c.speed+=(goal-c.lift)*260*dt;
      c.speed*=Math.exp(-21*dt);
      c.lift=still?goal:c.lift+c.speed*dt;
      c.zoom+=((i===open?1:0)-c.zoom)*mix;
      c.spread+=((open<0?0:Math.sign(i-open))-c.spread)*mix;
      const z=c.zoom;
      const entrance=still?1:1-Math.pow(1-Math.min(1,Math.max(0,(age-i*.018)/.78)),4);
      const depth=i/(n-1);
      let x=start+i*step+span/2+c.spread*w*.56;
      const center=base+rise*(.5-depth);
      const liftRoom=center-size*.59-12;
      let y=center+size*(1-entrance)*.5-Math.min(size*.62,liftRoom)*c.lift/.62;
      x+=(w/2-x)*z;y+=(h*.42-y)*z;
      const scale=(1-z)*(1.06-.12*depth)+z*Math.min(w*.72/(size*.74),h*.58/size,2.35);
      const b=c.button.style;
      b.zIndex=z>.01?60:n-i;
      b.opacity=entrance*(1-.83*Math.abs(c.spread));
      b.transform='translate3d('+(x-size*.37)+'px,'+(y-size*.5)+'px,0) rotateX('+(-18*(1-z))+'deg) rotateY('+(-46*(1-z))+'deg) scale('+scale+')';
    });
    frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
  return ()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("keydown",keys,true);root.remove();host.classList.remove("is-strings")};
}
