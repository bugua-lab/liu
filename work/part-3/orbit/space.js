function mountFilmSpace(host, music, reduced, layoutPracticeVideos) {
  const root=document.createElement("section");
  root.className="film-space";
  root.setAttribute("aria-label","重返舞池的独奏 · 影像空间");
  root.innerHTML=`
    <canvas class="starfield" aria-hidden="true"></canvas>
    <div class="universe"></div>
    <div class="tools">
      <button class="minus" aria-label="缩小">−</button>
      <button class="reset" title="重置视角">50%</button>
      <button class="plus" aria-label="放大">+</button>
    </div>
    <span class="reticle">+</span><span class="reticle end">+</span>
    <footer><output></output><button type="button" class="switch">▦ 切换平铺</button></footer>
    <dialog aria-label="播放作品"><video controls playsinline></video><a hidden>打开原视频</a><button class="close" aria-label="关闭播放">×</button></dialog>`;
  host.append(root);
  const $=q=>root.querySelector(q);
  const field=$(".universe"), info=$("output"), dialog=$("dialog"), full=$("dialog video");
  const starCanvas=$(".starfield"), starCtx=starCanvas.getContext("2d");
  const stars=[];
  let starSeed=20260303;
  const starRand=()=>{starSeed=(starSeed*1664525+1013904223)>>>0;return starSeed/4294967296};
  for(let i=0;i<140;i++){
    const u=starRand()*2-1, th=starRand()*Math.PI*2, rr=Math.sqrt(1-u*u);
    const big=starRand()>0.94;
    stars.push({
      sx:rr*Math.cos(th), sy:u, sz:rr*Math.sin(th),
      r:big?1.35+starRand()*0.32:0.55+starRand()*0.68,
      warm:starRand()<0.22,
      baseA:big?0.56+starRand()*0.18:0.22+starRand()*0.30,
      tw:0.4+starRand()*0.8,
      ph:starRand()*Math.PI*2
    });
  }
  let sW=0,sH=0,sDpr=0;
  function drawStars(now,W,H,still){
    const cW=starCanvas.clientWidth||W, cH=starCanvas.clientHeight||H;
    const dpr=Math.min(devicePixelRatio||1,2);
    if(cW!==sW||cH!==sH||dpr!==sDpr){
      sW=cW;sH=cH;sDpr=dpr;
      starCanvas.width=Math.round(cW*dpr);
      starCanvas.height=Math.round(cH*dpr);
    }
    starCtx.setTransform(dpr,0,0,dpr,0,0);
    starCtx.clearRect(0,0,cW,cH);
    const yaw=angle*0.24, pitch=tilt*0.24;
    const cy=Math.cos(yaw), sy=Math.sin(yaw), cp=Math.cos(pitch), sp=Math.sin(pitch);
    const zScale=0.88+zoom*0.24;
    const spanX=cW*0.58*zScale, spanY=cH*0.58*zScale;
    const cx=cW*0.5, cyMid=cH*0.5;
    for(let i=0;i<stars.length;i++){
      const s=stars[i];
      const x1=s.sx*cy+s.sz*sy, z1=s.sz*cy-s.sx*sy;
      const y2=s.sy*cp-z1*sp, z2=z1*cp+s.sy*sp;
      if(z2<=-0.15)continue;
      const px=cx+x1*spanX, py=cyMid+y2*spanY;
      if(px<-12||px>cW+12||py<-12||py>cH+12)continue;
      const depthA=clamp((z2+0.15)/0.55,0,1);
      const ex=Math.min(px,cW-px), ey=Math.min(py,cH-py);
      const edgeA=clamp(Math.min(ex,ey)/36,0,1);
      const twinkle=still?1:0.72+0.28*Math.sin(now*0.001*s.tw+s.ph);
      const a=s.baseA*depthA*edgeA*twinkle;
      if(a<0.02)continue;
      const rgb=s.warm?"234,194,146":"242,245,252";
      if(s.r>1.45){
        starCtx.fillStyle=`rgba(${rgb},${(a*0.10).toFixed(3)})`;
        starCtx.beginPath();
        starCtx.arc(px,py,s.r*2.6,0,Math.PI*2);
        starCtx.fill();
      }
      starCtx.fillStyle=`rgba(${rgb},${a.toFixed(3)})`;
      starCtx.beginPath();
      starCtx.arc(px,py,s.r,0,Math.PI*2);
      starCtx.fill();
    }
  }
  const base="work/part-3/";
  const labels=["ALL","MOTION","AI","EDITING"];
  const pad=n=>String(n).padStart(2,"0");
  const title=src=>src.split("/").pop().replace(/\.(mp4|m4v)$/i,"").replace(/^已复制_|^\d{4}\s*|文件夹/g,"").replace(/^1-(\d)$/,"新春系列 0$1");
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const play=v=>v.play().catch(()=>{});
  const clear=v=>{v.pause();v.removeAttribute("src");v.load()};
  const intro=performance.now();
  const defaultZoom=.5;
  let angle=0,tilt=.08,zoom=defaultZoom,target=defaultZoom,velocity=0,flat=false;
  let stopGrid,entering=!reduced.matches;
  let moving=false;
  const flights=new Set();
  let hot=null,selected=null,resume=false,disposed=false,closing=false,started=false;
  let prior=intro,raf,timer,glitch=intro+2700,signal=null,hold=0;
  const pointers=new Map();
  const tiles=orbitVideos.map((clip,id)=>{
    const el=document.createElement("button");
    const name=clip.name||title(clip.src);
    el.className="tile";
    el.hidden=true;
    el.dataset.time=pad(Math.floor(clip.seconds/60))+":"+pad(clip.seconds%60);
    el.setAttribute("aria-label","播放 "+name);
    el.innerHTML='<img draggable="false" alt="" src="'+base+clip.cover+'">';
    if(clip.coverFit)el.firstElementChild.style.objectFit=clip.coverFit;
    field.append(el);
    const item={...clip,id,name,el,x:0,y:0,z:0,a:0,lift:0,vid:null,seek:null};
    el.onpointerenter=e=>{if(e.pointerType==="mouse"&&!pointers.size&&!moving){focusTile(item);if(flat){clearTimeout(timer);startPreview(item);}}};
    el.onpointermove=e=>{if(!flat&&e.pointerType==="mouse"&&!pointers.size)focusTile(item)};
    el.onpointerleave=e=>{if(e.pointerType==="mouse"&&hot===item)blurTile()};
    el.onkeydown=e=>{
      if(!flat||hot!==item||!item.vid||!Number.isFinite(item.vid.duration)||!["ArrowLeft","ArrowRight"].includes(e.key))return;
      e.stopPropagation();e.preventDefault();
      item.vid.currentTime=clamp(item.vid.currentTime+(e.key==="ArrowLeft"?-5:5),0,item.vid.duration);
    };
    el.onfocus=()=>{if(!flat&&el.matches(":focus-visible"))focusTile(item)};
    el.onblur=()=>{if(!flat&&hot===item)blurTile()};
    el.onclick=e=>{
      if(!flat){if(e.detail===0)openFilm(item);return}
      if(moving)return;
      if(hot!==item||!item.vid){
        focusTile(item);
        clearTimeout(timer);
        startPreview(item);
      }else{
        toggleInlineFilm(item.vid,music);
      }
    };
    return item;
  });
  function hint(){
    const touch=matchMedia("(pointer:coarse)").matches;
    info.textContent=flat?(touch?"轻点播放或暂停":"悬停播放，移开停在当前帧"):(touch?"拖动旋转　/　双指缩放　/　轻点播放":"悬停预览　/　拖动旋转　/　滚轮缩放　/　点击全屏");
  }
  function blurTile(){
    if(!hot)return;
    const prev=hot;
    hot=null;
    prev.el.classList.remove("hot");
    clearTimeout(timer);
    if(prev.seek)prev.seek.remove();
    if(prev.vid){
      if(inlineFilm?.video===prev.vid)stopInlineFilm();
      else prev.vid.pause();
    }
    hint();
  }
  function focusTile(item){
    if(moving)return;
    if(hot===item||dialog.open||!item.visible)return;
    blurTile();hot=item;item.el.classList.add("hot");
    info.textContent="▶　"+labels[item.group]+"　/　"+item.name+"　"+item.el.dataset.time;
    if(!flat&&!reduced.matches)timer=setTimeout(()=>startPreview(item),140);
  }
  function startPreview(item){
    if(hot!==item||disposed)return;
    if(!item.vid){
      const v=document.createElement("video");
      v.loop=true;v.playsInline=true;v.preload="metadata";
      v.poster=item.el.firstElementChild.src;
      v.src=base+(item.web||item.src);
      item.vid=v;
      item.seek=makeFilmSeek(v);
      item.el.append(v);
    }
    if(flat){
      const pct=item.vid.duration>0?(100*item.vid.currentTime/item.vid.duration)+"%":"0%";
      item.seek.style.setProperty("--played",pct);
      item.el.append(item.seek);
      playInlineFilm(item.vid,music);
    }else{
      item.vid.muted=true;
      play(item.vid);
    }
  }
  function layout(){
    blurTile();target=defaultZoom;velocity=0;field.scrollTop=0;
    stopGrid?.();stopGrid=null;
    if(started)entering=false;
    const active=tiles.slice();
    tiles.forEach(t=>{
      t.visible=true;
      t.el.disabled=!t.visible;
      if(flat){
        t.el.removeAttribute("style");
        t.el.style.aspectRatio=String(t.ratio);
        t.el.hidden=!t.visible;
      }else if(t.visible&&!entering)t.el.hidden=false;
    });
    if(flat){
      // Keep related stills in reading order.
      const rows=new Map(),rest=[];
      active.sort((a,b)=>a.row-b.row||a.slot-b.slot);
      for(const t of active){
        if(t.row>5 && active.some(v=>v.row>5 && v.ratio<=1)){rest.push(t);continue}
        if(!rows.has(t.row)){
          const row=document.createElement("div");
          row.className="series-row";
          rows.set(t.row,row);
        }
        t.el.style.flex=t.ratio+" 1 0px";
        rows.get(t.row).append(t.el);
      }
      field.replaceChildren(...rows.values());
      if(rest.length){
        const grid=document.createElement("div");
        grid.className="practice-videos";
        grid.append(...rest.map(t=>t.el));
        field.append(grid);
        stopGrid=layoutPracticeVideos(grid,rest.map(t=>({wide:t.ratio>1,ratio:t.ratio})));
      }
      hint();return;
    }
    if(field.querySelector(".practice-videos,.series-row")){
      for(const t of tiles)t.el.removeAttribute("style");
      field.replaceChildren(...tiles.map(t=>t.el));
    }
    // Keep the curated palette together in depth, facing the opening camera.
    const positions=active.map((_,i)=>{
      const v=1-2*(i+.5)/active.length;
      const r=Math.sqrt(1-v*v),theta=i*2.399963+.35;
      return [r*Math.cos(theta),v,r*Math.sin(theta)];
    }).sort((a,b)=>b[2]-a[2]);
    active.forEach((t,i)=>{
      t.goal=positions[i];
      if(!started)[t.x,t.y,t.z,t.a]=[...t.goal,1];
    });
    started=true;hint();
  }
  layout();
  // Decode in parallel with the flight; a slow poster must not block the other films.
  if(entering)for(const t of tiles)t.el.firstElementChild.decode().catch(()=>{});
  function render(now){
    if(disposed)return;
    raf=requestAnimationFrame(render);
    if(flat&&hot?.vid&&hot.seek?.isConnected&&hot.vid.duration>0){
      hot.seek.style.setProperty("--played",(100*hot.vid.currentTime/hot.vid.duration).toFixed(2)+"%");
    }
    const dt=Math.min(.05,(now-prior)/1000);prior=now;
    if(flat||moving||dialog.open||!field.clientWidth)return;
    const W=field.clientWidth,H=field.clientHeight;
    const mobile=W<640,still=reduced.matches;
    drawStars(now,W,H,still);
    const elapsed=now-intro;
    const startPhase=.38;
    if(still||elapsed>=(1.5-startPhase)*1870)entering=false;
    const smooth=still?1:1-Math.exp(-dt*5.8);
    // Keep the idle rotation running under the camera move, including its last frame.
    if(!pointers.size&&!hot&&!still&&now>hold){
      angle+=dt*(.092+velocity);velocity*=Math.exp(-dt*3.7);
    }
    zoom+=(target-zoom)*smooth;
    const percent=Math.round(zoom*100)+"%";
    if($(".reset").textContent!==percent)$(".reset").textContent=percent;
    // The camera retreats through a turning field of front-facing frames.
    // Keep the initial rush, stretching the second half with a continuous slope.
    const phase=entering?clamp(startPhase+elapsed/1870,0,1.5):1.5;
    const turn=phase<=.5 ? phase : 1-.5*(1.5-phase)**2;
    const retreat=(1-turn)**2*(1+2*turn);
    const yaw=angle-3.4*retreat;
    const ca=Math.cos(yaw),sa=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);
    // Start well past the whole sphere. The extra travel eases out before settling.
    const camera=1-1.36*retreat-1.65*(1-turn)**7;
    const lens=1+4*retreat**4;
    const spread=.96;
    const radius=Math.min(W*(mobile ? .38 : .35),H*.37);
    const rx=radius,ry=radius;
    const unit=radius*1.44;
    const size=unit*.37;
    if(!still&&now>glitch){
      signal?.el.classList.remove("signal");
      if(signal){signal=null;glitch=now+1500+Math.random()*2300}
      else{
        const list=tiles.filter(t=>t.visible&&t!==hot);
        signal=list[Math.floor(Math.random()*list.length)];
        signal.el.classList.add("signal");glitch=now+130;
      }
    }
    for(const t of tiles){
      if(!t.visible&&t.a<.008){t.el.hidden=true;continue}
      const goal=t.visible?t.goal:[0,0,-.6];
      t.x+=(goal[0]-t.x)*smooth;t.y+=(goal[1]-t.y)*smooth;t.z+=(goal[2]-t.z)*smooth;
      t.a+=((t.visible?1:0)-t.a)*smooth;
      t.lift+=((t===hot?1:0)-t.lift)*Math.min(1,smooth*2.4);
      const x=t.x*ca+t.z*sa,z0=t.z*ca-t.x*sa;
      const y=t.y*ct-z0*st,z=z0*ct+t.y*st;
      // One perspective projection for position and size. No per-card entrance paths.
      const d=camera-z*.34;
      if(d<=.045||turn===0){t.el.hidden=true;continue}
      const k=zoom*lens/d;
      const baseSize=size*(.88+.23*((t.id*17)%31)/30);
      const width=baseSize*Math.min(1,t.ratio)*(t.ratio>1?1.24:1);
      const height=width/t.ratio;
      const px=W/2+x*rx*k*spread;
      const py=H/2+y*ry*k*spread;
      const isHot=t===hot;
      const scale=k*(.68+.32*t.a)*(1+.36*t.lift);
      const front=clamp((z+.88)/1.76,0,1);
      const backBlur=isHot?0:(z<0?Math.pow(clamp((-z)/1.0,0,1),1.4)*2.0:0);
      const nearBlur=12*clamp(1-d/.42,0,1)**2;
      const totalBlur=isHot?0:Math.max(nearBlur/scale,backBlur);
      t.el.hidden=entering&&(Math.abs(px-W/2)>(W+width*scale)/2+32||
        Math.abs(py-H/2)>(H+height*scale)/2+32);
      if(t.el.hidden)continue;
      const style=t.el.style;
      style.width=width+"px";style.height=height+"px";
      style.borderRadius=Math.min(width,height)*.10+"px";
      style.transform="translate3d("+(px-width/2)+"px,"+(py-height/2)+"px,0) scale("+scale+")";
      style.zIndex=Math.round(1000+z*900);
      const depthFade=clamp((turn-.36+z*.19)/.16,0,1);
      const backAlpha=0.48+0.52*Math.pow(front,1.05);
      const backBright=0.45+0.55*Math.pow(front,1.15);
      const finalAlpha=t.a*depthFade*clamp((d-.045)/.09,0,1)*(isHot?1:backAlpha);
      const finalBright=isHot?1:backBright;
      style.opacity=finalAlpha.toFixed(3);
      style.filter="brightness("+finalBright.toFixed(2)+")"+
        (totalBlur>.08?" blur("+totalBlur.toFixed(2)+"px)":"");
      style.pointerEvents=t.visible&&turn>.93?"auto":"none";
    }
  }
  raf=requestAnimationFrame(render);
  function zoomTo(value){if(moving)return;target=clamp(value,.3,2.35);blurTile()}
  $(".plus").onclick=()=>zoomTo(target*1.2);
  $(".minus").onclick=()=>zoomTo(target/1.2);
  $(".reset").onclick=()=>{zoomTo(defaultZoom);tilt=.08;angle=velocity=0};
  // Measure each cover by identity, including the current camera and grid scroll.
  function measure(t){
    const r=t.el.getBoundingClientRect(),css=getComputedStyle(t.el);
    return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,
      transform:css.transform==="none"?"":css.transform,
      filter:css.filter,opacity:+css.opacity,order:+css.zIndex||0};
  }
  $(".switch").onclick=async()=>{
    if(moving||pointers.size||dialog.open)return;
    const active=tiles.filter(t=>t.visible);
    const before=active.map(measure);
    signal?.el.classList.remove("signal");signal=null;
    glitch=performance.now()+1800;
    flat=!flat;
    if(flat)enterFilmGallery();
    else leaveFilmGallery();
    field.classList.toggle("flat",flat);
    $(".switch").textContent=flat?"◉ 切换空间":"▦ 切换平铺";
    for(const b of root.querySelectorAll(".minus,.plus,.reset"))b.hidden=flat;
    layout();
    if(!flat){
      cancelAnimationFrame(raf);
      render(performance.now());
    }
    if(reduced.matches)return;
    const after=active.map(measure);
    const box=field.getBoundingClientRect();
    moving=true;
    field.inert=true;
    field.classList.add("reflowing");
    for(let i=0;i<active.length;i++){
      const a=before[i],b=after[i],el=active[i].el;
      if(!b.w||!b.h)continue;
      const grid=flat?b:a, orbit=flat?a:b;
      const cx=box.left+box.width/2,cy=box.top+box.height/2;
      // Hidden rows join the wave at the edge, without racing through the viewport.
      const outside=grid.y-grid.h/2>=box.bottom||grid.y+grid.h/2<=box.top;
      if(outside){
        grid.y=grid.y<cy?box.top-grid.h*.55:box.bottom+grid.h*.55;
        grid.opacity=0;
      }
      if(!orbit.w||!orbit.h){
        Object.assign(orbit,{x:cx,y:cy,w:grid.w*.08,h:grid.h*.08,opacity:0});
      }
      const frame=(p)=>({
        transform:"translate("+ (p.x-b.x)+"px,"+(p.y-b.y)+"px) "+b.transform+
          " scale("+(p.w/b.w)+","+(p.h/b.h)+")",
        filter:p.filter,opacity:p.opacity,zIndex:orbit.order
      });
      const anim=el.animate([frame(a),frame(b)],{
        duration:650,easing:"cubic-bezier(.22,.65,.28,1)",fill:"both"
      });
      flights.add(anim);
    }
    await Promise.all([...flights].map(anim=>anim.finished.catch(()=>{})));
    if(disposed)return;
    flights.forEach(anim=>anim.cancel());flights.clear();
    field.classList.remove("reflowing");
    field.inert=false;moving=false;
    prior=performance.now();
  };
  field.onwheel=e=>{
    if(flat)return;
    e.preventDefault();e.stopPropagation();
    zoomTo(target*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-150,150)*.0018));
  };
  const span=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)};
  field.onpointerdown=e=>{
    if(flat||e.button!==0)return;
    blurTile();velocity=0;
    const item=tiles.find(t=>t.el.contains(e.target));
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,item});
    field.setPointerCapture(e.pointerId);
    field.classList.add("drag");
    if(pointers.size>1)for(const p of pointers.values())p.item=null;
  };
  field.onpointermove=e=>{
    const p=pointers.get(e.pointerId);if(!p)return;
    const pinch=pointers.size===2?span():0;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;
    if(Math.hypot(p.x-p.sx,p.y-p.sy)>6)p.item=null;
    if(pinch)zoomTo(target*span()/pinch);
    else if(pointers.size===1){
      angle+=dx*.006;tilt=clamp(tilt-dy*.005,-1.45,1.45);
      velocity=clamp(dx*.22,-2.8,2.8);
    }
  };
  field.onpointerup=field.onpointercancel=field.onlostpointercapture=e=>{
    const p=pointers.get(e.pointerId);if(!p)return;
    pointers.delete(e.pointerId);
    if(!pointers.size)field.classList.remove("drag");
    if(p.item&&e.type==="pointerup")openFilm(p.item);
  };
  for(const type of ["touchstart","touchmove","touchend"])field.addEventListener(type,e=>e.stopPropagation(),{passive:true});
  function flight(reverse){
    if(reduced.matches)return;
    const r=selected.el.getBoundingClientRect();
    const offset="translate("+(r.x+r.width/2-innerWidth/2)+"px,"+(r.y+r.height/2-innerHeight/2)+"px) scale("+Math.max(r.width/innerWidth,r.height/innerHeight)+")";
    return full.animate([{transform:offset},{transform:"none"}],{duration:460,easing:"cubic-bezier(.22,.65,.22,1)",direction:reverse?"reverse":"normal"});
  }
  function openFilm(item){
    if(dialog.open||!item.visible)return;
    const resumeAt=item.vid?item.vid.currentTime:0;
    blurTile();selected=item;resume=!music.paused;music.pause();
    full.poster=item.el.firstElementChild.src;
    full.onloadedmetadata=()=>{if(resumeAt>0&&resumeAt<full.duration)full.currentTime=resumeAt};
    full.src=base+(item.web||item.src);
    $("dialog a").href=full.src;$("dialog a").hidden=true;
    full.onerror=()=>{$("dialog a").hidden=false};
    dialog.setAttribute("aria-label",item.name);dialog.showModal();
    play(full);flight(false);
  }
  async function closeFilm(){
    if(closing)return;
    closing=true;full.pause();
    await flight(true)?.finished.catch(()=>{});
    if(!disposed)dialog.close();
    closing=false;
  }
  $(".close").onclick=closeFilm;
  dialog.oncancel=e=>{e.preventDefault();closeFilm()};
  dialog.onkeydown=e=>e.stopPropagation();
  dialog.onclose=()=>{
    if(selected?.vid&&Number.isFinite(full.currentTime)&&full.currentTime>0){
      try{selected.vid.currentTime=full.currentTime}catch{}
    }
    full.onloadedmetadata=null;full.onerror=null;clear(full);hold=performance.now()+650;
    if(!disposed&&!flat&&resume&&audioEnabled)play(music);
  };
  return ()=>{
    if(flat)leaveFilmGallery();
    disposed=true;flights.forEach(anim=>anim.cancel());stopGrid?.();cancelAnimationFrame(raf);clearTimeout(timer);
    if(dialog.open)dialog.close();
    tiles.forEach(t=>{if(t.vid){clear(t.vid);t.vid.remove();t.vid=null;}});
    clear(full);root.remove();
  };
}
