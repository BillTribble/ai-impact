(function () {
  'use strict';

  /* -------------------------------------------------------------------------
     1. Canonical 3-State Theme Switcher (Auto -> Dark -> Light)
     ------------------------------------------------------------------------- */
  let themeMode = 'auto';
  try {
    themeMode = localStorage.getItem('ai_impact_theme_mode') || 'auto';
  } catch (_) {
    themeMode = 'auto';
  }
  const mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function resolveTheme() {
    if (themeMode === 'dark') return 'dark';
    if (themeMode === 'light') return 'light';
    return (mql && mql.matches) ? 'dark' : 'light';
  }

  function applyTheme() {
    const active = resolveTheme();
    if (active === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.setAttribute('data-theme-mode', themeMode);

    const icon = document.getElementById('theme-toggle-icon');
    const btn = document.getElementById('theme-toggle-btn');
    if (!icon || !btn) return;
    btn.setAttribute('data-theme-mode', themeMode);

    if (themeMode === 'auto') {
      icon.textContent = 'brightness_auto';
      btn.title = 'Theme: Auto (system)';
      btn.setAttribute('aria-label', 'Theme: Auto (system)');
    } else if (themeMode === 'dark') {
      icon.textContent = 'dark_mode';
      btn.title = 'Theme: Dark';
      btn.setAttribute('aria-label', 'Theme: Dark');
    } else {
      icon.textContent = 'light_mode';
      btn.title = 'Theme: Light';
      btn.setAttribute('aria-label', 'Theme: Light');
    }
  }

  function cycleTheme() {
    if (themeMode === 'auto') themeMode = 'dark';
    else if (themeMode === 'dark') themeMode = 'light';
    else themeMode = 'auto';

    try { localStorage.setItem('ai_impact_theme_mode', themeMode); } catch (_) {}
    applyTheme();
  }

  if (mql) {
    if (mql.addEventListener) {
      mql.addEventListener('change', function () {
        if (themeMode === 'auto') applyTheme();
      });
    } else if (mql.addListener) {
      mql.addListener(function () {
        if (themeMode === 'auto') applyTheme();
      });
    }
  }

  applyTheme();
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', cycleTheme);

  /* -------------------------------------------------------------------------
     2. Verified Primary-Source Datasets (Public Research Only)
     ------------------------------------------------------------------------- */
  const ENERGY_SECTORS = [
    {
      name: 'Transport (all modes)',
      energyTwh: 33889,
      energyEj: '122 EJ',
      energyShare: '27.4%',
      co2Gt: 8.21,
      co2Share: '21.8%',
      elecShare: 2.0,
      elecLabel: '~2% (94% oil)',
      ratioDc: '82× all DCs',
      tone: 'tone-transport',
      source: 'IEA World Energy Outlook 2024 (Tables A.2a & A.4a)'
    },
    {
      name: 'Road transport (cars & trucks)',
      subrow: true,
      energyTwh: 25556,
      energyEj: '92 EJ',
      energyShare: '20.7%',
      co2Gt: 6.14,
      co2Share: '16.3%',
      elecShare: null,
      ratioDc: '62× all DCs',
      tone: 'tone-transport-sub',
      source: 'IEA WEO 2024 (Cars 47 EJ; Heavy trucks 28 EJ)'
    },
    {
      name: 'Aviation',
      subrow: true,
      energyTwh: 3611,
      energyEj: '13 EJ',
      energyShare: '2.9%',
      co2Gt: 0.94,
      co2Share: '2.5%',
      elecShare: null,
      ratioDc: '8.7× all DCs',
      tone: 'tone-transport-sub',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'Shipping',
      subrow: true,
      energyTwh: 3056,
      energyEj: '11 EJ',
      energyShare: '2.5%',
      co2Gt: 0.86,
      co2Share: '2.3%',
      elecShare: null,
      ratioDc: '7.4× all DCs',
      tone: 'tone-transport-sub',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'Residential buildings',
      energyTwh: 23889,
      energyEj: '86 EJ',
      energyShare: '19.3%',
      co2Gt: 1.90,
      co2Share: '5.0% direct',
      elecShare: 27.0,
      elecLabel: '~27% global elec',
      ratioDc: '58× all DCs',
      tone: 'tone-industry',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'Chemicals & petrochemicals',
      energyTwh: 13889,
      energyEj: '50 EJ',
      energyShare: '11.2%',
      co2Gt: 1.34,
      co2Share: '3.6%',
      elecShare: null,
      ratioDc: '33× all DCs',
      tone: 'tone-industry',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'Iron & steel',
      energyTwh: 10278,
      energyEj: '37 EJ',
      energyShare: '8.3%',
      co2Gt: 2.80,
      co2Share: '7.4%',
      elecShare: null,
      ratioDc: '25× all DCs',
      tone: 'tone-industry',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'Cement',
      energyTwh: 3333,
      energyEj: '12 EJ',
      energyShare: '2.7%',
      co2Gt: 2.36,
      co2Share: '6.2%',
      elecShare: null,
      ratioDc: '8.0× all DCs',
      tone: 'tone-industry',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'Aluminium',
      energyTwh: 1944,
      energyEj: '7 EJ',
      energyShare: '1.6%',
      co2Gt: 0.25,
      co2Share: '0.7% direct',
      elecShare: 3.0,
      elecLabel: '~3% global elec',
      ratioDc: '4.7× all DCs',
      tone: 'tone-industry',
      source: 'IEA World Energy Outlook 2024'
    },
    {
      name: 'All data centres (2024)',
      highlight: true,
      energyTwh: 415,
      energyEj: '1.49 EJ',
      energyShare: '0.34%',
      co2Gt: 0.18,
      co2Share: '0.48%',
      elecShare: 1.5,
      elecLabel: '1.5% global elec',
      ratioDc: '1× baseline',
      tone: 'tone-ai',
      source: 'IEA Energy and AI (Apr 2025)'
    },
    {
      name: 'Bitcoin mining (2025)',
      energyTwh: 138,
      energyEj: '0.50 EJ',
      energyShare: '0.11%',
      co2Gt: 0.04,
      co2Share: '0.11%',
      elecShare: 0.5,
      elecLabel: '0.5% global elec',
      ratioDc: '0.33× all DCs',
      tone: 'tone-ai-muted',
      source: 'Cambridge CCAF (2025)'
    },
    {
      name: 'AI-specific compute (2024)',
      highlight: true,
      energyTwh: 62,
      energyEj: '0.22 EJ',
      energyShare: '0.05%',
      co2Gt: 0.03,
      co2Share: '0.07%',
      elecShare: 0.2,
      elecLabel: '~0.2% (~0.5% in 2025)',
      ratioDc: '15% of DC elec',
      tone: 'tone-ai',
      source: 'IEA Energy and AI (Apr 2025)'
    }
  ];

  const WATER_GLOBAL = [
    {
      name: 'Agriculture (crops & livestock)',
      vol: 2736,
      valLabel: '2,736 bn m³',
      meta: '71.0% of withdrawals',
      tone: 'tone-agri',
      note: '~85–90% of global consumptive water loss',
      source: 'FAO AQUASTAT via OWID (2022)'
    },
    {
      name: 'Industry & power cooling',
      vol: 604,
      valLabel: '604 bn m³',
      meta: '15.7% of withdrawals',
      tone: 'tone-water',
      note: 'Thermoelectric power, steel, paper, chemicals',
      source: 'FAO AQUASTAT (2022)'
    },
    {
      name: 'Municipal & domestic tap',
      vol: 511,
      valLabel: '511 bn m³',
      meta: '13.3% of withdrawals',
      tone: 'tone-water',
      note: 'Households, cities, public services',
      source: 'FAO AQUASTAT (2022)'
    },
    {
      name: 'Textiles & fashion',
      vol: 93,
      valLabel: '93 bn m³',
      meta: '~2.4% equiv.',
      tone: 'tone-water',
      note: 'Cotton irrigation + dyeing; 166× all data centres',
      source: 'Ellen MacArthur Foundation / UNCTAD'
    },
    {
      name: 'US golf courses (irrigation)',
      vol: 2.1,
      valLabel: '2.10 bn m³',
      meta: '0.055% (US only)',
      tone: 'tone-agri',
      note: '~1.5B gal/day; nearly 2× all global data centres in 2030',
      source: 'GCSAA / USGS'
    },
    {
      name: 'All global data centres (2030 base)',
      highlight: true,
      vol: 1.2,
      valLabel: '1.20 bn m³',
      meta: '0.031% (1,200 bn L)',
      tone: 'tone-ai',
      note: 'Total consumption: power + cooling + chip fabs',
      source: 'IEA Energy and AI (Apr 2025)'
    },
    {
      name: 'All global data centres (2023 total)',
      highlight: true,
      vol: 0.56,
      valLabel: '0.56 bn m³',
      meta: '0.015% (560 bn L)',
      tone: 'tone-ai',
      note: '4,885× smaller than global agriculture',
      source: 'IEA Energy and AI (Apr 2025, Box 5.4)'
    },
    {
      name: 'AI-specific compute (2024 est.)',
      highlight: true,
      vol: 0.084,
      valLabel: '0.084 bn m³',
      meta: '0.002% (~84 bn L)',
      tone: 'tone-ai',
      note: '~15% of global DC total (~21 bn L direct cooling)',
      source: 'IEA Energy and AI (Apr 2025)'
    }
  ];

  const WATER_ZOOM = [
    {
      name: 'US golf courses (irrigation)',
      vol: 2.1,
      valLabel: '2,100 bn L',
      meta: '2.10 bn m³ (US only)',
      tone: 'tone-agri',
      note: '~1.5B gal/day across US courses',
      source: 'GCSAA / USGS'
    },
    {
      name: 'Global data centres (2030 base)',
      highlight: true,
      vol: 1.2,
      valLabel: '1,200 bn L',
      meta: '1.20 bn m³ total',
      tone: 'tone-ai',
      note: 'Projected total consumption incl. power plants & chip fabs',
      source: 'IEA Energy and AI (Apr 2025)'
    },
    {
      name: 'Global data centres (2023 total)',
      highlight: true,
      vol: 0.56,
      valLabel: '560 bn L',
      meta: '0.56 bn m³ total',
      tone: 'tone-ai',
      note: '66% indirect power, 25% direct cooling, 9% chip fabs',
      source: 'IEA Energy and AI (Apr 2025)'
    },
    {
      name: 'Global DC direct on-site cooling',
      highlight: true,
      vol: 0.14,
      valLabel: '140 bn L',
      meta: '0.14 bn m³ (~25%)',
      tone: 'tone-water',
      note: '0.0036% of global freshwater withdrawals',
      source: 'IEA Energy and AI (Apr 2025)'
    },
    {
      name: 'AI-specific compute total (2024)',
      highlight: true,
      vol: 0.084,
      valLabel: '84 bn L',
      meta: '0.084 bn m³ total',
      tone: 'tone-ai',
      note: 'Direct + indirect power + chip share',
      source: 'IEA Energy and AI (Apr 2025)'
    },
    {
      name: 'US data centres direct cooling (2023)',
      vol: 0.066,
      valLabel: '66 bn L',
      meta: '17.4B gal (~3% of golf)',
      tone: 'tone-water',
      note: 'Plus ~800 bn L (~211B gal) indirect power-plant water',
      source: 'LBNL 2024 US Data Center Report'
    },
    {
      name: 'AI-specific direct cooling (2024)',
      highlight: true,
      vol: 0.021,
      valLabel: '21 bn L',
      meta: '0.021 bn m³ direct',
      tone: 'tone-ai-muted',
      note: 'On-site evaporative cooling attributed to AI compute',
      source: 'IEA Energy and AI (Apr 2025)'
    }
  ];

  const EVERYDAY_ENERGY = [
    { name: '1-hour commercial flight (per passenger)', val: 380000, label: '380,000 Wh', meta: '~1,270,000 prompts', tone: 'tone-transport', source: 'IEA / UK DESNZ transport factors' },
    { name: 'Driving 10 miles in a petrol car', val: 12500, label: '12,500 Wh', meta: '~41,700 prompts', tone: 'tone-transport', source: 'IEA / UK DESNZ transport factors' },
    { name: 'Power / agentic coding day (multi-agent)', highlight: true, val: 5000, label: '~5,000 Wh', meta: '~50 heavy runs (5 kWh)', tone: 'tone-ai', source: 'MIT Tech Review / IEA (2025) 10–100 Wh/run scaling' },
    { name: '10-minute hot shower', val: 3500, label: '3,500 Wh', meta: '~11,700 prompts', tone: 'tone-industry', source: 'Household energy benchmark' },
    { name: '1 full year of daily AI (30/day)', highlight: true, val: 3000, label: '~3,000 Wh', meta: '10,950 prompts', tone: 'tone-ai', source: 'Cross-lab ~0.3 Wh avg (2.63 kWh at 0.24 Wh)' },
    { name: 'Driving 1 mile in a petrol car', val: 1250, label: '1,250 Wh', meta: '~4,200 prompts', tone: 'tone-transport-sub', source: 'Transport benchmark' },
    { name: '5-second AI video clip', highlight: true, val: 1000, label: '~1,000 Wh', meta: '~3,300 text prompts', tone: 'tone-ai-muted', source: 'MIT Tech Review / IEA (2025)' },
    { name: 'Driving 1 mile in an electric car', val: 300, label: '300 Wh', meta: '~1,000 prompts', tone: 'tone-transport-sub', source: 'EV efficiency benchmark' },
    { name: 'Boiling a 1-litre kettle', val: 110, label: '110 Wh', meta: '~370 prompts', tone: 'tone-industry', source: 'Household appliance benchmark' },
    { name: 'Streaming 1 hour of HD video', val: 77, label: '77 Wh', meta: '~260 prompts', tone: 'tone-industry', source: 'IEA / Carbon Trust benchmark' },
    { name: '100 AI text prompts', highlight: true, val: 30, label: '24–34 Wh', meta: 'avg ~30 Wh', tone: 'tone-ai', source: 'Google / Epoch AI / OpenAI (2025)' },
    { name: '1 median Gemini text prompt', highlight: true, val: 0.24, label: '0.24 Wh', meta: '9 sec of TV', tone: 'tone-ai', source: 'Google arXiv:2508.15734 (Aug 2025)' }
  ];

  const EVERYDAY_WATER = [
    { name: '1 cotton T-shirt', val: 2700, label: '2,700 L', meta: 'Crop + dyeing', tone: 'tone-agri', source: 'Water Footprint Network (Mekonnen & Hoekstra)' },
    { name: '1 beef burger (150 g, total)', val: 2310, label: '2,310 L', meta: '218 L blue irrigation', tone: 'tone-agri', source: 'Poore & Nemecek, Science (2018)' },
    { name: '10-minute hot shower', val: 90, label: '90 L', meta: 'Tap water', tone: 'tone-water', source: 'Household water benchmark' },
    { name: 'Power / agentic coding day (incl. grid)', highlight: true, val: 16.2, label: '~16.2 L', meta: '5.4 L direct cooling', tone: 'tone-ai', source: '5 kWh scaled at Google 1.08 mL/Wh × ~3 grid factor' },
    { name: '1 year of daily AI (incl. power grid)', highlight: true, val: 8.5, label: '~8.5 L', meta: '10,950 prompts', tone: 'tone-ai-muted', source: 'Direct + power-grid cooling' },
    { name: '1 year of daily AI (direct cooling)', highlight: true, val: 2.85, label: '2.85 L', meta: '10,950 prompts', tone: 'tone-ai', source: 'Google arXiv:2508.15734 (Aug 2025)' },
    { name: 'Boiling a 1-litre kettle', val: 1.0, label: '1.0 L', meta: 'Tap water', tone: 'tone-water', source: 'Direct volume' },
    { name: '100 AI text prompts (direct)', highlight: true, val: 0.026, label: '0.026 L', meta: '26 mL (~5 tsp)', tone: 'tone-ai', source: 'Google arXiv:2508.15734 (Aug 2025)' },
    { name: '1 median Gemini text prompt (direct)', highlight: true, val: 0.00026, label: '0.26 mL', meta: '5 drops of water', tone: 'tone-ai', source: 'Google arXiv:2508.15734 (Aug 2025)' }
  ];

  const LOCAL_HUBS = [
    { name: 'Virginia, USA', sub: 'Data Center Alley', val: 25.0, label: '25.0%', tone: 'tone-stress', hot: true, source: 'IEA Energy and AI (Apr 2025)' },
    { name: 'Ireland (national)', sub: '2025 metered grid', val: 23.0, label: '23.0%', tone: 'tone-stress', hot: true, source: 'CSO Ireland (2025); Dublin ban to 2028' },
    { name: '6 US states', sub: 'VA, OR, NE, IA, ND, NV', val: 11.5, label: '>10%', tone: 'tone-stress-warm', source: 'IEA Energy and AI (Apr 2025)' },
    { name: 'United States (avg)', sub: '4.4% in 2023; ~5% in 2025', val: 5.0, label: '~5.0%', tone: 'tone-ai', source: 'LBNL (Dec 2024) & IEA (Apr 2025)' },
    { name: 'European Union (avg)', sub: 'Concentrated in FLAP-D', val: 1.6, label: '1.6%', tone: 'tone-industry', source: 'IEA Energy and AI (Apr 2025)' },
    { name: 'Global avg (all DCs)', sub: '415 TWh in 2024', val: 1.5, label: '1.5%', tone: 'tone-ai', ai: true, source: 'IEA Energy and AI (Apr 2025)' },
    { name: 'Global avg (AI only)', sub: '~0.2% (2024) to ~0.5% (2025)', val: 0.5, label: '~0.2–0.5%', tone: 'tone-ai', ai: true, source: 'IEA Energy and AI (Apr 2025)' }
  ];

  const IRELAND_SURGE = [
    { name: 'Data centres (2025)', sub: 'Surpassed all urban homes', val: 23.0, label: '23%', tone: 'tone-stress', hot: true, source: 'CSO Ireland (2025)' },
    { name: 'Data centres (2024)', sub: 'National metered share', val: 22.0, label: '22%', tone: 'tone-stress', hot: true, source: 'CSO Ireland (2025)' },
    { name: 'Data centres (2023)', sub: 'National metered share', val: 21.0, label: '21%', tone: 'tone-stress-warm', source: 'CSO Ireland (2025)' },
    { name: 'All urban dwellings', sub: '2025 metered share', val: 18.0, label: '18%', tone: 'tone-industry', source: 'CSO Ireland (2025)' },
    { name: 'All rural dwellings', sub: '2025 metered share', val: 9.0, label: '9%', tone: 'tone-industry', source: 'CSO Ireland (2025)' },
    { name: 'Data centres (2015)', sub: 'Baseline a decade earlier', val: 5.0, label: '5%', tone: 'tone-ai', ai: true, source: 'CSO Ireland (2025)' }
  ];

  const SOURCES = [
    {
      org: 'IEA',
      pub: 'Energy and AI',
      year: 'Apr 2025',
      figures: 'Global DC electricity (415 TWh / 1.5% in 2024 to 945 TWh / ~3% in 2030 base; 670–1,260 TWh in 2030, 700–1,720 TWh in 2035), 15% AI server share, 180 Mt CO₂, 560 bn L to 1,200 bn L water, Virginia 25%, <10% global vs ~50% US growth'
    },
    {
      org: 'IEA',
      pub: 'World Energy Outlook 2024 (Tables A.2a–A.4a)',
      year: '2024',
      figures: '2023 global final energy (445 EJ = 123,611 TWh), Transport (122 EJ = 33,889 TWh; 8.21 Gt CO₂), Road (92 EJ), Aviation (13 EJ), Shipping (11 EJ), Residential (86 EJ), Chemicals (50 EJ), Steel (37 EJ), Cement (12 EJ), Aluminium (7 EJ), total CO₂ (37.7 Gt)'
    },
    {
      org: 'CSO Ireland',
      pub: 'Data Centres Metered Electricity Consumption',
      year: '2025',
      figures: 'Ireland data centre share: 23% in 2025, 22% in 2024, 21% in 2023, 5% in 2015; urban dwellings 18%, rural dwellings 9%'
    },
    {
      org: 'LBNL',
      pub: '2024 US Data Center Energy Usage Report',
      year: 'Dec 2024',
      figures: 'US data centres: 176 TWh (4.4% of US electricity) in 2023; 66 bn L (17.4B gal) direct cooling water; ~800 bn L (~211B gal) indirect power-generation water'
    },
    {
      org: 'FAO / OWID / Ember',
      pub: 'AQUASTAT & Global Electricity Review',
      year: '2022–2025',
      figures: 'Global freshwater withdrawals (3,853 bn m³: Agriculture 71.0% = 2,736 bn m³, Industry 15.7% = 604 bn m³, Municipal 13.3% = 511 bn m³); 2025 global electricity generation (31,772 TWh)'
    },
    {
      org: 'Google Research',
      pub: 'Environmental Impact of Delivering AI at Google Scale (arXiv:2508.15734)',
      year: 'Aug 2025',
      figures: 'Median Gemini text prompt: 0.24 Wh electricity, 0.26 mL direct water (5 drops), 0.03 g CO₂e; 33× energy and 44× carbon reduction YoY'
    },
    {
      org: 'Cambridge CCAF',
      pub: 'Cambridge Bitcoin Electricity Consumption Index',
      year: '2025',
      figures: 'Bitcoin mining: 138 TWh (0.5% of global electricity), 39.8 Mt CO₂'
    },
    {
      org: 'WFN / Science / GCSAA / DC Watch',
      pub: 'Footprint & Infrastructure Benchmarks',
      year: '2018–2025',
      figures: 'Cotton T-shirt (2,700 L), Beef (15,415 L/kg total; 1,451 L/kg blue irrigation), Textiles (93 bn m³), US golf courses (~1.5B gal/day ≈ 2,100 bn L/yr), US local opposition ($64B delayed or blocked)'
    }
  ];

  /* -------------------------------------------------------------------------
     3. Accessible Floating Tooltip Helper
     ------------------------------------------------------------------------- */
  const tooltipEl = document.getElementById('chart-tooltip');

  function showTooltip(evt, title, rows, source) {
    if (!tooltipEl) return;
    let html = '<div class="tt-title">' + escapeHtml(title) + '</div>';
    for (let i = 0; i < rows.length; i++) {
      html += '<div class="tt-row"><span class="tt-key">' + escapeHtml(rows[i][0]) +
        '</span><span class="tt-val">' + escapeHtml(rows[i][1]) + '</span></div>';
    }
    if (source) {
      html += '<div class="tt-source">' + escapeHtml(source) + '</div>';
    }
    tooltipEl.innerHTML = html;
    tooltipEl.classList.add('visible');
    tooltipEl.setAttribute('aria-hidden', 'false');
    moveTooltip(evt);
  }

  function moveTooltip(evt) {
    if (!tooltipEl || !tooltipEl.classList.contains('visible')) return;
    const pad = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let x = (evt.clientX || 0) + 16;
    let y = (evt.clientY || 0) - rect.height / 2;
    if (x + rect.width + pad > window.innerWidth) {
      x = Math.max(pad, (evt.clientX || 0) - rect.width - 16);
    }
    if (y < pad) y = pad;
    if (y + rect.height + pad > window.innerHeight) {
      y = Math.max(pad, window.innerHeight - rect.height - pad);
    }
    tooltipEl.style.left = x + 'px';
    tooltipEl.style.top = y + 'px';
  }

  function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.classList.remove('visible');
    tooltipEl.setAttribute('aria-hidden', 'true');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function attachTooltip(el, title, rows, source) {
    el.addEventListener('mouseenter', function (e) { showTooltip(e, title, rows, source); });
    el.addEventListener('mousemove', moveTooltip);
    el.addEventListener('mouseleave', hideTooltip);
    el.addEventListener('focus', function () {
      const r = el.getBoundingClientRect();
      showTooltip({ clientX: r.left + r.width * 0.5, clientY: r.top }, title, rows, source);
    });
    el.addEventListener('blur', hideTooltip);
  }

  function createLinearAxis(labelText, ticks, unitText) {
    const axis = document.createElement('div');
    axis.className = 'linear-axis-row';
    axis.innerHTML =
      '<span class="linear-axis-label">' + escapeHtml(labelText) + '</span>' +
      '<div class="linear-axis-ticks">' +
      ticks.map(function (t) { return '<span>' + escapeHtml(t) + '</span>'; }).join('') +
      '</div>' +
      '<span class="linear-axis-unit">' + escapeHtml(unitText) + '</span>';
    return axis;
  }

  function linearPct(val, maxVal) {
    if (!maxVal || val <= 0) return 0;
    return Math.min(100, (val / maxVal) * 100);
  }

  function buildLinearRow(opts) {
    const pct = linearPct(opts.val, opts.maxVal);
    const hairline = pct < 0.7 ? ' is-hairline' : '';
    const row = document.createElement('div');
    row.className = 'bar-row' +
      (opts.highlight ? ' is-highlight' : '') +
      (opts.subrow ? ' is-subrow' : '');
    row.tabIndex = 0;

    row.innerHTML =
      '<div class="bar-label-wrap"><span class="bar-label">' + escapeHtml(opts.name) + '</span></div>' +
      '<div class="bar-track"><div class="bar-fill ' + opts.tone + hairline + '" style="width:' + pct.toFixed(4) + '%"></div></div>' +
      '<div class="bar-val-wrap"><span class="bar-val">' + escapeHtml(opts.valText) + '</span><span class="bar-meta">' + escapeHtml(opts.metaText) + '</span></div>';

    attachTooltip(row, opts.name, opts.tooltipRows, opts.source);
    return row;
  }

  /* -------------------------------------------------------------------------
     4. Section 1 — Energy, CO2 & Electricity Share Chart (True Linear Scale)
     ------------------------------------------------------------------------- */
  let energyMetric = 'energy';

  function renderEnergyChart() {
    const container = document.getElementById('energy-chart');
    const zoomContainer = document.getElementById('energy-zoom');
    if (!container) return;
    container.innerHTML = '';

    let items;
    let maxVal;
    let ticks;
    let unitText;

    if (energyMetric === 'energy') {
      items = ENERGY_SECTORS;
      maxVal = 34000;
      ticks = ['0', '8,500', '17,000', '25,500', '34,000'];
      unitText = 'Linear (TWh/yr)';
    } else if (energyMetric === 'co2') {
      items = ENERGY_SECTORS.slice().sort(function (a, b) {
        return b.co2Gt - a.co2Gt;
      });
      maxVal = 8.4;
      ticks = ['0', '2.1', '4.2', '6.3', '8.4'];
      unitText = 'Linear (Gt CO₂/yr)';
    } else {
      items = ENERGY_SECTORS.filter(function (d) { return d.elecShare !== null; })
        .sort(function (a, b) { return b.elecShare - a.elecShare; });
      maxVal = 28.0;
      ticks = ['0%', '7%', '14%', '21%', '28%'];
      unitText = 'Linear (% global)';
    }

    container.appendChild(createLinearAxis('Linear scale', ticks, unitText));

    items.forEach(function (d) {
      const val = energyMetric === 'energy' ? d.energyTwh : (energyMetric === 'co2' ? d.co2Gt : d.elecShare);
      let valText;
      let metaText;

      if (energyMetric === 'energy') {
        valText = d.energyTwh.toLocaleString('en-GB') + ' TWh';
        metaText = d.energyShare + ' global';
      } else if (energyMetric === 'co2') {
        valText = d.co2Gt.toFixed(2) + ' Gt CO₂';
        metaText = d.co2Share + ' global';
      } else {
        valText = d.elecShare.toFixed(1) + '%';
        metaText = d.elecLabel;
      }

      container.appendChild(buildLinearRow({
        name: d.name,
        val: val,
        maxVal: maxVal,
        valText: valText,
        metaText: metaText,
        tone: d.tone,
        highlight: d.highlight,
        subrow: d.subrow && energyMetric === 'energy',
        source: d.source,
        tooltipRows: [
          ['Final energy', d.energyTwh.toLocaleString('en-GB') + ' TWh (' + d.energyEj + ')'],
          ['Share of final energy', d.energyShare],
          ['CO₂ emissions', d.co2Gt.toFixed(2) + ' Gt/yr (' + d.co2Share + ')'],
          ['Relative to all DCs', d.ratioDc]
        ]
      }));
    });

    // Companion Linear Zoom Callout for Data Centres, Bitcoin & AI
    if (zoomContainer) {
      const zoomItems = ENERGY_SECTORS.filter(function (d) {
        return d.tone === 'tone-ai' || d.tone === 'tone-ai-muted';
      });
      let zMax;
      let zTicks;
      let zScaleLabel;
      let zUnit;

      if (energyMetric === 'energy') {
        zMax = 440;
        zTicks = ['0', '110', '220', '330', '440'];
        zScaleLabel = '0 → 440 TWh (77× linear zoom)';
        zUnit = 'TWh/yr';
      } else if (energyMetric === 'co2') {
        zMax = 0.20;
        zTicks = ['0', '0.05', '0.10', '0.15', '0.20'];
        zScaleLabel = '0 → 0.20 Gt CO₂ (42× linear zoom)';
        zUnit = 'Gt CO₂/yr';
      } else {
        zMax = 1.6;
        zTicks = ['0%', '0.4%', '0.8%', '1.2%', '1.6%'];
        zScaleLabel = '0 → 1.6% electricity (17.5× linear zoom)';
        zUnit = '% global';
      }

      zoomContainer.innerHTML =
        '<div class="linear-zoom-head">' +
        '<span class="linear-zoom-title"><span class="material-symbols-outlined" aria-hidden="true">zoom_in</span>Linear zoom — data centres, Bitcoin &amp; AI slice</span>' +
        '<span class="linear-zoom-scale">' + escapeHtml(zScaleLabel) + '</span>' +
        '</div>';

      const zList = document.createElement('div');
      zList.className = 'bar-chart';
      zList.appendChild(createLinearAxis('Zoomed linear', zTicks, zUnit));

      zoomItems.forEach(function (d) {
        const val = energyMetric === 'energy' ? d.energyTwh : (energyMetric === 'co2' ? d.co2Gt : d.elecShare);
        const valText = energyMetric === 'energy'
          ? d.energyTwh.toLocaleString('en-GB') + ' TWh'
          : (energyMetric === 'co2' ? d.co2Gt.toFixed(2) + ' Gt CO₂' : d.elecShare.toFixed(1) + '%');
        const metaText = energyMetric === 'energy'
          ? d.energyShare + ' global'
          : (energyMetric === 'co2' ? d.co2Share + ' global' : d.elecLabel);

        zList.appendChild(buildLinearRow({
          name: d.name,
          val: val,
          maxVal: zMax,
          valText: valText,
          metaText: metaText,
          tone: d.tone,
          highlight: d.highlight,
          subrow: false,
          source: d.source,
          tooltipRows: [
            ['Final energy', d.energyTwh.toLocaleString('en-GB') + ' TWh (' + d.energyEj + ')'],
            ['Share of final energy', d.energyShare],
            ['CO₂ emissions', d.co2Gt.toFixed(2) + ' Gt/yr (' + d.co2Share + ')'],
            ['Relative to all DCs', d.ratioDc]
          ]
        }));
      });
      zoomContainer.appendChild(zList);
    }
  }

  document.querySelectorAll('[data-energy-metric]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      energyMetric = btn.getAttribute('data-energy-metric');
      document.querySelectorAll('[data-energy-metric]').forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderEnergyChart();
    });
  });

  /* -------------------------------------------------------------------------
     5. Section 2 — Global Freshwater Chart (True Linear Scale)
     ------------------------------------------------------------------------- */
  let waterView = 'global';

  function renderWaterChart() {
    const container = document.getElementById('water-chart');
    const zoomContainer = document.getElementById('water-zoom');
    if (!container) return;
    container.innerHTML = '';

    const items = waterView === 'global' ? WATER_GLOBAL : WATER_ZOOM;
    const maxVal = waterView === 'global' ? 2800 : 2.1;
    const ticks = waterView === 'global'
      ? ['0', '700', '1,400', '2,100', '2,800']
      : ['0', '525', '1,050', '1,575', '2,100'];
    const unitText = waterView === 'global' ? 'Linear (bn m³/yr)' : 'Linear (bn L/yr)';

    container.appendChild(createLinearAxis('Linear scale', ticks, unitText));

    items.forEach(function (d) {
      container.appendChild(buildLinearRow({
        name: d.name,
        val: d.vol,
        maxVal: maxVal,
        valText: d.valLabel,
        metaText: d.meta,
        tone: d.tone,
        highlight: d.highlight,
        subrow: false,
        source: d.source,
        tooltipRows: [
          ['Annual volume', d.valLabel],
          ['Context', d.meta],
          ['Key note', d.note]
        ]
      }));
    });

    if (zoomContainer) {
      if (waterView === 'zoom') {
        zoomContainer.hidden = true;
        zoomContainer.innerHTML = '';
      } else {
        zoomContainer.hidden = false;
        zoomContainer.innerHTML =
          '<div class="linear-zoom-head">' +
          '<span class="linear-zoom-title"><span class="material-symbols-outlined" aria-hidden="true">zoom_in</span>Linear zoom — US golf &amp; global data centre slice</span>' +
          '<span class="linear-zoom-scale">0 → 2,100 bn L (1,333× linear zoom)</span>' +
          '</div>';

        const zList = document.createElement('div');
        zList.className = 'bar-chart';
        zList.appendChild(createLinearAxis('Zoomed linear', ['0', '525', '1,050', '1,575', '2,100'], 'bn L/yr'));

        const zoomSlice = [WATER_ZOOM[0], WATER_ZOOM[1], WATER_ZOOM[2], WATER_ZOOM[4]];
        zoomSlice.forEach(function (d) {
          zList.appendChild(buildLinearRow({
            name: d.name,
            val: d.vol,
            maxVal: 2.1,
            valText: d.valLabel,
            metaText: d.meta,
            tone: d.tone,
            highlight: d.highlight,
            subrow: false,
            source: d.source,
            tooltipRows: [
              ['Annual volume', d.valLabel],
              ['Context', d.meta],
              ['Key note', d.note]
            ]
          }));
        });
        zoomContainer.appendChild(zList);
      }
    }
  }

  document.querySelectorAll('[data-water-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      waterView = btn.getAttribute('data-water-view');
      document.querySelectorAll('[data-water-view]').forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderWaterChart();
    });
  });

  /* -------------------------------------------------------------------------
     6. Section 3 — Everyday Equivalents Calculator & True Linear Scale Chart
     ------------------------------------------------------------------------- */
  let calcPeriod = 'year';
  let calcMode = 'text'; // 'text', 'agentic', or 'power'
  let promptsPerDay = 30;
  let everydayMetric = 'energy';

  const slider = document.getElementById('prompt-slider');
  const sliderReadout = document.getElementById('prompt-slider-readout');
  const basisNote = document.getElementById('calc-basis-note');

  function syncSliderVisual() {
    if (!slider) return;
    const min = parseFloat(slider.min || '1');
    const max = parseFloat(slider.max || '300');
    const val = parseFloat(slider.value || '30');
    const pct = ((val - min) / (max - min)) * 100;
    slider.style.setProperty('--pct', Math.max(0, Math.min(100, pct)).toFixed(1) + '%');
  }

  function formatEnergy(wh) {
    if (wh >= 1000) return (wh / 1000).toFixed(wh >= 10000 ? 1 : 2) + ' kWh';
    if (wh >= 10) return Math.round(wh) + ' Wh';
    return wh.toFixed(1) + ' Wh';
  }

  function formatWater(litres) {
    if (litres >= 10) return litres.toFixed(1) + ' L';
    if (litres >= 1) return litres.toFixed(2) + ' L';
    if (litres >= 0.01) return Math.round(litres * 1000) + ' mL';
    return (litres * 1000).toFixed(1) + ' mL';
  }

  function formatNumber(n, decimals) {
    if (n >= 100) return Math.round(n).toLocaleString('en-GB');
    if (n >= 10) return n.toFixed(1);
    return n.toFixed(decimals !== undefined ? decimals : 2);
  }

  function updateCalculator() {
    const days = calcPeriod === 'year' ? 365 : 1;
    let totalWh;
    let directWaterL;
    let countSub;

    if (calcMode === 'power') {
      // Heavy multi-agent coding day (~50 multi-step runs/day at 100 Wh/run = 5,000 Wh/day)
      totalWh = 5000 * days;
      directWaterL = (totalWh * (0.26 / 0.24)) / 1000;
      countSub = calcPeriod === 'year' ? '18,250 multi-agent runs' : '50 multi-agent runs';
      if (basisNote) {
        basisNote.textContent = 'Heavy multi-agent coding day (~5.0 kWh/day; 50 multi-step runs at 100 Wh/run)';
      }
      if (sliderReadout) sliderReadout.textContent = '5.0 kWh / day';
    } else if (calcMode === 'agentic') {
      // 24 autonomous agentic runs/day at ~100 Wh/run = 2,400 Wh/day (MIT Tech Review / IEA 2025)
      totalWh = 2400 * days;
      // Direct cooling scaled at ~1.08 mL/Wh (0.26 mL / 0.24 Wh)
      directWaterL = (totalWh * (0.26 / 0.24)) / 1000;
      countSub = calcPeriod === 'year' ? '8,760 agentic runs' : '24 agentic runs';
      if (basisNote) {
        basisNote.textContent = '24 multi-step agentic runs/day (~2.4 kWh/day; 100 Wh/run upper bound)';
      }
      if (sliderReadout) sliderReadout.textContent = '24 runs / day';
    } else {
      const totalPrompts = promptsPerDay * days;
      totalWh = totalPrompts * 0.24;
      directWaterL = (totalPrompts * 0.26) / 1000;
      countSub = totalPrompts.toLocaleString('en-GB') + ' text prompts';
      if (basisNote) {
        basisNote.textContent = '0.24 Wh, 0.26 mL direct water, 0.03 g CO₂e per prompt (Google Aug 2025)';
      }
      if (sliderReadout) sliderReadout.textContent = promptsPerDay + ' / day';
    }

    const gridWaterL = directWaterL * 3.0; // Direct ~25% + indirect power ~66% => ~3x direct
    const petrolMiles = totalWh / 1250;
    const evMiles = totalWh / 300;
    const showerMin = totalWh / 350;
    const kettles = totalWh / 110;

    document.getElementById('out-energy-label').textContent = calcPeriod === 'year' ? 'Annual electricity' : 'Daily electricity';
    document.getElementById('out-energy').textContent = formatEnergy(totalWh);
    document.getElementById('out-energy-sub').textContent = countSub;

    document.getElementById('out-petrol').textContent = formatNumber(petrolMiles, petrolMiles < 1 ? 2 : 1) + ' miles';
    document.getElementById('out-ev').textContent = formatNumber(evMiles, evMiles < 1 ? 2 : 1) + ' miles in an EV';

    if (showerMin >= 60) {
      document.getElementById('out-shower').textContent = (showerMin / 60).toFixed(1) + ' hours';
    } else if (showerMin >= 1) {
      document.getElementById('out-shower').textContent = formatNumber(showerMin, 1) + ' min';
    } else {
      document.getElementById('out-shower').textContent = Math.max(1, Math.round(showerMin * 60)) + ' sec';
    }

    document.getElementById('out-kettle').textContent = kettles >= 1
      ? formatNumber(kettles, 1) + ' boiled 1 L kettles'
      : Math.round(kettles * 100) + '% of one 1 L kettle';

    document.getElementById('out-water').textContent = formatWater(directWaterL);
    document.getElementById('out-water-sub').textContent = '~' + formatWater(gridWaterL) + ' incl. power grid';
  }

  if (slider) {
    slider.addEventListener('input', function () {
      calcMode = 'text';
      promptsPerDay = parseInt(slider.value, 10) || 30;
      syncSliderVisual();
      document.querySelectorAll('[data-preset]').forEach(function (b) {
        const p = b.getAttribute('data-preset');
        const match = (p === 'light' && promptsPerDay === 10) ||
          (p === 'daily' && promptsPerDay === 30) ||
          (p === 'heavy' && promptsPerDay === 100);
        b.classList.toggle('active', match);
      });
      updateCalculator();
    });
  }

  document.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const preset = btn.getAttribute('data-preset');
      document.querySelectorAll('[data-preset]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      if (preset === 'power') {
        calcMode = 'power';
      } else if (preset === 'agentic') {
        calcMode = 'agentic';
      } else {
        calcMode = 'text';
        promptsPerDay = preset === 'light' ? 10 : (preset === 'heavy' ? 100 : 30);
        if (slider) {
          slider.value = String(promptsPerDay);
          syncSliderVisual();
        }
      }
      updateCalculator();
    });
  });

  document.querySelectorAll('[data-calc-period]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      calcPeriod = btn.getAttribute('data-calc-period');
      document.querySelectorAll('[data-calc-period]').forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      updateCalculator();
    });
  });

  function renderEverydayChart() {
    const container = document.getElementById('everyday-chart');
    const zoomContainer = document.getElementById('everyday-zoom');
    if (!container) return;
    container.innerHTML = '';

    const isEnergy = everydayMetric === 'energy';
    const items = isEnergy ? EVERYDAY_ENERGY : EVERYDAY_WATER;
    const maxVal = isEnergy ? 380000 : 2700;
    const ticks = isEnergy
      ? ['0', '95,000', '190,000', '285,000', '380,000']
      : ['0', '675', '1,350', '2,025', '2,700'];
    const unitText = isEnergy ? 'Linear (Wh)' : 'Linear (Litres)';

    container.appendChild(createLinearAxis('Linear scale', ticks, unitText));

    items.forEach(function (d) {
      container.appendChild(buildLinearRow({
        name: d.name,
        val: d.val,
        maxVal: maxVal,
        valText: d.label,
        metaText: d.meta,
        tone: d.tone,
        highlight: d.highlight,
        subrow: false,
        source: d.source,
        tooltipRows: [
          [isEnergy ? 'Energy' : 'Water volume', d.label],
          ['Comparison', d.meta]
        ]
      }));
    });

    if (zoomContainer) {
      const zMax = isEnergy ? 12500 : 90;
      const zItems = items.filter(function (d) { return d.val <= zMax; });
      const zTicks = isEnergy
        ? ['0', '3,125', '6,250', '9,375', '12,500']
        : ['0', '22.5', '45', '67.5', '90'];
      const zScaleLabel = isEnergy
        ? '0 → 12,500 Wh (30× linear zoom)'
        : '0 → 90 L (30× linear zoom)';
      const zTitle = isEnergy
        ? 'Linear zoom — household & agentic scale (excluding flight)'
        : 'Linear zoom — household & AI scale (excluding T-shirt & beef)';

      zoomContainer.innerHTML =
        '<div class="linear-zoom-head">' +
        '<span class="linear-zoom-title"><span class="material-symbols-outlined" aria-hidden="true">zoom_in</span>' + escapeHtml(zTitle) + '</span>' +
        '<span class="linear-zoom-scale">' + escapeHtml(zScaleLabel) + '</span>' +
        '</div>';

      const zList = document.createElement('div');
      zList.className = 'bar-chart';
      zList.appendChild(createLinearAxis('Zoomed linear', zTicks, isEnergy ? 'Wh' : 'Litres'));

      zItems.forEach(function (d) {
        zList.appendChild(buildLinearRow({
          name: d.name,
          val: d.val,
          maxVal: zMax,
          valText: d.label,
          metaText: d.meta,
          tone: d.tone,
          highlight: d.highlight,
          subrow: false,
          source: d.source,
          tooltipRows: [
            [isEnergy ? 'Energy' : 'Water volume', d.label],
            ['Comparison', d.meta]
          ]
        }));
      });
      zoomContainer.appendChild(zList);
    }
  }

  document.querySelectorAll('[data-everyday-metric]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      everydayMetric = btn.getAttribute('data-everyday-metric');
      document.querySelectorAll('[data-everyday-metric]').forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderEverydayChart();
    });
  });

  /* -------------------------------------------------------------------------
     7. Section 4 — Local Grid Stress & IEA 2020-2035 SVG Trajectory
     ------------------------------------------------------------------------- */
  let localView = 'hubs';

  function renderLocalChart() {
    const container = document.getElementById('local-chart');
    const heading = document.getElementById('local-chart-heading');
    const cap = document.getElementById('local-chart-cap');
    if (!container) return;
    container.innerHTML = '';

    let items = localView === 'hubs' ? LOCAL_HUBS : IRELAND_SURGE;
    if (heading) {
      heading.textContent = localView === 'hubs' ? 'Local electricity share (%)' : 'Ireland metered electricity (2015–2025)';
    }
    if (cap) {
      cap.textContent = localView === 'hubs'
        ? 'Data centre share of regional or national power'
        : 'CSO Ireland 2025: data centres vs households';
    }

    let maxVal = 26;
    items.forEach(function (d) {
      const pct = Math.max(2, (d.val / maxVal) * 100);
      const row = document.createElement('div');
      row.className = 'local-bar-row' + (d.hot ? ' is-hot' : (d.ai ? ' is-ai' : ''));
      row.tabIndex = 0;

      row.innerHTML =
        '<div><div class="local-bar-name">' + escapeHtml(d.name) + '</div><div class="local-bar-sub">' + escapeHtml(d.sub) + '</div></div>' +
        '<div class="bar-track" style="height:14px"><div class="bar-fill ' + d.tone + '" style="width:' + pct.toFixed(1) + '%"></div></div>' +
        '<div class="local-bar-val">' + escapeHtml(d.label) + '</div>';

      attachTooltip(row, d.name, [
        ['Electricity share', d.label],
        ['Context', d.sub]
      ], d.source);

      container.appendChild(row);
    });
  }

  document.querySelectorAll('[data-local-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      localView = btn.getAttribute('data-local-view');
      document.querySelectorAll('[data-local-view]').forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderLocalChart();
    });
  });

  function renderTrajectorySvg() {
    const wrap = document.getElementById('trajectory-chart');
    if (!wrap) return;

    const W = 500;
    const H = 290;
    const padL = 44;
    const padR = 136;
    const padT = 26;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const minY = 0;
    const maxY = 1850;
    const minX = 2020;
    const maxX = 2035;

    function xPos(yr) {
      return padL + ((yr - minX) / (maxX - minX)) * plotW;
    }

    function yPos(twh) {
      return padT + plotH - ((twh - minY) / (maxY - minY)) * plotH;
    }

    const yTicks = [0, 500, 1000, 1500];
    const xTicks = [2020, 2024, 2030, 2035];

    const gridLines = yTicks.map(function (v) {
      let y = yPos(v).toFixed(1);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" stroke="var(--chart-grid)" stroke-width="1"/>' +
        '<text x="' + (padL - 8) + '" y="' + (parseFloat(y) + 4) + '" text-anchor="end" class="svg-axis-label">' + v.toLocaleString('en-GB') + '</text>';
    }).join('');

    const vGuides = [2024, 2030].map(function (yr) {
      let x = xPos(yr).toFixed(1);
      return '<line x1="' + x + '" y1="' + padT + '" x2="' + x + '" y2="' + (H - padB) + '" stroke="var(--chart-grid)" stroke-width="1" stroke-dasharray="3 3"/>';
    }).join('');

    const xLabels = xTicks.map(function (yr) {
      return '<text x="' + xPos(yr).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" class="svg-axis-label">' + yr + '</text>';
    }).join('');

    // Sensitivity cone polygon (2024 -> 2030 Lift-Off -> 2035 Lift-Off -> 2035 Headwinds -> 2030 Headwinds -> 2024)
    const conePts = [
      [2024, 415], [2030, 1260], [2035, 1720],
      [2035, 700], [2030, 670]
    ].map(function (p) { return xPos(p[0]).toFixed(1) + ',' + yPos(p[1]).toFixed(1); }).join(' ');

    const histPath = 'M' + xPos(2020).toFixed(1) + ',' + yPos(265).toFixed(1) + ' L' + xPos(2024).toFixed(1) + ',' + yPos(415).toFixed(1);
    const liftPath = 'M' + xPos(2024).toFixed(1) + ',' + yPos(415).toFixed(1) + ' L' + xPos(2030).toFixed(1) + ',' + yPos(1260).toFixed(1) + ' L' + xPos(2035).toFixed(1) + ',' + yPos(1720).toFixed(1);
    const basePath = 'M' + xPos(2024).toFixed(1) + ',' + yPos(415).toFixed(1) + ' L' + xPos(2030).toFixed(1) + ',' + yPos(945).toFixed(1) + ' L' + xPos(2035).toFixed(1) + ',' + yPos(1200).toFixed(1);
    const effPath = 'M' + xPos(2024).toFixed(1) + ',' + yPos(415).toFixed(1) + ' L' + xPos(2030).toFixed(1) + ',' + yPos(800).toFixed(1) + ' L' + xPos(2035).toFixed(1) + ',' + yPos(970).toFixed(1);
    const headPath = 'M' + xPos(2024).toFixed(1) + ',' + yPos(415).toFixed(1) + ' L' + xPos(2030).toFixed(1) + ',' + yPos(670).toFixed(1) + ' L' + xPos(2035).toFixed(1) + ',' + yPos(700).toFixed(1);

    const points = [
      { yr: 2024, val: 415, series: 'Actual (2024)', note: '1.5% of global electricity', color: 'var(--md-sys-color-on-surface)' },
      { yr: 2030, val: 1260, series: 'Lift-Off (2030)', note: 'High AI adoption sensitivity case', color: 'var(--chart-stress)' },
      { yr: 2035, val: 1720, series: 'Lift-Off (2035)', note: 'Upper IEA exploration bound', color: 'var(--chart-stress)' },
      { yr: 2030, val: 945, series: 'IEA Base Case (2030)', note: '~3.0% of global electricity (~15%/yr growth)', color: 'var(--chart-ai)' },
      { yr: 2035, val: 1200, series: 'IEA Base Case (2035)', note: 'Central IEA 2035 trajectory', color: 'var(--chart-ai)' },
      { yr: 2030, val: 800, series: 'High Efficiency (2030)', note: 'Faster chip & cooling efficiency gains', color: 'var(--chart-agri)' },
      { yr: 2035, val: 970, series: 'High Efficiency (2035)', note: 'Efficiency-led 2035 pathway', color: 'var(--chart-agri)' },
      { yr: 2030, val: 670, series: 'Headwinds (2030)', note: 'Grid & supply-chain bottleneck case', color: 'var(--chart-industry)' },
      { yr: 2035, val: 700, series: 'Headwinds (2035)', note: 'Lower IEA exploration bound', color: 'var(--chart-industry)' }
    ];

    const dotsMarkup = points.map(function (p, idx) {
      return '<circle class="svg-point" data-pt-idx="' + idx + '" cx="' + xPos(p.yr).toFixed(1) + '" cy="' + yPos(p.val).toFixed(1) + '" r="4.5" fill="' + p.color + '" stroke="var(--md-sys-color-surface-container-lowest)" stroke-width="2" tabindex="0"/>';
    }).join('');

    const labelX = (W - padR + 8).toFixed(1);

    wrap.innerHTML =
      '<svg class="trajectory-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="IEA data centre electricity trajectory from 415 TWh in 2024 to 945 TWh base case in 2030 and 700 to 1,720 TWh by 2035">' +
      '<text x="' + (padL - 8) + '" y="14" text-anchor="end" class="svg-phase-label">TWh</text>' +
      '<text x="' + xPos(2022).toFixed(1) + '" y="16" text-anchor="middle" class="svg-phase-label">HISTORY</text>' +
      '<text x="' + xPos(2027).toFixed(1) + '" y="16" text-anchor="middle" class="svg-phase-label">IEA PROJECTIONS</text>' +
      '<text x="' + xPos(2032.5).toFixed(1) + '" y="16" text-anchor="middle" class="svg-phase-label">2035 RANGE</text>' +
      gridLines + vGuides + xLabels +
      '<polygon points="' + conePts + '" fill="var(--chart-cone)"/>' +
      '<path d="' + histPath + '" fill="none" stroke="var(--md-sys-color-on-surface)" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="' + liftPath + '" fill="none" stroke="var(--chart-stress)" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<path d="' + basePath + '" fill="none" stroke="var(--chart-ai)" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="' + effPath + '" fill="none" stroke="var(--chart-agri)" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path d="' + headPath + '" fill="none" stroke="var(--chart-industry)" stroke-width="2" stroke-dasharray="3 3"/>' +
      dotsMarkup +
      '<text x="' + (xPos(2024) - 6).toFixed(1) + '" y="' + (yPos(415) - 12).toFixed(1) + '" text-anchor="end" class="svg-series-label" fill="var(--md-sys-color-on-surface)">415 TWh</text>' +
      '<text x="' + labelX + '" y="' + (yPos(1720) + 2).toFixed(1) + '" class="svg-series-label" fill="var(--chart-stress)">Lift-Off</text>' +
      '<text x="' + labelX + '" y="' + (yPos(1720) + 15).toFixed(1) + '" class="svg-series-sub">1,260 → 1,720 TWh</text>' +
      '<text x="' + labelX + '" y="' + (yPos(1200) - 4).toFixed(1) + '" class="svg-series-label" fill="var(--chart-ai)">IEA Base Case</text>' +
      '<text x="' + labelX + '" y="' + (yPos(1200) + 9).toFixed(1) + '" class="svg-series-sub">945 → 1,200 TWh</text>' +
      '<text x="' + labelX + '" y="' + (yPos(970) + 3).toFixed(1) + '" class="svg-series-label" fill="var(--chart-agri)">High Efficiency</text>' +
      '<text x="' + labelX + '" y="' + (yPos(970) + 16).toFixed(1) + '" class="svg-series-sub">800 → 970 TWh</text>' +
      '<text x="' + labelX + '" y="' + (yPos(700) + 5).toFixed(1) + '" class="svg-series-label" fill="var(--chart-industry)">Headwinds</text>' +
      '<text x="' + labelX + '" y="' + (yPos(700) + 18).toFixed(1) + '" class="svg-series-sub">670 → 700 TWh</text>' +
      '</svg>';

    wrap.querySelectorAll('.svg-point').forEach(function (pt) {
      const idx = parseInt(pt.getAttribute('data-pt-idx'), 10);
      const p = points[idx];
      if (!p) return;
      attachTooltip(pt, p.series, [
        ['Electricity demand', p.val.toLocaleString('en-GB') + ' TWh/yr'],
        ['Scenario note', p.note]
      ], 'IEA Energy and AI (Apr 2025)');
    });
  }

  /* -------------------------------------------------------------------------
     8. Section 5 — Sources Table & Scroll-Spy Nav
     ------------------------------------------------------------------------- */
  function renderSources() {
    const tbody = document.getElementById('sources-tbody');
    if (!tbody) return;
    tbody.innerHTML = SOURCES.map(function (s) {
      return '<tr>' +
        '<td class="source-org">' + escapeHtml(s.org) + '</td>' +
        '<td>' + escapeHtml(s.pub) + '</td>' +
        '<td class="source-year">' + escapeHtml(s.year) + '</td>' +
        '<td>' + escapeHtml(s.figures) + '</td>' +
        '</tr>';
    }).join('');
  }

  function initScrollSpy() {
    const navLinks = Array.prototype.slice.call(document.querySelectorAll('.top-nav .nav-link'));
    const sections = navLinks.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);

    if (!sections.length) return;

    function syncActive() {
      let y = window.scrollY + 110;
      let activeId = sections[0].id;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= y) activeId = sections[i].id;
      }
      navLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
      });
    }

    window.addEventListener('scroll', syncActive, { passive: true });
    syncActive();
  }

  function initScrollbars() {
    document.querySelectorAll('.table-container').forEach(function (el) {
      el.addEventListener('scroll', function () {
        el.classList.add('is-scrolling');
        el.classList.toggle('is-scrolled', el.scrollLeft > 2);
        if (el.__scrollTimer) clearTimeout(el.__scrollTimer);
        el.__scrollTimer = setTimeout(function () {
          el.classList.remove('is-scrolling');
        }, 800);
      }, { passive: true });
    });
  }

  /* Initialize all sections */
  syncSliderVisual();
  renderEnergyChart();
  renderWaterChart();
  updateCalculator();
  renderEverydayChart();
  renderLocalChart();
  renderTrajectorySvg();
  renderSources();
  initScrollSpy();
  initScrollbars();
})();
