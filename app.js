/* =====================================================================
   KATHERINE M. TSAI — INTERACTIVE PORTFOLIO ENGINE
   Features:
   - Ambient reactive canvas
   - Bilingual EN / 繁中 toggle (default: 繁中)
   - Live Noky Habits bubble-pop demo w/ Web Audio chime + sparks
   - Live Meetable group availability heatmap simulator
   - Filterable real art gallery + keyboard-navigable Lightbox
   - Investor 1-page brief modal + click-to-copy email toast
   ===================================================================== */

(() => {
  'use strict';

  /* ---------- 1. Curated Real Artwork Archive (100% Genuine Files) ---------- */
  const ARTWORKS = [
    {
      id: 'tracking-angel',
      src: 'assets/art-tracking-angel.jpg',
      cat: 'fine',
      titleZh: 'Tracking Angel-1*',
      titleEn: 'Tracking Angel-1*',
      metaZh: '壓克力・Acrylic · 2026',
      metaEn: 'Acrylic · 2026',
      descZh: '結合 CAPTCHA「Select all images with Angel.」與監視器視角，將數位驗證邏輯轉譯為當代天使意象，展現強烈敘事張力與觀念辨識度。',
      descEn: 'Blends a surreal CAPTCHA prompt ("Select all images with Angel.") with CCTV feeds and classical acrylic portraiture.'
    },
    {
      id: 'summer-cat',
      src: 'assets/art-summer-cat.jpg',
      cat: 'digital',
      titleZh: '夏天與貓',
      titleEn: 'Summer & Cat',
      metaZh: '數位插畫・Digital · 2026',
      metaEn: 'Digital Illustration · 2026',
      descZh: '明亮通透的夏日海岸光影與浮空貓咪，展現兼具商業親和力與個人辨識度的角色繪畫功力。',
      descEn: 'Sun-drenched coastal light and a floating tabby cat — commercial warmth paired with unmistakable character polish.'
    },
    {
      id: 'commission',
      src: 'assets/art-commission.jpg',
      cat: 'digital',
      titleZh: '委託作品 — 緋紅王座',
      titleEn: 'Commission — Crimson Throne',
      metaZh: '商業委託・Digital · 2026',
      metaEn: 'Commissioned Digital Art · 2026',
      descZh: '高完成度角色委託作品，運用細緻冷暖光對比與哥德視覺張力，呈現可商業變現的插畫品質。',
      descEn: 'High-finish commissioned portrait balancing cool velvet greens with dramatic crimson ornament.'
    },
    {
      id: 'saint',
      src: 'assets/art-saint.jpg',
      cat: 'fine',
      titleZh: 'Saint',
      titleEn: 'Saint',
      metaZh: '壓克力・Acrylic · 2025',
      metaEn: 'Acrylic · 2025',
      descZh: '山巒背景與凝視感雙眼符號交疊的蘋果意象，探索神聖性與世俗慾望之間的微妙邊界。',
      descEn: 'Symbolic acrylic portrait juxtaposing snowy twilight peaks with a gilded crown and central apple motif.'
    },
    {
      id: 'ribcage',
      src: 'assets/art-ribcage.jpg',
      cat: 'fine',
      titleZh: '複合媒材浮雕 — 鏡中翼',
      titleEn: 'Mixed-Media Relief — Mirror Wings',
      metaZh: '立體複合媒材・Mixed Media',
      metaEn: 'Sculptural Mixed Media',
      descZh: '以鏡面、肋骨浮雕與符號銘刻構築的立體作品，觀者在注視鏡面的同時也成為天使羽翼的一部分。',
      descEn: 'Sculptural relief framing a recessed mirror etched with wings — turning every viewer into part of the piece.'
    },
    {
      id: 'moonrise',
      src: 'assets/art-moonrise.jpg',
      cat: 'digital',
      titleZh: '月出 Moonrise',
      titleEn: 'Moonrise',
      metaZh: '委託數位插畫・Commission',
      metaEn: 'Commissioned Digital Work',
      descZh: '宇宙鯨魚、土星環與靜謐星空交織的夢幻敘事場景，呈現極具商品與繪本延展性的世界觀。',
      descEn: 'A cosmic quiet of ringed planets, drifting whales, and moonlight — built for print and storytelling IP.'
    },
    {
      id: 'witch',
      src: 'assets/art-witch.jpg',
      cat: 'digital',
      titleZh: '女巫',
      titleEn: 'Witch',
      metaZh: '數位插畫・Digital · 2026',
      metaEn: 'Digital Illustration · 2026',
      descZh: '逆光紫霧中的白鴿與魔女角色，展現細膩色彩層次與高人氣社群風格。',
      descEn: 'Backlit violet atmosphere with doves in motion and luminous cel-meets-painterly rendering.'
    },
    {
      id: 'skate-deck',
      src: 'assets/art-skate-deck.jpg',
      cat: 'exp',
      titleZh: '宇宙大爆炸 蛇ㄇ？！（滑板原作）',
      titleEn: 'Hand-Painted Skate Deck — KAT & ENO',
      metaZh: '滑行維度展品・Acrylic on Deck · 2026',
      metaEn: 'Sliding Dimension Showpiece · 2026',
      descZh: '於《滑行維度》聯展實地展出的親繪滑板，融合「CATS LIFE MATTER」、街頭塗鴉與幽默角色符號。',
      descEn: 'Physical acrylic-on-deck centerpiece exhibited at NTUE Sliding Dimension, mixing street graphics and playful lore.'
    },
    {
      id: 'sift',
      src: 'assets/art-sift.jpg',
      cat: 'exp',
      titleZh: 'Sift — 故障視覺實驗',
      titleEn: 'Sift — Glitch Visual Study',
      metaZh: '數位實驗・Experimental Digital',
      metaEn: 'Experimental Digital Art',
      descZh: '拆解人眼與色彩雜訊訊號的前衛視覺實驗，探索數位時代「凝視」與失真。',
      descEn: 'Avant-garde glitch distortion dissecting gaze, color noise, and digital perception.'
    },
    {
      id: 'butterfly-3d',
      src: 'assets/art-butterfly-3d.jpg',
      cat: 'exp',
      titleZh: '蝶蝶不休',
      titleEn: 'Butterfly Chatter (3D)',
      metaZh: 'SculptGL 3D 雕刻・2026',
      metaEn: 'SculptGL 3D Sculpt · 2026',
      descZh: '誇張透視與甜酷 Y2K 蝶翼角色的 3D 數位雕刻，展現跨媒材造型能力。',
      descEn: 'Playful Y2K character sculpted digitally in SculptGL with iridescent butterfly wings.'
    },
    {
      id: 'ink-dream',
      src: 'assets/slide-ink-dream.jpg',
      cat: 'fine',
      titleZh: '《自畫》水墨 / 《夢境》粉彩',
      titleEn: 'Self-Portrait (Ink) & Dream (Pastel)',
      metaZh: '水墨 2023・粉彩 2025',
      metaEn: 'Ink Wash 2023 · Pastel 2025',
      descZh: '橫跨傳統東方水墨與粉彩超現實敘事的代表作，呈現紮實基本功與強烈個人情緒語彙。',
      descEn: 'Traditional ink wash mastery alongside a surreal nocturnal pastel dreamscape.'
    },
    {
      id: 'cobalt-girl',
      src: 'assets/art-cobalt-girl.jpg',
      cat: 'digital',
      titleZh: '女孩',
      titleEn: 'Girl in Cobalt',
      metaZh: '數位插畫・Digital · 2025',
      metaEn: 'Digital Portrait · 2025',
      descZh: '高飽和克萊因藍背景襯托冷靜細膩的臉部光影，極具封面與頭像辨識度。',
      descEn: 'Stark electric cobalt framing delicate skin rendering — crisp editorial punch.'
    },
    {
      id: 'touch-collage',
      src: 'assets/slide-touch-collage.jpg',
      cat: 'fine',
      titleZh: '《Touch》 / 《切片》拼貼',
      titleEn: 'Touch (Digital) & Slice (Collage)',
      metaZh: '數位・手撕拼貼 · 2026',
      metaEn: 'Digital & Mixed Collage · 2026',
      descZh: '科幻舷窗的隔絕觸碰與實體雜誌解構拼貼，展現概念轉譯能力。',
      descEn: 'Sci-fi longing paired with physical sculptural collage experimentation.'
    },
    {
      id: 'digital-grid',
      src: 'assets/slide-digital-grid.jpg',
      cat: 'digital',
      titleZh: '數位角色系列',
      titleEn: 'Character Series — Pink, Dancing, Dreaming, Night',
      metaZh: '數位插畫合集 · 2025',
      metaEn: 'Digital Illustration Series · 2025',
      descZh: '四張風格鮮明的人物構圖，橫跨流行霓虹、清新日光與靜謐夜景。',
      descEn: 'Four high-impact studies spanning neon pop energy, sunlit motion, and nocturnal mood.'
    },
    {
      id: 'digital-portraits',
      src: 'assets/slide-digital-portraits.jpg',
      cat: 'digital',
      titleZh: '《JULIA》・《Me of course》・《迷因》',
      titleEn: 'JULIA · Me of Course · Meme Study',
      metaZh: '數位插畫合集 · 2025',
      metaEn: 'Digital Works · 2025',
      descZh: '融入時尚排版、三人超現實鏡像與幽默迷因繪畫，反映當代 Z 世代視覺語境。',
      descEn: 'Editorial styling, surreal triptych self-portraiture, and witty meme painting.'
    },
    {
      id: 'sketch',
      src: 'assets/slide-sketch.jpg',
      cat: 'design',
      titleZh: '古典素描基本功',
      titleEn: 'Academic Charcoal & Graphite Studies',
      metaZh: '素描・Sketch · 2023',
      metaEn: 'Sketch Studies · 2023',
      descZh: '石膏像、縫紉機與植物松果靜物，奠定光影結構與空間觀察的十年功底。',
      descEn: 'Classical plaster cast, vintage sewing machine, and botanical still-life precision.'
    },
    {
      id: 'watercolor',
      src: 'assets/slide-watercolor.jpg',
      cat: 'design',
      titleZh: '水彩靜物研究',
      titleEn: 'Watercolor Still Life Studies',
      metaZh: '水彩・Watercolor · 2022–2023',
      metaEn: 'Watercolor · 2022–2023',
      descZh: '曾三度於花蓮女中校內美展拿下第一名（水彩×2、水墨×1），展現通透層疊的水份掌控。',
      descEn: 'Luminous wet-on-wet studies from a period earning 3× 1st place in school art contests.'
    },
    {
      id: 'hiphop',
      src: 'assets/design-hiphop.jpg',
      cat: 'design',
      titleZh: '東嘻合併 HIP-HOP 視覺設計',
      titleEn: 'East Hip-Hop Event Visuals',
      metaZh: '活動主視覺・Banner · 2023',
      metaEn: 'Event Graphics & Banner · 2023',
      descZh: '以復古卡帶牆與霓虹螢光構成強烈次文化視覺語言。',
      descEn: 'Cassette-tape collage layered with bold neon wordmarks for live hip-hop culture.'
    },
    {
      id: 'midnight-2',
      src: 'assets/film-midnight-2.jpg',
      cat: 'exp',
      titleZh: '《Midnight Platform》片尾與劇照',
      titleEn: 'Midnight Platform — Credits & Frame',
      metaZh: 'Blender 3D 動畫 · 2026',
      metaEn: 'Blender 3D Short · 2026',
      descZh: '獨立完成建模、材質、光影、角色動畫與電影字卡剪輯。',
      descEn: 'Solo-created 3D film stills and closing credits inside Blender.'
    },
    {
      id: 'cheese',
      src: 'assets/art-cheese.jpg',
      cat: 'digital',
      titleZh: 'Say Cheese',
      titleEn: 'Say Cheese',
      metaZh: '生活速寫插畫・Katherine',
      metaEn: 'Playful Editorial Sketch',
      descZh: '充滿生活幽默與可愛互動感的雙人插畫，呼應 Noky 與貼圖創作的日常溫度。',
      descEn: 'Warm, witty character storytelling echoing the approachable spirit of her apps and stickers.'
    }
  ];

  /* ---------- 2. Language State ---------- */
  let lang = localStorage.getItem('kmt_lang') || 'zh';

  function applyLang(next) {
    lang = next;
    localStorage.setItem('kmt_lang', lang);
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';

    document.querySelectorAll('.lang-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.l === lang);
    });

    document.querySelectorAll('[data-zh][data-en]').forEach(el => {
      el.innerHTML = el.getAttribute(lang === 'zh' ? 'data-zh' : 'data-en');
    });

    renderGallery(currentFilter);
    updateBubbleStatus();
    updateMeetBest();
  }

  document.getElementById('langToggle').addEventListener('click', () => {
    applyLang(lang === 'zh' ? 'en' : 'zh');
  });

  /* ---------- 3. Sticky Nav & Mobile Drawer ---------- */
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 36);
  }, { passive: true });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  mobileBtn.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    drawer.setAttribute('aria-hidden', String(!open));
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }));

  /* ---------- 4. Scroll Reveal & Animated Count-Up ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        const counter = entry.target.querySelector('[data-count]');
        if (counter && !counter.dataset.done) {
          counter.dataset.done = '1';
          animateCount(counter);
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  function animateCount(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1200;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = val.toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 5. Ambient Interactive Canvas ---------- */
  const canvas = document.getElementById('ambient-canvas');
  const ctx = canvas.getContext('2d');
  let cw = 0, ch = 0, mx = 0.5, my = 0.35;
  const dots = [];

  function resizeCanvas() {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  for (let i = 0; i < 42; i++) {
    dots.push({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      pink: i % 3 === 0
    });
  }

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX / (cw || 1);
    my = e.clientY / (ch || 1);
  }, { passive: true });

  function drawAmbient() {
    ctx.clearRect(0, 0, cw, ch);

    // Subtle cursor aura
    const gx = mx * cw, gy = my * ch;
    const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, 320);
    grad.addColorStop(0, 'rgba(255, 77, 158, 0.09)');
    grad.addColorStop(1, 'rgba(255, 77, 158, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0) d.x = 1; if (d.x > 1) d.x = 0;
      if (d.y < 0) d.y = 1; if (d.y > 1) d.y = 0;
      ctx.beginPath();
      ctx.arc(d.x * cw, d.y * ch, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.pink ? 'rgba(255, 130, 190, 0.35)' : 'rgba(255, 255, 255, 0.16)';
      ctx.fill();
    }
    requestAnimationFrame(drawAmbient);
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    drawAmbient();
  }

  /* ---------- 6. Subtle 3D Tilt Cards ---------- */
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${py * -8}deg) rotateY(${px * 10}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  /* ---------- 7. Noky Habits Live Bubble-Pop Demo ---------- */
  const bubbleArena = document.getElementById('bubbleArena');
  const bubbles = Array.from(bubbleArena.querySelectorAll('.habit-bubble'));
  const bubbleStatus = document.getElementById('bubbleStatus');
  const bubbleProgress = document.getElementById('bubbleProgress');
  const bubbleComplete = document.getElementById('bubbleComplete');
  const resetBubblesBtn = document.getElementById('resetBubbles');
  let poppedCount = 0;
  let audioCtx = null;

  function playPopSound(pitch = 520) {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.9, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(); osc.stop(audioCtx.currentTime + 0.15);
    } catch (_) { /* ignore audio errors */ }
  }

  function spawnSparks(x, y) {
    const colors = ['#ff4d9e', '#43d9ff', '#ffce6b', '#ffffff', '#38e59c'];
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('span');
      s.className = 'pop-spark';
      const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.25;
      const dist = 36 + Math.random() * 44;
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.background = colors[i % colors.length];
      s.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      bubbleArena.appendChild(s);
      setTimeout(() => s.remove(), 600);
    }
  }

  function updateBubbleStatus() {
    bubbleStatus.textContent = lang === 'zh'
      ? `今日進度：${poppedCount} / ${bubbles.length}`
      : `Today: ${poppedCount} / ${bubbles.length}`;
    bubbleProgress.style.width = `${(poppedCount / bubbles.length) * 100}%`;
    bubbleComplete.hidden = poppedCount < bubbles.length;
  }

  bubbles.forEach((b, idx) => {
    b.addEventListener('click', () => {
      if (b.classList.contains('popped')) return;
      const rect = b.getBoundingClientRect();
      const arenaRect = bubbleArena.getBoundingClientRect();
      spawnSparks(rect.left - arenaRect.left + rect.width / 2, rect.top - arenaRect.top + rect.height / 2);
      playPopSound(440 + idx * 65);
      b.classList.add('popped');
      poppedCount++;
      updateBubbleStatus();
    });
  });

  resetBubblesBtn.addEventListener('click', () => {
    poppedCount = 0;
    bubbles.forEach(b => b.classList.remove('popped'));
    updateBubbleStatus();
  });

  /* ---------- 8. Meetable Interactive Availability Heatmap ---------- */
  const meetGrid = document.getElementById('meetGrid');
  const meetBestSlot = document.getElementById('meetBestSlot');
  const daysZh = ['週一', '週二', '週三', '週四', '週五'];
  const daysEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const hours = ['10:00', '11:00', '13:00', '14:00', '15:00'];

  // Pre-seeded availability of Ino, Dylan, Katherine (0..3)
  const baseCounts = [
    [1, 2, 1, 0, 2],
    [2, 1, 3, 1, 2],
    [1, 2, 2, 2, 1],
    [0, 3, 3, 2, 1],
    [2, 1, 2, 1, 3]
  ];
  const youGrid = hours.map(() => [false, false, false, false, false]);
  youGrid[3][2] = true; // default pick Wed 14:00

  function renderMeetGrid() {
    const days = lang === 'zh' ? daysZh : daysEn;
    meetGrid.innerHTML = '<div></div>' + days.map(d => `<div class="mg-head">${d}</div>`).join('');
    hours.forEach((hr, r) => {
      const timeEl = document.createElement('div');
      timeEl.className = 'mg-time';
      timeEl.textContent = hr;
      meetGrid.appendChild(timeEl);
      days.forEach((_, c) => {
        const count = baseCounts[r][c] + (youGrid[r][c] ? 1 : 0);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mg-cell h${count} ${youGrid[r][c] ? 'you-on' : ''}`;
        btn.setAttribute('aria-label', `${days[c]} ${hr} (${count}/4)`);
        btn.addEventListener('click', () => {
          youGrid[r][c] = !youGrid[r][c];
          renderMeetGrid();
          updateMeetBest();
        });
        meetGrid.appendChild(btn);
      });
    });
  }

  function updateMeetBest() {
    const days = lang === 'zh' ? daysZh : daysEn;
    let best = { count: -1, r: 0, c: 0 };
    hours.forEach((_, r) => {
      days.forEach((__, c) => {
        const cnt = baseCounts[r][c] + (youGrid[r][c] ? 1 : 0);
        if (cnt > best.count) best = { count: cnt, r, c };
      });
    });
    renderMeetGrid();
    meetBestSlot.textContent = lang === 'zh'
      ? `最佳時段：${days[best.c]} ${hours[best.r]} (${best.count}/4 人)`
      : `Best slot: ${days[best.c]} ${hours[best.r]} (${best.count}/4)`;
  }

  /* ---------- 9. Filterable Gallery Rendering ---------- */
  const galleryGrid = document.getElementById('galleryGrid');
  let currentFilter = 'all';

  function renderGallery(filter) {
    currentFilter = filter;
    galleryGrid.innerHTML = '';
    ARTWORKS.forEach((item, idx) => {
      if (filter !== 'all' && item.cat !== filter) return;
      const fig = document.createElement('figure');
      fig.className = 'art-item';
      fig.tabIndex = 0;
      fig.setAttribute('role', 'button');
      fig.innerHTML = `
        <img src="${item.src}" alt="${lang === 'zh' ? item.titleZh : item.titleEn}" loading="lazy">
        <figcaption class="art-overlay">
          <small>${lang === 'zh' ? item.metaZh : item.metaEn}</small>
          <strong>${lang === 'zh' ? item.titleZh : item.titleEn}</strong>
          <span>${lang === 'zh' ? '點擊放大檢視 ↗' : 'Click to expand ↗'}</span>
        </figcaption>
      `;
      const open = () => openLightboxByIndex(idx);
      fig.addEventListener('click', open);
      fig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
      galleryGrid.appendChild(fig);
    });
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  /* ---------- 10. Full-Screen Lightbox ---------- */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbMeta = document.getElementById('lbMeta');
  const lbDesc = document.getElementById('lbDesc');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let activeLbIdx = -1;

  function openLightboxByIndex(idx) {
    activeLbIdx = idx;
    const item = ARTWORKS[idx];
    lbImg.src = item.src;
    lbImg.alt = lang === 'zh' ? item.titleZh : item.titleEn;
    lbTitle.textContent = lang === 'zh' ? item.titleZh : item.titleEn;
    lbMeta.textContent = lang === 'zh' ? item.metaZh : item.metaEn;
    lbDesc.textContent = lang === 'zh' ? item.descZh : item.descEn;
    lbPrev.style.display = 'grid';
    lbNext.style.display = 'grid';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openCustomLightbox(src, title, meta, desc) {
    activeLbIdx = -1;
    lbImg.src = src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    lbMeta.textContent = meta || '';
    lbDesc.textContent = desc || '';
    lbPrev.style.display = 'none';
    lbNext.style.display = 'none';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(dir) {
    if (activeLbIdx < 0) return;
    activeLbIdx = (activeLbIdx + dir + ARTWORKS.length) % ARTWORKS.length;
    openLightboxByIndex(activeLbIdx);
  }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));

  // Delegate all inline lightbox triggers
  document.addEventListener('click', (e) => {
    const idTrigger = e.target.closest('[data-lightbox-id]');
    if (idTrigger) {
      const idx = ARTWORKS.findIndex(a => a.id === idTrigger.dataset.lightboxId);
      if (idx >= 0) { openLightboxByIndex(idx); return; }
    }
    const customTrigger = e.target.closest('[data-lightbox-src]');
    if (customTrigger) {
      e.stopPropagation();
      openCustomLightbox(
        customTrigger.dataset.lightboxSrc,
        customTrigger.dataset.lightboxTitle,
        customTrigger.dataset.lightboxMeta,
        customTrigger.dataset.lightboxDesc
      );
    }
  });

  document.getElementById('heroMainCard').addEventListener('click', () => {
    openCustomLightbox(
      'assets/noky-screens.jpg',
      'Noky Habits — App Store Preview & Monetization UI',
      'Co-founder · UI/UX · Figma 2026',
      lang === 'zh'
        ? '由蔡牧蓉設計之完整 App Store 展示圖與付費解鎖流程：泡泡打卡、好友清單與一次性買斷 ($4.99 Lifetime)。'
        : 'Complete App Store preview suite designed by Katherine M. Tsai: bubble check-ins, shared friends, and $4.99 Lifetime unlock.'
    );
  });

  /* ---------- 11. Investor Brief Modal ---------- */
  const briefModal = document.getElementById('briefModal');
  function openBrief() {
    briefModal.classList.add('open');
    briefModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeBrief() {
    briefModal.classList.remove('open');
    briefModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  ['openBriefBtn', 'heroBriefBtn', 'footerBriefBtn'].forEach(id => {
    document.getElementById(id).addEventListener('click', openBrief);
  });
  document.getElementById('briefClose').addEventListener('click', closeBrief);
  document.getElementById('briefBackdrop').addEventListener('click', closeBrief);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLightbox(); closeBrief(); }
    if (lb.classList.contains('open')) {
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    }
  });

  /* ---------- 12. Copy Email + Toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }
  function copyEmail() {
    const email = 'vannisatsai@gmail.com';
    navigator.clipboard?.writeText(email).catch(() => {});
    showToast(lang === 'zh' ? `已複製信箱：${email}` : `Copied email: ${email}`);
  }
  document.getElementById('copyEmailBtn').addEventListener('click', copyEmail);
  document.getElementById('briefCopyBtn').addEventListener('click', copyEmail);

  /* ---------- Boot ---------- */
  applyLang(lang);
})();
