// Track 01: Floating Darkroom Retro Console with Spinning Vinyl, Frosted Louver Screen & Pop-out Packaging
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

  // Generate subtle background stars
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

    <div class="t1-intro-overlay">
      <section class="t1-intro-card">
        <div class="t1-intro-kicker">TRACK 01 // 2015–2021</div>
        <h2>职业生涯的起点</h2>
        <p>从快消到地产，六年的商业设计实践。早期为康师傅、红牛、果倍爽等快消品牌设计促销物料，后转向房地产广告，为保利、合景、新鸿基、中海等项目设计主视觉与延展物料。</p>
        <ul class="t1-intro-list">
          <li>快消促销物料<span>早期源文件已遗失</span></li>
          <li>房地产广告<span>早期源文件已遗失</span></li>
          <li class="is-ready">包装设计<span>已收录 · ${products.length} 件节选</span></li>
        </ul>
        <p>这里选录了这一阶段及白鹿青崖时期的部分日用品包装设计。</p>
        <button type="button" class="t1-enter-btn">进入包装展台 →</button>
      </section>
    </div>

    <div class="t1-workspace">
      <div class="t1-console-wrap">
        <img class="t1-console-img" src="work/part-1/retro-console.webp" alt="复古悬浮展示主机" draggable="false"/>
        <div class="t1-vinyl-spin" aria-hidden="true"><div class="t1-vinyl-disc"></div></div>
        <div class="t1-crt-screen" aria-hidden="true">
          <div class="t1-crt-glow"></div>
          <div class="t1-louvers">${louversHtml}</div>
        </div>
        <button type="button" class="t1-joystick-btn" aria-label="拨动摇杆弹出包装作品">
          <span class="t1-joystick-pulse"></span>
          <span class="t1-joystick-tip">点击摇杆 · 弹出包装</span>
        </button>
      </div>

      <div class="t1-tray">
        <div class="t1-tray-head">
          <span class="t1-tray-title">PACKAGING DESIGN</span>
          <span class="t1-tray-status">点击左侧摇杆，百叶开启弹出作品</span>
        </div>
        <div class="t1-pop-grid"></div>
        <div class="t1-tray-actions">
          <button type="button" class="t1-action-btn is-primary" data-t1-pull>摇一次 · 换一批</button>
          <button type="button" class="t1-action-btn" data-t1-all>查看全部包装 (${products.length}) ↗</button>
        </div>
      </div>
    </div>

    <dialog class="pack-preview"><button type="button" aria-label="关闭预览">×</button></dialog>
  `;

  container.append(stage);

  const consoleWrap = stage.querySelector(".t1-console-wrap");
  const crtScreen = stage.querySelector(".t1-crt-screen");
  const popGrid = stage.querySelector(".t1-pop-grid");
  const statusEl = stage.querySelector(".t1-tray-status");
  const preview = stage.querySelector(".pack-preview");
  preview.onclick = () => preview.close();
  preview.onkeydown = e => e.stopPropagation();

  let cursor = 0;
  let openTimer = 0;

  function openLightbox(item) {
    const img = new Image();
    img.alt = item.title;
    img.src = item.src;
    preview.replaceChildren(preview.querySelector("button"), img);
    preview.setAttribute("aria-label", item.title);
    preview.showModal();
  }

  function dispenseBatch() {
    // 1. Tactile kick on console
    consoleWrap.classList.remove("is-kicking");
    void consoleWrap.offsetWidth;
    consoleWrap.classList.add("is-kicking");

    // 2. Sweep open CRT frosted louvers with warm amber glow
    clearTimeout(openTimer);
    crtScreen.classList.add("is-open");
    openTimer = setTimeout(() => crtScreen.classList.remove("is-open"), 1150);

    // 3. Pick next 3 distinct packaging items
    const batch = [];
    for (let i = 0; i < 3; i++) {
      batch.push(products[(cursor + i) % products.length]);
    }
    cursor = (cursor + 3) % products.length;

    popGrid.innerHTML = batch.map((item, idx) => `
      <button type="button" class="t1-pop-item" style="--idx:${idx}" aria-label="放大查看 ${item.title}">
        ${cut(item)}
        <span class="t1-pop-label">${item.title}</span>
      </button>
    `).join("");

    popGrid.querySelectorAll(".t1-pop-item").forEach((btn, idx) => {
      btn.onclick = () => openLightbox(batch[idx]);
    });

    statusEl.textContent = `已弹出 3 件 · 点击任意包装可查看大图`;
  }

  // Enter from intro card -> smoothly reveal console and dispense initial batch
  stage.querySelector(".t1-enter-btn").onclick = () => {
    stage.classList.remove("is-reading");
    setTimeout(dispenseBatch, 260);
  };

  stage.querySelector(".t1-joystick-btn").onclick = dispenseBatch;
  stage.querySelector("[data-t1-pull]").onclick = dispenseBatch;
  stage.querySelector("[data-t1-all]").onclick = () => {
    if (typeof openModal === "function") {
      openModal(0, work.slug);
    }
  };
}
