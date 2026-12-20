let indexReturn=null;
function returnToWorksIndex(){
  if(!indexReturn)return false;
  const {offset,slug}=indexReturn;
  closeModal();
  openWorksIndexDrawer();
  const list=document.getElementById("works-index-list");
  list.scrollTop=offset;
  list.querySelector('[data-idx-slug="'+slug+'"]')?.focus({preventScroll:true});
  return true;
}
function renderWorksIndex(){
  const list=document.getElementById("works-index-list");
  const all=getAllCatalogWorks();
  const ready=x=>x.work.status!=="coming-soon";
  list.replaceChildren();
  list.scrollTop=0;
  for(const entry of all.filter(ready)){
    const {work:w,node,trackIdx}=entry;
    const row=document.createElement(ready(entry)?"button":"div");
    row.className="index-entry";
    row.dataset.idxSlug=w.slug;
    const image=w.cover?'<img loading="lazy" alt="" src="'+w.cover+'">':'';
    const [name,category]={
      "lianxi-video":["动态影像练习","三维动画 / AI 视频"],
      "brand-film-reel":["商业视频作品","动态海报 / AI 视频 / 剪辑"]
    }[w.slug]||[w.layout==="packaging-slot"?"包装设计":w.shortTitle||w.title,w.category];
    const year=w.layout==="packaging-slot"?"阶段一 / 阶段二":w.year;
    row.innerHTML='<small>TRACK '+node.id+'</small>'+image+'<span><b>'+name+'</b><em>'+year+'　/　'+category+'</em></span><i>'+(ready(entry)?"↗":"待收录")+'</i>';
    if(ready(entry))row.onclick=()=>{
      const origin={offset:list.scrollTop,slug:w.slug};
      closeWorksIndexDrawer();
      selectTrack(trackIdx,false);
      openModal(trackIdx,w.slug,origin);
    };
    list.append(row);
  }
}

function buildPackagingGallery(work){
  const page=document.createElement("section");
  page.className="package-archive";
  const groups=["湿巾","个护","家清"];
  const entries=new Map();
  for(const m of work.media){
    if(entries.has(m.src))continue;
    const group=m.title.includes("湿巾")?0:/洗衣|洗洁/.test(m.title)?2:1;
    entries.set(m.src,{src:m.src,title:m.title,sub:groups[group],group,lightStage:true});
  }
  const items=[...entries.values()].sort((a,b)=>a.group-b.group);
  page.innerHTML='<header><button type="button">← 全部作品索引</button><small>01　/　PACKAGING DESIGN</small><h1>包装设计</h1><p>选自我在奔步和白鹿青崖工作期间的日用品包装设计。</p></header>';
  if(indexReturn)page.querySelector("button").remove();
  else page.querySelector("button").onclick=()=>{openWorksIndexDrawer()};
  groups.forEach((name,g)=>{
    const grid=document.createElement("div");
    grid.className="package-grid";
    const subset=items.filter(m=>m.group===g);
    page.insertAdjacentHTML("beforeend",'<h2>'+name+' <small>/　'+String(subset.length).padStart(2,"0")+'</small></h2>');
    subset.forEach(m=>{
      const b=document.createElement("button");
      b.type="button";
      b.innerHTML='<img loading="lazy" decoding="async" alt="'+m.title+'" src="'+m.src+'">';
      b.onclick=()=>openMinisoLightbox(items,items.indexOf(m));
      grid.append(b);
    });
    page.append(grid);
  });
  return page;
}
/* Let the previous disc finish closing even though the live preview is reused. */
function handoffDisc(card,cover,fluid){
  if(!card.classList.contains("is-disc-preview") || matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const face=cover.parentElement, rect=face.getBoundingClientRect();
  const alpha=Number(getComputedStyle(card).opacity)*Number(getComputedStyle(face).opacity);
  if(alpha>.01 && rect.width>1 && cover.naturalWidth){
    const copy=document.createElement("canvas");
    copy.width=copy.height=264;
    copy.setAttribute("aria-hidden","true");
    Object.assign(copy.style,{position:"fixed",pointerEvents:"none",zIndex:"25",
      left:rect.left+"px",top:rect.top+"px",width:rect.width+"px",height:rect.height+"px",
      borderRadius:"50%",boxShadow:getComputedStyle(face).boxShadow});
    const ctx=copy.getContext("2d");
    const source=fluid && Number(getComputedStyle(fluid).opacity)>.5 ? fluid : cover;
    ctx.translate(132,132);
    const rotation=getComputedStyle(source).transform;
    if(rotation!=="none"){
      const matrix=new DOMMatrix(rotation);
      ctx.rotate(Math.atan2(matrix.b,matrix.a));
    }
    ctx.drawImage(cover,-132,-132,264,264);
    if(source===fluid)ctx.drawImage(fluid,-132,-132,264,264);
    document.body.append(copy);
    const exit=copy.animate([{opacity:alpha,transform:"scale(1)"},{opacity:0,transform:"scale(.14)"}],
      {duration:300,easing:"cubic-bezier(.25,.65,.3,1)"});
    exit.onfinish=exit.oncancel=()=>copy.remove();
  }
  card.classList.add("reset-disc");
  card.classList.remove("visible");
  void face.offsetWidth;
  card.classList.remove("reset-disc");
}
// 只填写可公开的信息。endpoint 接收 JSON，成功送达后返回 {"ok":true}。
const portfolioContact={wechatImage:"work/wechat-qr.svg",email:"752663818@qq.com",endpoint:"https://formspree.io/f/xyejnyzr"};
function bindPortfolioContact(root){
  const {wechatImage,email,endpoint}=portfolioContact;
  const panel=root.querySelector(".contact-panel");
  const buttons=root.querySelectorAll("[data-contact]");
  const form=panel.querySelector("form");
  const status=form.querySelector("[role=status]");
  const send=form.querySelector("button");
  const qr=panel.querySelector("img");
  const address=panel.querySelector(".contact-address");
  if(wechatImage){
    qr.onload=()=>{qr.hidden=false;qr.nextElementSibling.innerHTML="<strong>微信号：LJX752</strong>用微信扫一扫，或保存图片后在微信中识别。"};
    qr.onerror=()=>{qr.hidden=true;qr.nextElementSibling.textContent="二维码加载失败，请稍后再试。"};
    qr.src=wechatImage;
  }
  if(email){
    address.textContent=email;
    const copy=address.nextElementSibling;
    copy.hidden=false;
    copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(email);copy.textContent="已复制"}
      catch{copy.textContent="请选中邮箱地址复制"}
    };
  }
  let trigger;
  function show(button){
    trigger=button;
    buttons.forEach(b=>b.setAttribute("aria-expanded",String(b===button)));
    panel.querySelectorAll("[data-pane]").forEach(p=>p.hidden=p.dataset.pane!==button?.dataset.contact);
  }
  buttons.forEach(b=>b.onclick=()=>show(trigger===b?null:b));
  const close=()=>{trigger?.focus();show(null)};
  panel.onkeydown=e=>{
    e.stopPropagation();
    if(trigger&&e.key==="Escape"&&!e.isComposing)close();
  };
  if(!endpoint){
    send.disabled=true;
    status.textContent="预览中，暂未开通收件。";
  }
  const message=form.elements.message;
  message.oninput=()=>{form.querySelector("output").textContent=message.value.length+" / 1000";message.setCustomValidity("")};
  form.onsubmit=async e=>{
    e.preventDefault();
    if(!endpoint||send.disabled)return;
    const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
    if(!data.message){message.setCustomValidity("请写下留言内容");message.reportValidity();return}
    send.disabled=true;
    status.textContent="正在发送…";
    try{
      const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
      if(!response.ok||(await response.json()).ok!==true)throw Error();
      form.reset();message.oninput();
      status.textContent="留言已发送，谢谢你的来信。";
    }catch{status.textContent="未能确认送达，内容已保留，请稍后再试。"}
    finally{send.disabled=false}
  };
}
function renderPersonalArchive(root,person,tracks){
  const chapters=[
    ["2015—2021","从快消品牌推广到房地产广告，积累了丰富的商业视觉设计经验。曾服务康师傅、红牛、果倍爽、保利、中海等品牌，设计内容涵盖品牌主视觉、推广物料、画册及产品包装。"],
    ["2021—2023","从商业平面设计延伸至品牌 IP 与创意视觉，参与名创优品、心相印等品牌项目。后自主学习三维建模与渲染，逐步拓展视觉表达的维度。"],
    ["2023—2025","从静态视觉走向动态影像，将三维制作、视频剪辑与 AI 生成技术应用于商业项目，在实践中不断探索画面美感、镜头语言与叙事节奏。"],
    ["2026—至今","从传统广告行业跨入互联网视觉设计领域，参与千问 AI 平台官网部分模块的视觉设计、视频制作与动效设计，将平面、三维与动态影像的创作经验融入数字界面。"]
  ];
  function careerRow(job){
    if(job.role)return `<div class="bio-job"><time>${job.time}</time><span>${job.text}<br>${job.role}</span></div>`;
    const title=job.text.split("（")[0]
      .replace("沉淀与技能重构期 · 系统自学三维建模渲染与早期 AI 视觉生成","自主学习 · 三维建模、渲染与 AI 视觉探索")
      .replace("视频剪辑与动态视觉全流程制作","视频剪辑与动态视觉制作");
    return `<div class="bio-job"><time>${job.time}</time><span>${title}</span></div>`;
  }
  const tools=[
    ["品牌与平面","主视觉、包装、画册、IP 延展","Photoshop / Illustrator"],
    ["三维设计","建模、材质、灯光与渲染","Blender"],
    ["动态影像","视频剪辑、动效合成、AI 影像","After Effects / Premiere Pro / 剪映 / 即梦 / 可灵"],
    ["网页视觉","页面模块、站内视频与动效","Figma / MasterGo / After Effects"]
  ];
  root.innerHTML=`<article class="personal">
    <header><div><div class="bio-label">个人档案　/　2015 — 至今</div>
      <h1>刘刘</h1><h2>创意设计高级工程师 <span>·　杭州</span></h2>
      <p class="bio-education">${person.education}</p>
      <p class="bio-statement">保持对新技术的好奇，并善于将新工具转化为实际的创作能力。</p>
      <p>从平面与包装设计起步，十年间持续拓展至品牌 IP、三维视觉与动态影像。近年结合 AI 生成与后期剪辑，探索更具表现力的商业视觉与短片叙事。</p>
      </div>
      <aside class="contact-panel">
        <h3>联系方式</h3>
        <div class="contact-links">
          <button data-contact="wechat" aria-controls="contact-panel" aria-expanded="false">微信二维码</button>
          <button data-contact="email" aria-controls="contact-panel" aria-expanded="false">电子邮箱</button>
        </div>
        <div id="contact-panel">
      <div data-pane="wechat" hidden><img hidden width="168" alt="微信联系二维码"><p>微信二维码待添加</p></div>
      <div data-pane="email" hidden><span class="contact-address">邮箱地址待添加</span> <button hidden>复制邮箱</button></div>
        </div>
        <form autocomplete="off">
          <label for="bio-message">给我留言</label>
          <textarea id="bio-message" name="message" required maxlength="1000" rows="3" placeholder="想说的话，也可以留下邮箱或微信。"></textarea>
          <div class="contact-end"><button type="submit">发送 →</button><output>0 / 1000</output></div>
          <div role="status"></div>
        </form>
      </aside></header>
    <div class="bio-heading"><h2>职业轨迹</h2><button class="bio-index">全部作品索引　↗</button></div>
    ${chapters.map(([time,note],i)=>{
      const track=tracks[i];
      const jobs=track.careers.filter(job=>/^20/.test(job.time));
      return `<section><button class="bio-track" data-track="${i}">
        <img src="${track.discArt}" alt=""><span><small>第 ${track.id} 轨　/　${time}</small><strong>${track.title.slice(1,-1)} ↗</strong></span></button>
        <div><p>${note}</p>${jobs.map(careerRow).join("")}</div></section>`;
    }).join("")}
    <div class="bio-heading"><h2>设计方向与工具</h2></div>
    ${tools.map(([name,work,tools])=>`<div class="bio-tools"><strong>${name}</strong><span>${work}</span><small>${tools}</small></div>`).join("")}
  </article>`;
  bindPortfolioContact(root);
  root.querySelector(".bio-index").onclick=()=>{openWorksIndexDrawer()};
  root.querySelectorAll(".bio-track").forEach(b=>b.onclick=()=>{
    const idx=Number(b.dataset.track);
    albumViewMode="scatter";selectTrack(idx,true);openModal(idx);
  });
}
