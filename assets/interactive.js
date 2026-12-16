(() => {
  const MODULES = {
    jie: {
      tiles: [["项目", "Active / Paused"], ["领域", "长期方向"], ["内容", "选题 → 复盘"], ["复习", "今天到期"]],
      rows: [["自动路由 · 改字段就搬家", "ON"], ["Q 日历 · 日程 / 倒数日 / 专注", "LINKED"], ["Desktop Pet · 悬挂挂饰 / 查词 / 行走", "ALIVE"]]
    },
    tuijin: {
      tiles: [["项目", "下一步写清楚"], ["领域", "长期方向"], ["任务", "Todo / Doing"], ["复盘", "30 / 90 天"]],
      rows: [["完成当前对象 · 勾掉就归档", "DONE"], ["项目推进 · 关联领域 / 下一步", "LINKED"], ["领域体检 · 空领域 / 断链", "CHECK"]]
    },
    chanchu: {
      tiles: [["选题", "Idea"], ["脚本", "Draft"], ["素材", "Asset"], ["发布", "Published"]],
      rows: [["内容阶段 · idea → archived", "PIPE"], ["发布回填 · 链接 / 日期", "LOG"], ["复盘 · 数据与下一轮", "REVIEW"]]
    },
    shuru: {
      tiles: [["阅读", "书籍 / 播客"], ["收集", "速记 / 剪藏"], ["待复习", "到期才出现"], ["资料", "EPUB / SRT"]],
      rows: [["复习 · 1 / 2 / 4 / 7 / 15 / 30 天", "DUE"], ["速记 · 转笔记 / 任务 / 项目", "CAPTURE"], ["阅读 · 书籍和播客进度", "READ"]]
    },
    jiezou: {
      tiles: [["专注", "计划 / 实际"], ["打卡", "每天勾一下"], ["日程", "今日安排"], ["倒数日", "生日 / 节点"]],
      rows: [["专注 · 胶囊 / 面板 / 专注集", "FOCUS"], ["日历 · 月 / 周 / 3 天 / 日", "CAL"], ["桌面小窗 · 置顶计时", "POPOUT"]]
    },
    xitong: {
      tiles: [["插件版本", "当前版本"], ["Markdown", "数量统计"], ["附件", "数量统计"], ["授权", "只读信息"]],
      rows: [["README · 路由规则 · 交接文件入口", "DOCS"], ["授权 · 编号 / edition，缺失显示开发版", "LICENSE"], ["只读统计 · 不写文件", "SAFE"]]
    }
  };

  const tablist = document.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panel = document.getElementById('app-panel');
  const grid = document.getElementById('app-grid');
  const rows = document.getElementById('app-rows');

  const render = (key) => {
    const mod = MODULES[key] || MODULES.jie;
    grid.textContent = '';
    mod.tiles.forEach(([title, sub]) => {
      const tile = document.createElement('div');
      tile.className = 'app-tile';
      const strong = document.createElement('strong');
      strong.textContent = title;
      const small = document.createElement('small');
      small.textContent = sub;
      tile.appendChild(strong);
      tile.appendChild(small);
      grid.appendChild(tile);
    });
    rows.textContent = '';
    mod.rows.forEach(([text, value]) => {
      const row = document.createElement('div');
      row.className = 'app-row';
      const label = document.createElement('span');
      label.textContent = text;
      const valueEl = document.createElement('span');
      valueEl.textContent = value;
      row.appendChild(label);
      row.appendChild(valueEl);
      rows.appendChild(row);
    });
  };

  const selectTab = (tab, focus) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    render(tab.dataset.module);
    if (focus) tab.focus();
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab, false)));
  tablist.addEventListener('keydown', (event) => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    selectTab(tabs[next], true);
  });

  const pet = document.getElementById('hero-pet');
  const petButton = document.getElementById('hero-pet-button');
  const staticSrc = pet.getAttribute('src');
  const idleSrc = 'assets/pet-idle.gif';
  let petTimer = 0;
  petButton.addEventListener('click', () => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.clearTimeout(petTimer);
    pet.src = idleSrc;
    petTimer = window.setTimeout(() => {
      pet.src = staticSrc;
    }, 2800);
  });

  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    const warmIdle = () => {
      const img = new Image();
      img.src = idleSrc;
    };
    if ('requestIdleCallback' in window) window.requestIdleCallback(warmIdle, { timeout: 3000 });
    else window.addEventListener('load', () => window.setTimeout(warmIdle, 1500), { once: true });
  }

  render('jie');
})();
