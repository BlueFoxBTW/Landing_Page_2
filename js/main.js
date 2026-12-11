/**
 * Aether Labs Landing Page 2 — Hotspot Diagram Inspector, Cooling Simulator & Modal
 */
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile Menu
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Interactive Module Hotspot Inspector
  const nodes = {
    canopy: {
      code: 'LAYER 01 // LIVING MOSS MAT',
      title: 'Bryophyte Evaporative Canopy',
      desc: 'Rootless moss cushions trap airborne particulate matter (PM2.5) and lower facade surface temperatures through natural evapotranspiration.',
      specs: ['Weight: 14 kg/m²', 'Lifespan: 25+ years']
    },
    algae: {
      code: 'LAYER 02 // PHOTOBIOREACTOR TUBES',
      title: 'Micro-Algae Solar Shading Array',
      desc: 'Closed-loop glass channels circulate living spirulina algae that absorb intense glare, generate biomass, and tint interior light naturally.',
      specs: ['Shading Gain: 62%', 'Harvest Cycle: 14 days']
    },
    capillary: {
      code: 'LAYER 03 // TERRACOTTA CORE',
      title: 'Monsoon Capillary Storage Grid',
      desc: 'Fired porous ceramic ribs wick harvested rainwater upward to hydrate moss cushions for up to three dry weeks without pumps.',
      specs: ['Retention: 32 L/m²', 'Zero Grid Power']
    },
    sensor: {
      code: 'LAYER 04 // EDGE TELEMETRY',
      title: 'Micro-Climate Telemetry Node',
      desc: 'Solar-powered environmental sensors stream ambient humidity, surface temperature delta, and CO2 uptake to the building dashboard.',
      specs: ['Sample Rate: 60s', 'Protocol: LoRaWAN']
    }
  };

  const hotspots = document.querySelectorAll('.hotspot');
  hotspots.forEach((spot) => {
    spot.addEventListener('click', () => {
      hotspots.forEach((h) => h.classList.remove('active'));
      spot.classList.add('active');
      const info = nodes[spot.dataset.node];
      if (!info) return;
      document.getElementById('node-code').textContent = info.code;
      document.getElementById('node-title').textContent = info.title;
      document.getElementById('node-desc').textContent = info.desc;
      document.getElementById('node-spec').innerHTML = info.specs.map((s) => `<span>${s}</span>`).join('');
    });
  });

  // Urban Cooling Simulator
  const simArea = document.getElementById('sim-area');
  const simSun = document.getElementById('sim-sun');

  function updateSimulator() {
    const area = Number(simArea.value) || 1200;
    const sun = Number(simSun.value) || 75;

    document.getElementById('sim-area-val').textContent = area.toLocaleString();
    document.getElementById('sim-sun-val').textContent = String(sun);

    const tempDrop = -(2.2 + (sun / 100) * 2.8 + Math.min(1.2, area / 4000)).toFixed(1);
    const co2Tons = ((area * 0.042) * (0.7 + sun / 200)).toFixed(1);
    const energyPct = Math.min(44, Math.round(16 + (sun / 100) * 18 + area / 500));
    const waterL = Math.round(area * 32);

    document.getElementById('out-temp').textContent = `${tempDrop}°C`;
    document.getElementById('out-co2').textContent = `${co2Tons} Tons`;
    document.getElementById('out-energy').textContent = `${energyPct}%`;
    document.getElementById('out-water').textContent = `${waterL.toLocaleString()} L`;
  }

  simArea.addEventListener('input', updateSimulator);
  simSun.addEventListener('input', updateSimulator);
  updateSimulator();

  // Pilot Modal
  const pilotModal = document.getElementById('pilot-modal');
  const pilotStatus = document.getElementById('pilot-status');
  [document.getElementById('open-pilot-btn'), document.getElementById('open-pilot-btn-2')].forEach((b) => {
    if (b) b.addEventListener('click', () => (pilotModal.hidden = false));
  });
  document.getElementById('close-pilot-btn').addEventListener('click', () => (pilotModal.hidden = true));
  pilotModal.addEventListener('click', (e) => {
    if (e.target === pilotModal) pilotModal.hidden = true;
  });

  document.getElementById('pilot-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const org = document.getElementById('p-org').value.trim();
    pilotStatus.textContent = `Spec sheet queued for ${org}. Pilot ID #AET-2026.`;
    e.target.reset();
  });
})();
