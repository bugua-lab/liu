// Track 01: Typewriter Terminal -> Shrink Into Floating Retro Console -> Spinning Vinyl + Louver Pop-out
function mountRetroConsole(container, work) {
  const products = work.media.map(item => ({
    ...item,
    ratio: item.ratio ?? (item.bounds ? item.bounds[2] / item.bounds[3] : 1)
  }));

  function cut({ cutout, ratio, bounds }) {
    const src = "work/part-1/" + cutout;
    if (!bounds) {
      return `<img class="pack-cut" alt="" draggable="false" src="${src}" style="--ratio:${ratio}">`;
    }
    const [x, y, width, height] = bounds;
    return `<svg class="pack-cut" aria-hidden="true" style="--ratio:${ratio}" viewBox="0 0 ${width} ${height}">
      <image href="${src}" x="-${x}" y="-${y}"/>
    </svg>`;
  }

  const starsHtml = Array.from({ length: 42 }, (_, i) => {
    const x = ((i * 73 + 17) % 96) + 2;
    const y = ((i * 41 + 11) % 92) + 4;
    const o = (0.14 + ((i * 19) % 30) / 100).toFixed(2);
    return `<span class="t1-star" style="left:${x}%;top:${y}%;--o:${o}"></span>`;
  }).join("");

  const louversHtml = Array.from({ length: 8 }, (_, i) =>
    `<span class="t1-louver" style="--i:${i}"></span>`
  ).join("");

  const stage = document.createElement("div");
  stage.className = "t1-stage";
  stage.innerHTML = `
    <div class="t1-cosmos" aria-hidden="true">
      <svg class="t1-orbit-svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="t1GoldOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e5b86b" stop-opacity="0.34"/>
            <stop offset="50%" stop-color="#d8d2c7" stop-opacity="0.10"/>
            <stop offset="100%" stop-color="#78cfc0" stop-opacity="0.28"/>
          </linearGradient>
        </defs>
        <circle class="t1-orbit-ring" cx="600" cy="400" r="355"/>
        <circle class="t1-orbit-ring is-inner" cx="600" cy="400" r="245"/>
      </svg>
      ${starsHtml}
    </div>

    <div class="t1-terminal-wrap">
      <section class="t1-terminal">
        <div class="t1-term-line t1-term-kicker">&gt; CAREER ARCHIVE / 01 · 2015–2021</div>
        <h2 class="t1-term-line">&gt; 职业生涯的起点</h2>
        <p class="t1-term-line">从快消到地产，六年的商业设计实践。<br>早期为康师傅、红牛、果倍爽等快消品牌设计促销海报与卖场陈列物料；后来转向房地产广告，为保利、合景、新鸿基、中海等项目设计主视觉与延展物料。</p>
        <ul class="t1-term-list t1-term-line">
          <li>&gt; 快消促销物料<span>媒体丢失 Media not found.</span></li>
          <li>&gt; 房地产广告<span>媒体丢失 Media not found.</span></li>
          <li class="is-ready">&gt; 包装设计<span>已读取 · ${products.length} 件</span></li>
        </ul>
        <p class="t1-term-line">&gt; ARCHIVE NOTE_<br>由于年代久远，部分早期源文件已遗失。这里选录了这一阶段及白鹿青崖时期的部分日用品包装设计。</p>
        <div class="t1-term-line"><button type="button" class="t1-term-btn">&gt; [ 查看作品节选 ]</button></div>
      </section>
    </div>

    <div class="t1-console-wrap">
      <img class="t1-console-img" src="work/part-1/retro-console.webp" alt="复古悬浮展示主机" draggable="false"/>
      <div class="t1-vinyl-spin" aria-hidden="true"><div class="t1-vinyl-disc"></div></div>
      <div class="t1-crt-screen" aria-hidden="true">
        <div class="t1-crt-glow"></div>
        <div class="t1-louvers">${louversHtml}</div>
      </div>
      <button type="button" class="t1-joystick-btn" aria-label="拨动摇杆弹出包装作品">
        <span class="t1-joystick-pulse"></span>
      </button>
    </div>

    <div class="t1-pop-layer"></div>

    <div class="t1-bottom-bar">
      <button type="button" class="t1-pill-btn is-primary" data-t1-pull>摇动摇杆 · 弹出包装</button>
      <button type="button" class="t1-pill-btn" data-t1-all>全部包装 (${products.length}) ↗</button>
    </div>

    <dialog class="pack-preview"><button type="button" aria-label="关闭预览">×</button></dialog>
  `;

  container.append(stage);

  // Staggered line-by-line typewriter reveal
  const termLines = [...stage.querySelectorAll(".t1-term-line")];
  termLines.forEach((el, i) => {
    setTimeout(() => el.classList.add("is-shown"), 120 + i * 210);
  });

  const consoleWrap = stage.querySelector(".t1-console-wrap");
  const crtScreen = stage.querySelector(".t1-crt-screen");
  const popLayer = stage.querySelector(".t1-pop-layer");
  const preview = stage.querySelector(".pack-preview");
  preview.onclick = () => preview.close();
  preview.onkeydown = e => e.stopPropagation();

  let cursor = 0;
  let openTimer = 0;

  const slots = [
    { tx: "-32vw", ty: "-14vh", rot: "-8deg" },
    { tx: "32vw", ty: "-12vh", rot: "7deg" },
    { tx: "-28vw", ty: "16vh", rot: "6deg" },
    { tx: "29vw", ty: "15vh", rot: "-6deg" }
  ];

  function openLightbox(item) {
    const img = new Image();
    img.alt = item.title;
    img.src = item.src;
    preview.replaceChildren(preview.querySelector("button"), img);
    preview.setAttribute("aria-label", item.title);
    preview.showModal();
  }

  function dispenseBatch() {
    consoleWrap.classList.remove("is-kicking");
    void consoleWrap.offsetWidth;
    consoleWrap.classList.add("is-kicking");

    clearTimeout(openTimer);
    crtScreen.classList.add("is-open");
    openTimer = setTimeout(() => crtScreen.classList.remove("is-open"), 1200);

    const batch = [];
    for (let i = 0; i < 4; i++) {
      batch.push(products[(cursor + i) % products.length]);
    }
    cursor = (cursor + 4) % products.length;

    popLayer.innerHTML = batch.map((item, idx) => {
      const s = slots[idx];
      return `<button type="button" class="t1-pop-piece" style="--idx:${idx};--tx:${s.tx};--ty:${s.ty};--rot:${s.rot}" aria-label="放大查看 ${item.title}">
        ${cut(item)}
      </button>`;
    }).join("");

    popLayer.querySelectorAll(".t1-pop-piece").forEach((btn, idx) => {
      btn.onclick = () => openLightbox(batch[idx]);
    });
  }

  // Click [ 查看作品节选 ] -> shrink terminal text smoothly into the mini computer screen, then activate!
  stage.querySelector(".t1-term-btn").onclick = () => {
    stage.classList.add("is-shrinking");
    setTimeout(() => {
      stage.classList.add("is-active");
      setTimeout(dispenseBatch, 420);
    }, 180);
  };

  stage.querySelector(".t1-joystick-btn").onclick = dispenseBatch;
  stage.querySelector("[data-t1-pull]").onclick = dispenseBatch;
  stage.querySelector("[data-t1-all]").onclick = () => {
    if (typeof openModal === "function") {
      openModal(0, work.slug);
    }
  };
}
