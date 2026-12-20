// Track 01: Centered Floating Retro Console + Screen-Integrated Intro + Spinning Vinyl + Louver Pop-out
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
  stage.className = "t1-stage is-reading";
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

    <div class="t1-console-wrap">
      <img class="t1-console-img" src="work/part-1/retro-console.webp" alt="复古悬浮展示主机" draggable="false"/>
      <div class="t1-vinyl-spin" aria-hidden="true"><div class="t1-vinyl-disc"></div></div>
      <div class="t1-crt-screen">
        <div class="t1-crt-glow"></div>
        <div class="t1-louvers">${louversHtml}</div>
        <div class="t1-screen-intro">
          <div class="t1-screen-kicker">01 · 2015–2021</div>
          <div class="t1-screen-title">职业生涯的起点</div>
          <div class="t1-screen-note">包装设计 · 已收录 ${products.length} 件节选</div>
          <button type="button" class="t1-screen-start">开启展台 →</button>
        </div>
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

  const consoleWrap = stage.querySelector(".t1-console-wrap");
  const crtScreen = stage.querySelector(".t1-crt-screen");
  const popLayer = stage.querySelector(".t1-pop-layer");
  const preview = stage.querySelector(".pack-preview");
  preview.onclick = () => preview.close();
  preview.onkeydown = e => e.stopPropagation();

  let cursor = 0;
  let openTimer = 0;

  // Organic floating landing positions around the centered console (left & right arcs)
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
    stage.classList.remove("is-reading");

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

  stage.querySelector(".t1-screen-start").onclick = dispenseBatch;
  stage.querySelector(".t1-joystick-btn").onclick = dispenseBatch;
  stage.querySelector("[data-t1-pull]").onclick = dispenseBatch;
  stage.querySelector("[data-t1-all]").onclick = () => {
    if (typeof openModal === "function") {
      openModal(0, work.slug);
    }
  };
}
