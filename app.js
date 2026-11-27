/* ==========================================================================
   EPHEMERA // KINETIC & SENSORY OBJECT ATELIER
   Pure Vanilla JS Engine — Physics Canvas, SVG Artifact Renderer,
   Interactive Desk Studio, Web Audio Tactile Synth & Persistent Cart
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. CURATED ARTIFACT CATALOG
  // ------------------------------------------------------------------------
  const FINISHES = {
    brass: { name: 'Raw Brass', primary: '#D4A853', secondary: '#8E6B28', highlight: '#FFF1C9', accent: '#E84A27' },
    cobalt: { name: 'Anodized Cobalt', primary: '#2554EB', secondary: '#142D8A', highlight: '#B9CCFF', accent: '#FF6B4A' },
    obsidian: { name: 'Smoked Obsidian', primary: '#2B2B29', secondary: '#141413', highlight: '#767570', accent: '#E84A27' },
    terracotta: { name: 'Fired Terracotta', primary: '#D86744', secondary: '#8E381E', highlight: '#F8C6B4', accent: '#1E4DF0' },
    titanium: { name: 'Brushed Titanium', primary: '#B4B9C0', secondary: '#686E78', highlight: '#F4F7FA', accent: '#E84A27' },
    ceramic: { name: 'Alabaster Ceramic', primary: '#EAE4D7', secondary: '#B6AE9C', highlight: '#FFFFFF', accent: '#2D6A4F' }
  };

  const PRODUCTS = [
    {
      id: 'aurelia-gyro',
      name: 'Aurelia Gyro-Pendulum',
      category: 'kinetic',
      categoryLabel: 'Kinetic Physics',
      edition: 'ED. 04 // #01–250',
      price: 240,
      mass: 680,
      acoustic: '12 dB (Silent)',
      origin: 'Zürich, CH',
      stock: 11,
      tagline: 'Counterweighted dual-gimbal desk pendulum with 4-minute ceramic bearing spin.',
      description: 'Machined from solid billet stock and balanced on hybrid silicon-nitride bearings. A single finger impulse initiates hypnotic non-repeating orbital arcs across your desk.',
      finishes: ['brass', 'cobalt', 'obsidian'],
      shape: 'gyro'
    },
    {
      id: 'heliodon-prism',
      name: 'Heliodon Solar Prism',
      category: 'optics',
      categoryLabel: 'Solar & Optics',
      edition: 'ED. 04 // #01–180',
      price: 165,
      mass: 420,
      acoustic: '0 dB (Optical)',
      origin: 'Kyoto, JP',
      stock: 19,
      tagline: 'Hand-chamfered K9 crystal wedge mounted on an azimuth-calibrated base.',
      description: 'Captures low-angle morning and afternoon sunbeams to project crisp spectral arcs across notebooks and walls—functioning as a poetic analog clock.',
      finishes: ['cobalt', 'ceramic', 'brass'],
      shape: 'prism'
    },
    {
      id: 'koto-resonance',
      name: 'Koto 432Hz Desk Chime',
      category: 'acoustic',
      categoryLabel: 'Acoustic Brass',
      edition: 'ED. 04 // #01–150',
      price: 195,
      mass: 540,
      acoustic: '432 Hz Warm',
      origin: 'Takaoka, JP',
      stock: 8,
      tagline: 'Single-strike tuned resonance bar with walnut-tipped striker for focus transitions.',
      description: 'Cast using centuries-old Takaoka bronze techniques. One gentle tap marks the start or end of deep work sessions with an 18-second harmonic decay.',
      finishes: ['brass', 'terracotta', 'titanium'],
      shape: 'chime'
    },
    {
      id: 'tensegrity-monolith',
      name: 'Vektor Tensegrity Arch',
      category: 'kinetic',
      categoryLabel: 'Kinetic Physics',
      edition: 'ED. 04 // #01–200',
      price: 145,
      mass: 390,
      acoustic: '18 dB (Click)',
      origin: 'Berlin, DE',
      stock: 22,
      tagline: 'Floating geometric cantilevers suspended by micro-tensioned stainless filaments.',
      description: 'Defies visual intuition by holding its upper slab in mid-air purely through opposing cable tension. Gently springy to the touch during calls.',
      finishes: ['titanium', 'obsidian', 'cobalt'],
      shape: 'tensegrity'
    },
    {
      id: 'silica-biosphere',
      name: 'Vesper Micro-Biosphere',
      category: 'botanical',
      categoryLabel: 'Living Silica',
      edition: 'ED. 04 // #01–120',
      price: 210,
      mass: 890,
      acoustic: '0 dB (Living)',
      origin: 'Portland, US',
      stock: 6,
      tagline: 'Hand-blown borosilicate dome housing self-sustaining Kyoto cushion moss.',
      description: 'A sealed micro-climate ecosystem requiring misting only twice a year. Rests in a weighted chamfered collar that anchors visual calm beside monitors.',
      finishes: ['ceramic', 'terracotta', 'brass'],
      shape: 'biosphere'
    },
    {
      id: 'chronos-sandglass',
      name: 'Silt 25-Min Flow Timer',
      category: 'optics',
      categoryLabel: 'Solar & Optics',
      edition: 'ED. 04 // #01–300',
      price: 120,
      mass: 360,
      acoustic: '08 dB (Whisper)',
      origin: 'Milan, IT',
      stock: 27,
      tagline: 'Magnetic ferrous sand hourglass calibrated for 25-minute Pomodoro sprints.',
      description: 'Fine black iron filings cascade onto an embedded neodymium base, sculpting spontaneous crystalline stalagmites every time you flip the frame.',
      finishes: ['obsidian', 'brass', 'ceramic'],
      shape: 'hourglass'
    },
    {
      id: 'tactile-hexa-fidget',
      name: 'Hexa Magnetic Totem',
      category: 'kinetic',
      categoryLabel: 'Kinetic Physics',
      edition: 'ED. 04 // #01–400',
      price: 95,
      mass: 280,
      acoustic: '34 dB (Crisp)',
      origin: 'Basel, CH',
      stock: 31,
      tagline: 'Three stacked rare-earth detented rings engineered for thumb articulation.',
      description: 'Precision-knurled exterior meets 24 internal N52 neodymium poles, creating a gratifying mechanical snap with zero backlash.',
      finishes: ['titanium', 'brass', 'cobalt'],
      shape: 'totem'
    },
    {
      id: 'aeolus-horn',
      name: 'Aeolus Acoustic Amplifier',
      category: 'acoustic',
      categoryLabel: 'Acoustic Brass',
      edition: 'ED. 04 // #01–140',
      price: 175,
      mass: 710,
      acoustic: '+14 dB Passive',
      origin: 'Lisbon, PT',
      stock: 13,
      tagline: 'Zero-power spiral horn crafted from slip-cast ceramic & spun metal.',
      description: 'Dock your smartphone to naturally amplify acoustic vocals and ambient vinyl warmth through an exponential brass-lined acoustic horn.',
      finishes: ['terracotta', 'ceramic', 'obsidian'],
      shape: 'horn'
    }
  ];

  // ------------------------------------------------------------------------
  // 2. STATE & PERSISTENCE
  // ------------------------------------------------------------------------
  const STORAGE_KEYS = {
    cart: 'ephemera_cart_v1',
    wishlist: 'ephemera_wish_v1',
    studio: 'ephemera_studio_v1'
  };

  const state = {
    category: 'all',
    searchQuery: '',
    sortBy: 'featured',
    soundEnabled: false,
    selectedFinishes: Object.fromEntries(PRODUCTS.map(p => [p.id, p.finishes[0]])),
    cart: loadJSON(STORAGE_KEYS.cart, []),
    wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
    studioSlots: loadJSON(STORAGE_KEYS.studio, [null, null, null, null]),
    studioSurface: 'felt',
    promoCode: '',
    giftWrap: false,
    activeModalProductId: null,
    activeModalFinish: null
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
      localStorage.setItem(STORAGE_KEYS.studio, JSON.stringify(state.studioSlots));
    } catch {
      // Ignore storage quota issues
    }
  }

  // ------------------------------------------------------------------------
  // 3. TACTILE WEB AUDIO SYNTHESIZER (NO EXTERNAL FILES)
  // ------------------------------------------------------------------------
  let audioCtx = null;
  function playTone(type = 'click') {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'click') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (type === 'chime') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(432, now);
        osc.frequency.exponentialRampToValueAtTime(648, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.48);
      } else if (type === 'place') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(480, now + 0.09);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.17);
      }
    } catch {
      // Ignore audio errors
    }
  }

  // ------------------------------------------------------------------------
  // 4. DYNAMIC SVG SCULPTURE RENDERER (SHARP AT ANY RESOLUTION + LIVE FINISHES)
  // ------------------------------------------------------------------------
  function renderArtifactSVG(shape, finishKey = 'brass', uid = 'x') {
    const f = FINISHES[finishKey] || FINISHES.brass;
    const gId = `grad-${shape}-${finishKey}-${uid}`;

    const defs = `
      <defs>
        <linearGradient id="${gId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${f.highlight}"/>
          <stop offset="48%" stop-color="${f.primary}"/>
          <stop offset="100%" stop-color="${f.secondary}"/>
        </linearGradient>
        <radialGradient id="${gId}-rad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${f.highlight}"/>
          <stop offset="55%" stop-color="${f.primary}"/>
          <stop offset="100%" stop-color="${f.secondary}"/>
        </radialGradient>
      </defs>
    `;

    switch (shape) {
      case 'gyro':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <ellipse cx="100" cy="176" rx="48" ry="10" fill="rgba(20,20,19,0.12)"/>
          <path d="M62 174h76l-8-14H70l-8 14z" fill="url(#${gId})"/>
          <rect x="96" y="142" width="8" height="20" rx="2" fill="${f.secondary}"/>
          <circle cx="100" cy="88" r="56" stroke="url(#${gId})" stroke-width="8"/>
          <ellipse cx="100" cy="88" rx="42" ry="18" transform="rotate(-32 100 88)" stroke="url(#${gId})" stroke-width="6"/>
          <ellipse cx="100" cy="88" rx="42" ry="18" transform="rotate(32 100 88)" stroke="${f.accent}" stroke-width="3.5" stroke-dasharray="6 4"/>
          <circle cx="100" cy="88" r="14" fill="url(#${gId}-rad)"/>
        </svg>`;

      case 'prism':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <ellipse cx="100" cy="174" rx="52" ry="11" fill="rgba(20,20,19,0.1)"/>
          <rect x="52" y="156" width="96" height="16" rx="8" fill="url(#${gId})"/>
          <path d="M128 112L178 142" stroke="#E84A27" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
          <path d="M124 118L176 154" stroke="#1E4DF0" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
          <path d="M120 124L168 164" stroke="#2D6A4F" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
          <polygon points="100,26 146,156 54,156" fill="rgba(255,255,255,0.68)" stroke="url(#${gId})" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="100,26 146,156 104,156" fill="rgba(185,204,255,0.42)"/>
          <line x1="100" y1="26" x2="104" y2="156" stroke="#FFFFFF" stroke-width="2.5"/>
        </svg>`;

      case 'chime':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <ellipse cx="100" cy="172" rx="58" ry="11" fill="rgba(20,20,19,0.1)"/>
          <rect x="42" y="146" width="116" height="22" rx="6" fill="#2A2724"/>
          <rect x="34" y="110" width="132" height="18" rx="9" fill="url(#${gId})"/>
          <circle cx="62" cy="146" r="5" fill="${f.accent}"/>
          <circle cx="138" cy="146" r="5" fill="${f.accent}"/>
          <path d="M62 128v18M138 128v18" stroke="${f.secondary}" stroke-width="4"/>
          <path d="M58 62c22-18 62-18 84 0" stroke="${f.accent}" stroke-width="2.5" stroke-dasharray="4 5" stroke-linecap="round"/>
          <path d="M72 78c15-11 41-11 56 0" stroke="${f.primary}" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="145" y1="42" x2="105" y2="94" stroke="#4D4238" stroke-width="5" stroke-linecap="round"/>
          <circle cx="105" cy="94" r="9" fill="url(#${gId}-rad)"/>
        </svg>`;

      case 'tensegrity':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <rect x="46" y="156" width="108" height="14" rx="4" fill="url(#${gId})"/>
          <rect x="46" y="34" width="108" height="14" rx="4" fill="url(#${gId})"/>
          <path d="M58 48v108M142 48v108" stroke="#141413" stroke-width="1.6" stroke-dasharray="3 3"/>
          <path d="M100 156V86l-24-12" stroke="url(#${gId})" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M100 48v58l24 12" stroke="url(#${gId})" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="100" y1="86" x2="100" y2="106" stroke="${f.accent}" stroke-width="3"/>
          <circle cx="100" cy="96" r="5" fill="${f.accent}"/>
        </svg>`;

      case 'biosphere':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <ellipse cx="100" cy="175" rx="52" ry="10" fill="rgba(20,20,19,0.1)"/>
          <path d="M52 146h96l-8 24H60l-8-24z" fill="url(#${gId})"/>
          <path d="M56 146c0-42 18-108 44-108s44 66 44 108H56z" fill="rgba(255,255,255,0.62)" stroke="${f.secondary}" stroke-width="2.5"/>
          <path d="M62 145c6-18 18-24 30-18 10-16 32-12 44 18H62z" fill="#3D7A56"/>
          <circle cx="86" cy="126" r="14" fill="#4E9469"/>
          <circle cx="114" cy="130" r="12" fill="#2E6143"/>
          <path d="M74 66c-6 14-9 32-9 50" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
          <circle cx="100" cy="34" r="6" fill="url(#${gId}-rad)"/>
        </svg>`;

      case 'hourglass':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <rect x="52" y="26" width="96" height="12" rx="4" fill="url(#${gId})"/>
          <rect x="52" y="162" width="96" height="12" rx="4" fill="url(#${gId})"/>
          <line x1="62" y1="38" x2="62" y2="162" stroke="url(#${gId})" stroke-width="5"/>
          <line x1="138" y1="38" x2="138" y2="162" stroke="url(#${gId})" stroke-width="5"/>
          <path d="M74 38h52c0 34-22 46-26 62 4 16 26 28 26 62H74c0-34 22-46 26-62-4-16-26-28-26-62z" fill="rgba(255,255,255,0.65)" stroke="${f.secondary}" stroke-width="2"/>
          <path d="M84 56h32c-4 18-13 26-16 34-3-8-12-16-16-34z" fill="#232321"/>
          <path d="M79 162l21-28 21 28H79z" fill="#141413"/>
          <line x1="100" y1="98" x2="100" y2="138" stroke="#141413" stroke-width="2" stroke-dasharray="2 3"/>
        </svg>`;

      case 'totem':
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <ellipse cx="100" cy="176" rx="44" ry="9" fill="rgba(20,20,19,0.12)"/>
          <polygon points="100,116 146,136 146,162 100,178 54,162 54,136" fill="url(#${gId})"/>
          <polygon points="100,72 146,92 146,118 100,134 54,118 54,92" fill="url(#${gId})" transform="rotate(8 100 104)"/>
          <polygon points="100,28 146,48 146,74 100,90 54,74 54,48" fill="url(#${gId})" transform="rotate(-6 100 58)"/>
          <circle cx="100" cy="59" r="10" fill="${f.accent}"/>
        </svg>`;

      case 'horn':
      default:
        return `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <ellipse cx="100" cy="174" rx="54" ry="10" fill="rgba(20,20,19,0.12)"/>
          <path d="M54 166h92l-10-24H64l-10 24z" fill="#292724"/>
          <path d="M62 142c0-54 34-104 82-108v96c-28 0-46 12-56 12H62z" fill="url(#${gId})"/>
          <ellipse cx="144" cy="82" rx="18" ry="48" fill="${f.secondary}" stroke="url(#${gId})" stroke-width="5"/>
          <ellipse cx="144" cy="82" rx="9" ry="28" fill="#141413"/>
          <rect x="66" y="130" width="28" height="12" rx="3" fill="${f.accent}"/>
        </svg>`;
    }
  }

  // ------------------------------------------------------------------------
  // 5. HERO INTERACTIVE KINETIC CANVAS
  // ------------------------------------------------------------------------
  function initHeroCanvas() {
    const canvas = document.getElementById('heroKineticCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const speedInput = document.getElementById('simSpeed');
    const refractionInput = document.getElementById('simRefraction');

    let pointer = { x: 0.5, y: 0.45, active: false };
    let angle = 0;
    const trail = [];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    canvas.addEventListener('pointermove', e => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width;
      pointer.y = (e.clientY - rect.top) / rect.height;
      pointer.active = true;
    });

    canvas.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    window.addEventListener('resize', resize);
    resize();

    function draw() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w * 0.5;
      const cy = h * 0.48;
      const speed = parseFloat(speedInput?.value || '1');
      const rings = parseInt(refractionInput?.value || '3', 10);

      angle += 0.018 * speed;
      const pullX = pointer.active ? (pointer.x - 0.5) * 48 : Math.sin(angle * 0.6) * 14;
      const pullY = pointer.active ? (pointer.y - 0.5) * 34 : Math.cos(angle * 0.4) * 10;

      ctx.clearRect(0, 0, w, h);

      // Subtle architectural crosshairs
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.moveTo(24, cy);
      ctx.lineTo(w - 24, cy);
      ctx.stroke();

      // Base pedestal
      ctx.fillStyle = '#141413';
      ctx.beginPath();
      ctx.roundRect(cx - 54, h - 34, 108, 12, 6);
      ctx.fill();
      ctx.fillRect(cx - 4, cy + 56, 8, h - 34 - (cy + 56));

      // Orbiting refractive rings
      const baseR = Math.min(w, h) * 0.28;
      for (let i = 0; i < rings; i++) {
        const ratio = 1 - i * 0.16;
        const rx = baseR * ratio;
        const ry = rx * (0.42 + 0.35 * Math.abs(Math.sin(angle + i * 0.7)));
        const rot = angle * (i % 2 === 0 ? 1 : -0.8) + i * 0.55 + pullX * 0.012;

        ctx.save();
        ctx.translate(cx + pullX * (0.25 * (i + 1)), cy + pullY * (0.22 * (i + 1)));
        ctx.rotate(rot);

        const grad = ctx.createLinearGradient(-rx, -ry, rx, ry);
        grad.addColorStop(0, i === 0 ? '#D4A853' : '#1E4DF0');
        grad.addColorStop(0.5, '#FFF0C2');
        grad.addColorStop(1, i === 0 ? '#8E6B28' : '#E84A27');

        ctx.strokeStyle = grad;
        ctx.lineWidth = i === 0 ? 7 : 3.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Pendulum bob & spectral trail
      const bobX = cx + pullX * 0.9 + Math.cos(angle * 1.9) * baseR * 0.72;
      const bobY = cy + pullY * 0.9 + Math.sin(angle * 1.9) * baseR * 0.44;
      trail.push({ x: bobX, y: bobY });
      if (trail.length > 24) trail.shift();

      trail.forEach((pt, idx) => {
        const alpha = (idx / trail.length) * 0.35;
        ctx.fillStyle = `rgba(232, 74, 39, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2 + (idx / trail.length) * 4, 0, Math.PI * 2);
        ctx.fill();
      });

      // Central Brass Core
      const coreGrad = ctx.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, 18);
      coreGrad.addColorStop(0, '#FFF5D6');
      coreGrad.addColorStop(0.55, '#D4A853');
      coreGrad.addColorStop(1, '#7D5C1E');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fill();

      // Active Vermilion Satellite
      ctx.fillStyle = '#E84A27';
      ctx.beginPath();
      ctx.arc(bobX, bobY, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // ------------------------------------------------------------------------
  // 6. CATALOG RENDERING & FILTERING
  // ------------------------------------------------------------------------
  const productGrid = document.getElementById('productGrid');
  const filterStatus = document.getElementById('filterStatus');
  const filterSummaryText = document.getElementById('filterSummaryText');

  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter(p => {
      const catMatch = state.category === 'all' || p.category === state.category;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.finishes.some(fk => FINISHES[fk].name.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (state.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sortBy === 'mass-desc') list.sort((a, b) => b.mass - a.mass);

    return list;
  }

  function renderCatalog() {
    const items = getFilteredProducts();
    const hasFilter = state.category !== 'all' || state.searchQuery.trim() !== '';

    filterStatus.hidden = !hasFilter;
    if (hasFilter) {
      filterSummaryText.textContent = `Showing ${items.length} of ${PRODUCTS.length} objects${state.searchQuery ? ` matching "${state.searchQuery}"` : ''}`;
    }

    if (items.length === 0) {
      productGrid.innerHTML = `
        <div class="empty-catalog">
          <h3>No matching objects in Edition 04</h3>
          <p>Try clearing your search or switching sensory disciplines.</p>
          <button type="button" class="btn-secondary" id="emptyResetBtn">Show All 8 Objects</button>
        </div>`;
      document.getElementById('emptyResetBtn')?.addEventListener('click', resetFilters);
      return;
    }

    productGrid.innerHTML = items.map(p => {
      const activeFinish = state.selectedFinishes[p.id] || p.finishes[0];
      const wished = state.wishlist.includes(p.id);
      const swatches = p.finishes.map(fk => {
        const fin = FINISHES[fk];
        return `<button type="button" class="swatch-dot ${fk === activeFinish ? 'active' : ''}" data-product="${p.id}" data-finish="${fk}" style="background:${fin.primary}" title="${fin.name}" aria-label="Select ${fin.name}"></button>`;
      }).join('');

      return `
        <article class="product-card" data-id="${p.id}">
          <div class="card-visual" data-inspect="${p.id}">
            <div class="card-top-badges">
              <span class="edition-pill">${p.edition}</span>
              <button type="button" class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="Bookmark ${p.name}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 20.5s-7.5-4.7-9.5-9.1C1 8.1 3.1 4.5 6.8 4.5c2.1 0 3.9 1.1 5.2 2.8 1.3-1.7 3.1-2.8 5.2-2.8 3.7 0 5.8 3.6 4.3 6.9-2 4.4-9.5 9.1-9.5 9.1z"/>
                </svg>
              </button>
            </div>
            ${renderArtifactSVG(p.shape, activeFinish, p.id)}
          </div>

          <div class="card-meta-row">
            <span>${p.categoryLabel}</span>
            <span>${p.mass}g · ${p.acoustic}</span>
          </div>

          <h3 class="card-title">${p.name}</h3>
          <p class="card-tagline">${p.tagline}</p>

          <div class="swatch-row">
            <div class="swatch-dots">${swatches}</div>
            <span class="swatch-label">${FINISHES[activeFinish].name}</span>
          </div>

          <div class="card-footer">
            <span class="card-price">$${p.price}</span>
            <div class="card-actions">
              <button type="button" class="btn-card-inspect" data-inspect="${p.id}">Inspect</button>
              <button type="button" class="btn-card-add" data-add="${p.id}">+ Bag</button>
            </div>
          </div>
        </article>`;
    }).join('');
  }

  function resetFilters() {
    state.category = 'all';
    state.searchQuery = '';
    document.getElementById('catalogSearch').value = '';
    document.querySelectorAll('.discipline-card').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === 'all');
    });
    renderCatalog();
  }

  // Event delegation for catalog interactions
  productGrid.addEventListener('click', e => {
    const swatchBtn = e.target.closest('.swatch-dot');
    if (swatchBtn) {
      const { product, finish } = swatchBtn.dataset;
      state.selectedFinishes[product] = finish;
      playTone('click');
      renderCatalog();
      return;
    }

    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }

    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      const pid = addBtn.dataset.add;
      addToCart(pid, state.selectedFinishes[pid], '');
      return;
    }

    const inspectEl = e.target.closest('[data-inspect]');
    if (inspectEl) {
      openProductModal(inspectEl.dataset.inspect);
    }
  });

  // ------------------------------------------------------------------------
  // 7. ATELIER DOSSIER MODAL & CUSTOMIZER
  // ------------------------------------------------------------------------
  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const modalSvgHost = document.getElementById('modalSvgHost');
  const engravingInput = document.getElementById('engravingInput');
  const modalEngravePreview = document.getElementById('modalEngravePreview');
  const modalEngraveText = document.getElementById('modalEngraveText');

  function openProductModal(productId) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;

    playTone('chime');
    state.activeModalProductId = p.id;
    state.activeModalFinish = state.selectedFinishes[p.id] || p.finishes[0];

    document.getElementById('modalEditionTag').textContent = p.edition;
    document.getElementById('modalCategory').textContent = p.categoryLabel;
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalPrice').textContent = `$${p.price}`;
    document.getElementById('modalStock').textContent = `${p.stock} Left in Batch`;
    document.getElementById('modalDesc').textContent = p.description;

    document.getElementById('modalSpecs').innerHTML = `
      <div class="mini-spec"><span>MASS</span><strong>${p.mass} g</strong></div>
      <div class="mini-spec"><span>ACOUSTIC</span><strong>${p.acoustic}</strong></div>
      <div class="mini-spec"><span>ORIGIN</span><strong>${p.origin}</strong></div>
    `;

    engravingInput.value = '';
    modalEngravePreview.hidden = true;
    renderModalVisualAndFinishes(p);

    productModalBackdrop.hidden = false;
  }

  function renderModalVisualAndFinishes(p) {
    const fk = state.activeModalFinish;
    modalSvgHost.innerHTML = renderArtifactSVG(p.shape, fk, 'modal');
    document.getElementById('modalFinishName').textContent = FINISHES[fk].name;

    const pillsHost = document.getElementById('modalFinishPills');
    pillsHost.innerHTML = p.finishes.map(key => {
      const fin = FINISHES[key];
      return `
        <button type="button" class="finish-pill ${key === fk ? 'active' : ''}" data-modal-finish="${key}">
          <span class="finish-chip-dot" style="background:${fin.primary}"></span>
          <span>${fin.name}</span>
        </button>`;
    }).join('');
  }

  document.getElementById('modalFinishPills').addEventListener('click', e => {
    const btn = e.target.closest('[data-modal-finish]');
    if (!btn) return;
    const p = PRODUCTS.find(x => x.id === state.activeModalProductId);
    if (!p) return;
    state.activeModalFinish = btn.dataset.modalFinish;
    state.selectedFinishes[p.id] = state.activeModalFinish;
    playTone('click');
    renderModalVisualAndFinishes(p);
    renderCatalog();
  });

  engravingInput.addEventListener('input', () => {
    const val = engravingInput.value.trim().toUpperCase();
    modalEngravePreview.hidden = !val;
    modalEngraveText.textContent = val;
  });

  document.getElementById('modalAddToBagBtn').addEventListener('click', () => {
    if (!state.activeModalProductId) return;
    const engrave = engravingInput.value.trim().toUpperCase();
    addToCart(state.activeModalProductId, state.activeModalFinish, engrave);
    productModalBackdrop.hidden = true;
  });

  document.getElementById('modalSendToStudioBtn').addEventListener('click', () => {
    if (!state.activeModalProductId) return;
    placeInStudio(state.activeModalProductId, state.activeModalFinish);
    productModalBackdrop.hidden = true;
    document.getElementById('desk-studio').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('closeProductModal').addEventListener('click', () => {
    productModalBackdrop.hidden = true;
  });
  productModalBackdrop.addEventListener('click', e => {
    if (e.target === productModalBackdrop) productModalBackdrop.hidden = true;
  });

  // ------------------------------------------------------------------------
  // 8. INTERACTIVE SPATIAL DESK STUDIO
  // ------------------------------------------------------------------------
  const studioPalette = document.getElementById('studioPalette');
  const matSlots = document.getElementById('matSlots');
  const deskMat = document.getElementById('deskMat');

  function placeInStudio(productId, finishKey) {
    const emptyIdx = state.studioSlots.findIndex(slot => slot === null);
    if (emptyIdx === -1) {
      showToast('All 4 Desk Mat slots are filled. Remove one to swap.');
      return;
    }
    state.studioSlots[emptyIdx] = {
      id: productId,
      finish: finishKey || state.selectedFinishes[productId] || 'brass'
    };
    playTone('place');
    saveState();
    renderStudio();
    const p = PRODUCTS.find(x => x.id === productId);
    showToast(`Placed ${p.name} in Slot 0${emptyIdx + 1}`);
  }

  function renderStudio() {
    const occupiedIds = new Set(state.studioSlots.filter(Boolean).map(s => s.id));

    studioPalette.innerHTML = PRODUCTS.map(p => {
      const fin = state.selectedFinishes[p.id] || p.finishes[0];
      const isPlaced = occupiedIds.has(p.id);
      return `
        <button type="button" class="palette-item ${isPlaced ? 'placed' : ''}" data-place="${p.id}">
          <div class="palette-thumb">${renderArtifactSVG(p.shape, fin, `pal-${p.id}`)}</div>
          <div class="palette-info">
            <strong>${p.name}</strong>
            <span>$${p.price} · ${p.mass}g</span>
          </div>
          <span class="mono-tag">${isPlaced ? 'PLACED' : '+ ADD'}</span>
        </button>`;
    }).join('');

    matSlots.innerHTML = state.studioSlots.map((slot, idx) => {
      if (!slot) {
        return `
          <div class="mat-slot">
            <span class="slot-empty-hint">SLOT 0${idx + 1}<br/>Click artifact on left</span>
          </div>`;
      }
      const p = PRODUCTS.find(x => x.id === slot.id);
      return `
        <div class="mat-slot filled">
          <button type="button" class="slot-remove" data-remove-slot="${idx}" aria-label="Remove from slot ${idx + 1}">✕</button>
          ${renderArtifactSVG(p.shape, slot.finish, `slot-${idx}`)}
          <span class="slot-name">${p.name}</span>
          <span class="slot-meta">${FINISHES[slot.finish].name} · $${p.price}</span>
        </div>`;
    }).join('');

    // Calculate studio telemetry
    const placedItems = state.studioSlots.filter(Boolean).map(s => ({
      ...s,
      product: PRODUCTS.find(x => x.id === s.id)
    }));

    const count = placedItems.length;
    const totalMass = placedItems.reduce((sum, item) => sum + item.product.mass, 0);
    const uniqueCats = new Set(placedItems.map(item => item.product.category)).size;
    const harmony = count === 0 ? 0 : Math.min(100, 48 + uniqueCats * 13 + count * 4);
    const subtotal = placedItems.reduce((sum, item) => sum + item.product.price, 0);
    const discountRate = count >= 3 ? 0.15 : 0;
    const finalTotal = Math.round(subtotal * (1 - discountRate));

    document.getElementById('studioMass').textContent = `${totalMass} g`;
    document.getElementById('studioHarmony').textContent = `${harmony}%`;
    document.getElementById('studioDiscount').textContent = discountRate ? '15% OFF' : count > 0 ? 'Add ' + (3 - count) + ' more' : '0%';
    document.getElementById('studioCountLabel').textContent = `${count} of 4 slots occupied`;

    const origEl = document.getElementById('studioOriginalPrice');
    origEl.hidden = !(discountRate > 0);
    origEl.textContent = `$${subtotal}`;
    document.getElementById('studioFinalPrice').textContent = `$${finalTotal}`;
    document.getElementById('addStudioBundleBtn').disabled = count === 0;
  }

  studioPalette.addEventListener('click', e => {
    const btn = e.target.closest('[data-place]');
    if (!btn) return;
    placeInStudio(btn.dataset.place);
  });

  matSlots.addEventListener('click', e => {
    const rm = e.target.closest('[data-remove-slot]');
    if (!rm) return;
    const idx = parseInt(rm.dataset.removeSlot, 10);
    state.studioSlots[idx] = null;
    playTone('click');
    saveState();
    renderStudio();
  });

  document.getElementById('clearStudioBtn').addEventListener('click', () => {
    state.studioSlots = [null, null, null, null];
    playTone('click');
    saveState();
    renderStudio();
  });

  document.querySelectorAll('.mat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      deskMat.dataset.surface = btn.dataset.mat;
      playTone('click');
    });
  });

  document.getElementById('addStudioBundleBtn').addEventListener('click', () => {
    const placed = state.studioSlots.filter(Boolean);
    if (!placed.length) return;
    placed.forEach(item => addToCart(item.id, item.finish, 'STUDIO-SET', true));
    if (placed.length >= 3 && !state.promoCode) {
      state.promoCode = 'ATELIER15';
      document.getElementById('promoInput').value = 'ATELIER15';
      document.getElementById('promoFeedback').textContent = '15% Desk Studio Set Discount Applied!';
    }
    playTone('chime');
    renderCart();
    openDrawer('cart');
    showToast(`Added ${placed.length} curated objects to your Atelier Bag!`);
  });

  // ------------------------------------------------------------------------
  // 9. CART, WISHLIST & CHECKOUT LOGIC
  // ------------------------------------------------------------------------
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartDrawer = document.getElementById('cartDrawer');
  const wishlistDrawer = document.getElementById('wishlistDrawer');

  function addToCart(productId, finishKey, engraving = '', silent = false) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return;
    const fk = finishKey || p.finishes[0];
    const cleanEngrave = (engraving || '').trim().toUpperCase();

    const existing = state.cart.find(
      item => item.id === p.id && item.finish === fk && item.engraving === cleanEngrave
    );
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: p.id, finish: fk, engraving: cleanEngrave, qty: 1 });
    }

    saveState();
    renderCart();
    if (!silent) {
      playTone('chime');
      showToast(`Added ${p.name} (${FINISHES[fk].name}) to Bag`);
    }
  }

  function calculateCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find(x => x.id === item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

    const giftFee = state.cart.length > 0 && state.giftWrap ? 12 : 0;
    const hasStudioThree = state.cart.reduce((c, i) => c + i.qty, 0) >= 3;
    const promoValid = state.promoCode.toUpperCase() === 'ATELIER15';
    const discountRate = promoValid || hasStudioThree ? 0.15 : 0;
    const discount = Math.round(subtotal * discountRate);
    const shipping = subtotal === 0 || subtotal >= 180 ? 0 : 18;
    const grandTotal = Math.max(0, subtotal - discount + giftFee + shipping);

    return { subtotal, discount, discountRate, giftFee, shipping, grandTotal };
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cartCount').textContent = totalCount;

    const itemsHost = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');

    if (state.cart.length === 0) {
      itemsHost.innerHTML = `
        <div class="cart-empty">
          <p>Your Atelier Bag is empty.</p>
          <p class="mono-tag">Explore kinetic sculptures or curate a setup in the Desk Studio.</p>
        </div>`;
      footer.hidden = true;
    } else {
      footer.hidden = false;
      itemsHost.innerHTML = state.cart.map((item, idx) => {
        const p = PRODUCTS.find(x => x.id === item.id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <div class="cart-item-thumb">${renderArtifactSVG(p.shape, item.finish, `c-${idx}`)}</div>
            <div class="cart-item-info">
              <strong>${p.name}</strong>
              <span class="cart-item-variant">
                ${FINISHES[item.finish].name}${item.engraving ? ` · Etch: "${item.engraving}"` : ''}
              </span>
              <div class="cart-item-controls">
                <div class="qty-stepper">
                  <button type="button" data-qty="${idx}" data-delta="-1" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty="${idx}" data-delta="1" aria-label="Increase quantity">+</button>
                </div>
                <strong>$${p.price * item.qty}</strong>
              </div>
            </div>
          </div>`;
      }).join('');
    }

    const totals = calculateCartTotals();
    const shipThreshold = 180;
    const pct = Math.min(100, Math.round((totals.subtotal / shipThreshold) * 100));
    document.getElementById('shippingFill').style.width = `${pct}%`;
    document.getElementById('shippingText').textContent =
      totals.subtotal >= shipThreshold
        ? '✓ Complimentary Insured Courier Unlocked'
        : `Add $${shipThreshold - totals.subtotal} more for complimentary insured shipping`;

    document.getElementById('cartSubtotal').textContent = `$${totals.subtotal + totals.giftFee}`;
    const discRow = document.getElementById('cartDiscountRow');
    discRow.hidden = totals.discount === 0;
    document.getElementById('cartDiscountVal').textContent = `-$${totals.discount}`;
    document.getElementById('cartShipping').textContent = totals.shipping === 0 ? 'FREE' : `$${totals.shipping}`;
    document.getElementById('cartGrandTotal').textContent = `$${totals.grandTotal}`;
  }

  document.getElementById('cartItems').addEventListener('click', e => {
    const btn = e.target.closest('[data-qty]');
    if (!btn) return;
    const idx = parseInt(btn.dataset.qty, 10);
    const delta = parseInt(btn.dataset.delta, 10);
    if (!state.cart[idx]) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    playTone('click');
    saveState();
    renderCart();
  });

  document.getElementById('promoForm').addEventListener('submit', e => {
    e.preventDefault();
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    const feedback = document.getElementById('promoFeedback');
    if (code === 'ATELIER15') {
      state.promoCode = code;
      feedback.textContent = '✓ Code ATELIER15 applied — 15% off!';
      playTone('chime');
    } else {
      state.promoCode = '';
      feedback.textContent = 'Invalid code. Try ATELIER15 for 15% off.';
    }
    renderCart();
  });

  document.getElementById('giftWrapCheck').addEventListener('change', e => {
    state.giftWrap = e.target.checked;
    playTone('click');
    renderCart();
  });

  // Wishlist
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast('Bookmarked to Saved Archive');
    } else {
      state.wishlist.splice(idx, 1);
    }
    playTone('click');
    saveState();
    renderWishlist();
    renderCatalog();
  }

  function renderWishlist() {
    document.getElementById('wishlistCount').textContent = state.wishlist.length;
    const host = document.getElementById('wishlistItems');
    if (state.wishlist.length === 0) {
      host.innerHTML = `<div class="cart-empty"><p>No bookmarked objects yet.</p><p class="mono-tag">Tap the heart icon on any sculpture to save it here.</p></div>`;
      return;
    }
    host.innerHTML = state.wishlist.map(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return '';
      const fk = state.selectedFinishes[p.id] || p.finishes[0];
      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${renderArtifactSVG(p.shape, fk, `w-${p.id}`)}</div>
          <div class="cart-item-info">
            <strong>${p.name}</strong>
            <span class="cart-item-variant">$${p.price} · ${p.categoryLabel}</span>
            <div class="cart-item-controls">
              <button type="button" class="btn-card-add" data-wish-add="${p.id}">Move to Bag</button>
              <button type="button" class="text-link" data-wish-rm="${p.id}">Remove</button>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  document.getElementById('wishlistItems').addEventListener('click', e => {
    const addBtn = e.target.closest('[data-wish-add]');
    if (addBtn) {
      const pid = addBtn.dataset.wishAdd;
      addToCart(pid, state.selectedFinishes[pid]);
      return;
    }
    const rmBtn = e.target.closest('[data-wish-rm]');
    if (rmBtn) toggleWishlist(rmBtn.dataset.wishRm);
  });

  function openDrawer(which) {
    cartBackdrop.hidden = false;
    cartDrawer.hidden = which !== 'cart';
    wishlistDrawer.hidden = which !== 'wishlist';
    playTone('click');
  }

  function closeDrawers() {
    cartBackdrop.hidden = true;
    cartDrawer.hidden = true;
    wishlistDrawer.hidden = true;
  }

  document.getElementById('cartTrigger').addEventListener('click', () => openDrawer('cart'));
  document.getElementById('wishlistTrigger').addEventListener('click', () => openDrawer('wishlist'));
  document.getElementById('closeCartBtn').addEventListener('click', closeDrawers);
  document.getElementById('closeWishlistBtn').addEventListener('click', closeDrawers);
  cartBackdrop.addEventListener('click', closeDrawers);

  // Express Checkout Modal
  const checkoutBackdrop = document.getElementById('checkoutModalBackdrop');
  const checkoutFormState = document.getElementById('checkoutFormState');
  const checkoutSuccessState = document.getElementById('checkoutSuccessState');

  document.getElementById('openCheckoutBtn').addEventListener('click', () => {
    closeDrawers();
    const totals = calculateCartTotals();
    document.getElementById('checkoutFinalAmount').textContent = `$${totals.grandTotal}`;
    checkoutFormState.hidden = false;
    checkoutSuccessState.hidden = true;
    checkoutBackdrop.hidden = false;
  });

  document.getElementById('checkoutForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('chkName').value.trim();
    const email = document.getElementById('chkEmail').value.trim();
    const orderNum = `EPH-${Math.floor(100000 + Math.random() * 899999)}`;
    const serialLines = state.cart.map((item, i) => {
      const p = PRODUCTS.find(x => x.id === item.id);
      return `• ${item.qty}× ${p.name} [${FINISHES[item.finish].name}] — SERIAL #04-${112 + i * 7}`;
    }).join('<br/>');

    document.getElementById('orderConfirmDetails').textContent =
      `Thank you, ${name}. Dispatch dossier & tracking sent to ${email}.`;
    document.getElementById('serialTicket').innerHTML =
      `<strong>ORDER ${orderNum}</strong><br/>${serialLines}`;

    state.cart = [];
    state.promoCode = '';
    saveState();
    renderCart();
    playTone('chime');

    checkoutFormState.hidden = true;
    checkoutSuccessState.hidden = false;
  });

  document.getElementById('closeCheckoutModal').addEventListener('click', () => {
    checkoutBackdrop.hidden = true;
  });
  document.getElementById('finishOrderBtn').addEventListener('click', () => {
    checkoutBackdrop.hidden = true;
  });

  // ------------------------------------------------------------------------
  // 10. COMMAND PALETTE SEARCH (CTRL/CMD + K) & HEADER CONTROLS
  // ------------------------------------------------------------------------
  const searchModalBackdrop = document.getElementById('searchModalBackdrop');
  const paletteInput = document.getElementById('paletteInput');
  const paletteResults = document.getElementById('paletteResults');

  function openSearchPalette() {
    searchModalBackdrop.hidden = false;
    paletteInput.value = '';
    renderPaletteResults('');
    setTimeout(() => paletteInput.focus(), 20);
  }

  function renderPaletteResults(query) {
    const q = query.trim().toLowerCase();
    const matches = PRODUCTS.filter(
      p => !q || p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q)
    );
    paletteResults.innerHTML = matches.length
      ? matches.map(p => `
          <button type="button" class="palette-result-row" data-pal-inspect="${p.id}">
            <div class="palette-thumb">${renderArtifactSVG(p.shape, state.selectedFinishes[p.id], `srch-${p.id}`)}</div>
            <div style="flex:1">
              <strong>${p.name}</strong>
              <div class="mono-tag">${p.categoryLabel} · $${p.price}</div>
            </div>
            <span class="mono-tag">Inspect →</span>
          </button>`).join('')
      : `<div style="padding:1.2rem;text-align:center;color:var(--ink-muted)">No matching objects found.</div>`;
  }

  paletteInput.addEventListener('input', e => renderPaletteResults(e.target.value));
  paletteResults.addEventListener('click', e => {
    const row = e.target.closest('[data-pal-inspect]');
    if (!row) return;
    searchModalBackdrop.hidden = true;
    openProductModal(row.dataset.palInspect);
  });

  document.getElementById('searchTrigger').addEventListener('click', openSearchPalette);
  searchModalBackdrop.addEventListener('click', e => {
    if (e.target === searchModalBackdrop) searchModalBackdrop.hidden = true;
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchPalette();
    } else if (e.key === 'Escape') {
      searchModalBackdrop.hidden = true;
      productModalBackdrop.hidden = true;
      checkoutBackdrop.hidden = true;
      closeDrawers();
    }
  });

  // Sound toggle
  const soundToggle = document.getElementById('soundToggle');
  soundToggle.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggle.setAttribute('aria-pressed', String(state.soundEnabled));
    document.getElementById('soundLabel').textContent = state.soundEnabled ? 'Sound: On' : 'Sound: Off';
    if (state.soundEnabled) playTone('chime');
  });

  // Category discipline filters
  document.querySelectorAll('.discipline-card').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.discipline-card').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.category;
      playTone('click');
      renderCatalog();
    });
  });

  document.getElementById('catalogSearch').addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);
  document.getElementById('heroQuickInspect').addEventListener('click', () => openProductModal('aurelia-gyro'));

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Newsletter
  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    document.getElementById('newsletterMsg').textContent = `✓ Coordinates locked for ${email}.`;
    e.target.reset();
    playTone('chime');
  });

  // Toast helper
  function showToast(msg) {
    const host = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  // ------------------------------------------------------------------------
  // 11. INITIALIZE ATELIER
  // ------------------------------------------------------------------------
  initHeroCanvas();
  renderCatalog();
  renderStudio();
  renderCart();
  renderWishlist();
})();
