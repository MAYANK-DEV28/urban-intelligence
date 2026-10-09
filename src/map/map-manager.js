// ============================================================================
// URBAN//INTELLIGENCE — LOCAL PUNE SPATIAL MAP ENGINE
// 100% Local, zero-dependency, high-fidelity interactive vector map of Pune
// Guarantees immediate visible rendering with rich roads, river, parks, areas & markers
// ============================================================================

import { CITY_META, LOCATIONS, DEMO_CITY_PLAN, SAFETY_DATA } from '../data/pune-data.js';

export class MapManager {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    this.onLocationSelect = options.onLocationSelect || (() => {});
    
    // Transform State (Pan & Zoom)
    this.viewBox = { width: 1600, height: 1000 };
    this.scale = 1.0;
    this.minScale = 0.65;
    this.maxScale = 2.8;
    this.translateX = 0;
    this.translateY = 0;
    
    // Default center offset (Focuses on Central Pune / Heritage core)
    this.defaultTranslateX = 0;
    this.defaultTranslateY = 0;
    this.defaultScale = 1.0;

    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
    this.is3D = false;
    this.selectedLocationId = null;
    this.safetyActive = false;
    this.routeActive = false;

    // DOM references inside map
    this.svg = null;
    this.mapViewport = null;
    this.markersContainer = null;
    this.routeGroup = null;
    this.safetyGroup = null;
  }

  async init() {
    this.container.innerHTML = '';
    this.buildMapDOM();
    this.bindInteractions();
    this.renderMarkers(LOCATIONS);
    this.centerOnPune();
    return Promise.resolve(this);
  }

  // --------------------------------------------------------------------------
  // DOM BUILDER: SVG Vector Layers of Pune
  // --------------------------------------------------------------------------
  buildMapDOM() {
    this.container.className = 'urban-vector-map-wrapper';

    const wrapper = document.createElement('div');
    wrapper.className = 'map-spatial-stage';
    wrapper.id = 'map-spatial-stage';

    wrapper.innerHTML = `
      <svg id="pune-vector-svg" class="pune-map-svg" viewBox="0 0 ${this.viewBox.width} ${this.viewBox.height}" preserveAspectRatio="xMidYMid meet">
        <defs>
          <!-- Subtle Road & Water Filters -->
          <filter id="soft-shadow" x="-8%" y="-8%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="rgba(15,23,42,0.12)" />
          </filter>
          <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#00E5FF" flood-opacity="0.8" />
          </filter>
          <filter id="safer-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#10B981" flood-opacity="0.85" />
          </filter>

          <!-- Linear Gradients -->
          <linearGradient id="river-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#BAE6FD" />
            <stop offset="50%" stop-color="#93C5FD" />
            <stop offset="100%" stop-color="#60A5FA" />
          </linearGradient>

          <linearGradient id="route-cyan-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#00E5FF" />
            <stop offset="100%" stop-color="#00F2FE" />
          </linearGradient>

          <!-- Pattern for Urban Blocks -->
          <pattern id="urban-grid-dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#E2E8F0" />
          </pattern>
        </defs>

        <!-- 1. BASE TERRAIN (Warm white / light gray) -->
        <rect width="100%" height="100%" fill="#F8FAFC" />
        <rect width="100%" height="100%" fill="url(#urban-grid-dots)" opacity="0.6" />

        <!-- 2. NEIGHBORHOOD / DISTRICT SHAPES (Subtle tonal boundaries) -->
        <g id="district-zones" class="layer-districts">
          <!-- Shivajinagar -->
          <polygon points="460,250 680,240 680,380 480,380" fill="#F1F5F9" stroke="#E2E8F0" stroke-width="1.5" />
          <text x="560" y="320" class="district-label">SHIVAJINAGAR</text>

          <!-- Deccan Gymkhana -->
          <polygon points="340,430 490,430 470,590 320,580" fill="#ECFDF5" stroke="#D1FAE5" stroke-width="1.5" />
          <text x="400" y="520" class="district-label">DECCAN</text>

          <!-- Central Heritage Peths (Shaniwar, Budhwar, Kasba) -->
          <polygon points="520,430 730,430 720,640 510,640" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5" />
          <text x="610" y="515" class="district-label">HERITAGE CORE</text>

          <!-- Swargate & Saras Baug Zone -->
          <polygon points="490,700 730,700 720,860 480,860" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5" />
          <text x="630" y="760" class="district-label">SWARGATE</text>

          <!-- Camp (Pune Cantonment) -->
          <polygon points="840,510 1040,520 1020,720 830,710" fill="#FAF5FF" stroke="#E9D5FF" stroke-width="1.5" />
          <text x="930" y="620" class="district-label">CAMP</text>

          <!-- Koregaon Park -->
          <polygon points="1020,420 1220,430 1200,560 1000,550" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="1.5" />
          <text x="1110" y="500" class="district-label">KOREGAON PARK</text>

          <!-- Kalyani Nagar -->
          <polygon points="1160,300 1340,310 1320,420 1150,410" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5" />
          <text x="1240" y="370" class="district-label">KALYANI NAGAR</text>

          <!-- Viman Nagar -->
          <polygon points="1320,180 1520,190 1500,320 1310,310" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5" />
          <text x="1410" y="250" class="district-label">VIMAN NAGAR</text>
        </g>

        <!-- 3. PARKS AND WATER BODIES (Soft green & subtle blue) -->
        <g id="parks-and-greenery" class="layer-parks">
          <!-- Saras Baug Peshwe Lake & Gardens -->
          <ellipse cx="570" cy="800" rx="60" ry="36" fill="#BBF7D0" stroke="#86EFAC" stroke-width="2" />
          <ellipse cx="570" cy="800" rx="38" ry="20" fill="#BAE6FD" stroke="#93C5FD" stroke-width="1.5" />
          <circle cx="570" cy="800" r="8" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5" />
          <text x="570" y="830" class="map-feature-label">Saras Baug</text>

          <!-- Sambhaji Park / Riverfront Walkway -->
          <path d="M 460 450 Q 480 480 480 520 L 450 520 Q 440 480 440 450 Z" fill="#BBF7D0" stroke="#86EFAC" stroke-width="1.5" />
          <text x="460" y="475" class="map-feature-label">Sambhaji Udyan</text>

          <!-- Osho Teerth Park (Koregaon Park) -->
          <ellipse cx="1120" cy="510" rx="50" ry="22" fill="#BBF7D0" stroke="#86EFAC" stroke-width="1.5" />
          <text x="1120" y="525" class="map-feature-label">Osho Park</text>

          <!-- Empress Botanical Gardens (Camp) -->
          <rect x="990" y="650" width="70" height="45" rx="10" fill="#BBF7D0" stroke="#86EFAC" stroke-width="1.5" />
          <text x="1025" y="675" class="map-feature-label">Empress Gardens</text>

          <!-- Pune University Woods (Northwest) -->
          <ellipse cx="320" cy="240" rx="65" ry="40" fill="#DCFCE7" stroke="#86EFAC" stroke-width="1.5" />
          <text x="320" y="245" class="map-feature-label">SPPU Campus</text>
        </g>

        <!-- 4. RIVERS: MULA & MUTHA CONFLUENCE (SANGAM) -->
        <g id="waterways" class="layer-water">
          <!-- Mutha River (Southwest past Deccan/Shaniwar to Sangam) -->
          <path d="M 120 780 C 260 700 360 620 420 540 C 470 480 540 430 650 390 C 690 380 710 380 720 380"
                fill="none" stroke="url(#river-gradient)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Mula River (Northwest past Aundh/Khadki to Sangam) -->
          <path d="M 140 180 C 300 220 480 280 620 330 C 670 350 700 370 720 380"
                fill="none" stroke="url(#river-gradient)" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Joined Mula-Mutha River (Flowing East through Sangam, Bund Garden, Koregaon Park) -->
          <path d="M 720 380 C 820 390 920 405 1060 415 C 1180 425 1320 410 1580 430"
                fill="none" stroke="url(#river-gradient)" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" />

          <!-- River centerline shimmer -->
          <path d="M 120 780 C 260 700 360 620 420 540 C 470 480 540 430 650 390 C 690 380 710 380 720 380 C 820 390 920 405 1060 415 C 1180 425 1320 410 1580 430"
                fill="none" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round" opacity="0.6" />

          <!-- Water label -->
          <text x="880" y="385" class="river-label">Mula-Mutha River</text>
        </g>

        <!-- 5. BRIDGES (Connecting key river corridors) -->
        <g id="bridges" class="layer-bridges">
          <!-- Sambhaji Bridge (Lakdi Pul) -->
          <line x1="430" y1="510" x2="455" y2="525" stroke="#64748B" stroke-width="7" stroke-linecap="butt" />
          <line x1="430" y1="510" x2="455" y2="525" stroke="#FFFFFF" stroke-width="3" stroke-linecap="butt" />

          <!-- Shivaji Bridge (near Shaniwar Wada) -->
          <line x1="585" y1="415" x2="600" y2="435" stroke="#64748B" stroke-width="8" stroke-linecap="butt" />
          <line x1="585" y1="415" x2="600" y2="435" stroke="#FFFFFF" stroke-width="4" stroke-linecap="butt" />

          <!-- Dengle Bridge (Sangam) -->
          <line x1="680" y1="370" x2="685" y2="395" stroke="#64748B" stroke-width="7" stroke-linecap="butt" />

          <!-- Bund Garden Bridge -->
          <line x1="910" y1="390" x2="920" y2="420" stroke="#64748B" stroke-width="8" stroke-linecap="butt" />
          <line x1="910" y1="390" x2="920" y2="420" stroke="#FFFFFF" stroke-width="4" stroke-linecap="butt" />

          <!-- Kalyani Nagar Bridge -->
          <line x1="1190" y1="405" x2="1205" y2="435" stroke="#64748B" stroke-width="8" stroke-linecap="butt" />
          <line x1="1190" y1="405" x2="1205" y2="435" stroke="#FFFFFF" stroke-width="4" stroke-linecap="butt" />
        </g>

        <!-- 6. ROAD NETWORK (Hierarchical line weights & colors) -->
        <g id="road-network" class="layer-roads">
          <!-- SECONDARY ROADS (Lighter and thinner #CBD5E1 / #E2E8F0) -->
          <!-- Deccan inner grid -->
          <path d="M 360 460 L 460 460 M 360 500 L 460 500 M 360 540 L 460 540" stroke="#E2E8F0" stroke-width="3" />
          <!-- Old Peth grid lanes -->
          <path d="M 540 460 L 700 460 M 540 500 L 700 500 M 540 540 L 700 540 M 540 580 L 700 580 M 540 620 L 700 620" stroke="#E2E8F0" stroke-width="3" />
          <!-- Camp cross streets -->
          <path d="M 860 550 L 1000 550 M 860 620 L 1000 620 M 860 670 L 1000 670" stroke="#E2E8F0" stroke-width="3.5" />
          <!-- Koregaon Park Lanes 1 to 7 -->
          <path d="M 1040 450 L 1040 540 M 1080 450 L 1080 540 M 1120 450 L 1120 540 M 1160 450 L 1160 540" stroke="#E2E8F0" stroke-width="3" />
          <!-- Kalyani Nagar / Viman lanes -->
          <path d="M 1200 340 L 1320 340 M 1360 220 L 1480 220 M 1360 260 L 1480 260" stroke="#E2E8F0" stroke-width="3" />

          <!-- PRIMARY ARTERIAL ROADS (Slightly darker and thicker #94A3B8 with casing) -->

          <!-- 1. Fergusson College (FC) Road -->
          <path d="M 480 320 L 420 480 L 410 560 L 390 620" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 480 320 L 420 480 L 410 560 L 390 620" stroke="#CBD5E1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />

          <!-- 2. Jangli Maharaj (JM) Road -->
          <path d="M 550 320 L 480 450 L 460 560 L 440 630" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 550 320 L 480 450 L 460 560 L 440 630" stroke="#CBD5E1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />

          <!-- 3. Shivaji Road & Bajirao Road (Old City Spine) -->
          <path d="M 590 420 L 600 490 L 630 560 L 620 770" stroke="#64748B" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 590 420 L 600 490 L 630 560 L 620 770" stroke="#F8FAFC" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />

          <!-- 4. Laxmi Road (East-West Shopping Arterial) -->
          <path d="M 440 560 L 570 550 L 730 560 L 860 580" stroke="#94A3B8" stroke-width="7" stroke-linecap="round" />
          <path d="M 440 560 L 570 550 L 730 560 L 860 580" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round" />

          <!-- 5. Tilak Road (Swargate to Alka Talkies) -->
          <path d="M 440 590 L 520 680 L 620 770" stroke="#94A3B8" stroke-width="7" stroke-linecap="round" />
          <path d="M 440 590 L 520 680 L 620 770" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round" />

          <!-- 6. Karve Road (Deccan to Kothrud) -->
          <path d="M 410 560 L 320 630 L 160 720" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" />
          <path d="M 410 560 L 320 630 L 160 720" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round" />

          <!-- 7. Bund Garden Road & Pune-Nagar Road (Northeast to Aga Khan & Viman Nagar) -->
          <path d="M 760 410 L 910 390 L 1080 340 L 1260 270 L 1460 200 L 1580 180" stroke="#64748B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M 760 410 L 910 390 L 1080 340 L 1260 270 L 1460 200 L 1580 180" stroke="#F8FAFC" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />

          <!-- 8. Koregaon Park North Main Road -->
          <path d="M 920 430 L 1060 450 L 1220 460 L 1380 470" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" />
          <path d="M 920 430 L 1060 450 L 1220 460 L 1380 470" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round" />

          <!-- 9. Camp MG Road & East Street -->
          <path d="M 840 490 L 940 580 L 950 720 L 970 850" stroke="#94A3B8" stroke-width="8" stroke-linecap="round" />
          <path d="M 840 490 L 940 580 L 950 720 L 970 850" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round" />

          <!-- 10. Sinhagad Road (Southwards along Mutha) -->
          <path d="M 620 770 L 560 840 L 420 950" stroke="#94A3B8" stroke-width="7" stroke-linecap="round" />
          <path d="M 620 770 L 560 840 L 420 950" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round" />

          <!-- Road Labels -->
          <text x="390" y="490" class="road-name-label" transform="rotate(-70 390 490)">FC ROAD</text>
          <text x="470" y="470" class="road-name-label" transform="rotate(-65 470 470)">JM ROAD</text>
          <text x="615" y="650" class="road-name-label" transform="rotate(85 615 650)">SHIVAJI ROAD</text>
          <text x="1100" y="325" class="road-name-label" transform="rotate(-20 1100 325)">NAGAR ROAD</text>
          <text x="965" y="660" class="road-name-label" transform="rotate(85 965 660)">MG ROAD (CAMP)</text>
          <text x="1140" y="445" class="road-name-label">NORTH MAIN RD</text>
        </g>

        <!-- 7. SAFETY CORRIDOR OVERLAYS (Toggled in Safety Mode) -->
        <g id="safety-zones-layer" class="layer-safety" opacity="0" style="transition: opacity 0.4s ease;">
          <!-- Green Zones (Low Reported Risk) -->
          <!-- FC Road & Deccan Student Corridor -->
          <polygon points="350,420 480,410 470,580 340,580" fill="#10B981" fill-opacity="0.22" stroke="#10B981" stroke-width="2.5" stroke-dasharray="4,2" />
          <text x="410" y="440" class="safety-zone-tag" fill="#059669">LOW RISK (93)</text>

          <!-- Koregaon Park Lifestyle Belt -->
          <polygon points="1020,430 1220,440 1200,560 1000,550" fill="#10B981" fill-opacity="0.22" stroke="#10B981" stroke-width="2.5" stroke-dasharray="4,2" />
          <text x="1110" y="450" class="safety-zone-tag" fill="#059669">LOW RISK (90)</text>

          <!-- Amber Zones (Caution / Congestion) -->
          <!-- Old City Bazaar District -->
          <polygon points="520,440 710,440 700,630 520,630" fill="#F59E0B" fill-opacity="0.22" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4,2" />
          <text x="610" y="460" class="safety-zone-tag" fill="#D97706">CAUTION (74)</text>

          <!-- Swargate Transit Interchanges -->
          <polygon points="500,710 720,710 710,850 490,850" fill="#F59E0B" fill-opacity="0.22" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4,2" />
          <text x="610" y="730" class="safety-zone-tag" fill="#D97706">CAUTION (68)</text>

          <!-- Red Zone (Monitored Incident Risk) -->
          <!-- Outer Shivajinagar Rail Yard & Underpass -->
          <polygon points="690,320 830,330 820,410 680,400" fill="#EF4444" fill-opacity="0.25" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="4,2" />
          <text x="750" y="360" class="safety-zone-tag" fill="#DC2626">MONITORED RISK (52)</text>

          <!-- SAFER ROUTE VISUALIZATION -->
          <!-- Direct route (cuts through unlit rail underpass) -->
          <path id="route-danger-direct" d="M 600 490 L 680 400 L 760 360 L 890 390 L 940 580"
                fill="none" stroke="#F59E0B" stroke-width="4" stroke-dasharray="6,4" opacity="0.8" />

          <!-- SAFER ROUTE (Follows well-lit arterial corridor with CCTV) -->
          <path id="route-safety-green" d="M 600 490 L 640 450 L 760 410 L 890 390 L 920 430 L 940 580"
                fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#safer-glow)" />
        </g>

        <!-- 8. CITY SCAN HERO ROUTE (Animated glowing cyan line) -->
        <g id="city-scan-route-layer" class="layer-route" opacity="0" style="transition: opacity 0.4s ease;">
          <!-- Glowing background line -->
          <path id="city-scan-glow-path"
                d="M 600 490 L 570 550 L 630 560 L 450 520 L 420 480 L 440 600 L 570 800"
                fill="none" stroke="#00E5FF" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="0.5" filter="url(#route-glow)" />

          <!-- Crisp foreground line with animated stroke dash -->
          <path id="city-scan-main-path" class="animated-route-stroke"
                d="M 600 490 L 570 550 L 630 560 L 450 520 L 420 480 L 440 600 L 570 800"
                fill="none" stroke="url(#route-cyan-grad)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Route Sequence Direction Arrows / Badges -->
          <g id="route-waypoints"></g>
        </g>
      </svg>

      <!-- 9. HTML OVERLAY MARKERS CONTAINER (Category Markers with Icons & Scores) -->
      <div id="spatial-markers-overlay" class="markers-overlay-container"></div>
    `;

    this.container.appendChild(wrapper);

    this.svg = document.getElementById('pune-vector-svg');
    this.mapViewport = document.getElementById('map-spatial-stage');
    this.markersContainer = document.getElementById('spatial-markers-overlay');
    this.routeGroup = document.getElementById('city-scan-route-layer');
    this.safetyGroup = document.getElementById('safety-zones-layer');
  }

  // --------------------------------------------------------------------------
  // INTERACTION: PAN, ZOOM, DRAG & TILT
  // --------------------------------------------------------------------------
  bindInteractions() {
    // Mouse drag to pan
    this.container.addEventListener('mousedown', (e) => {
      // Ignore if clicking directly on interactive marker
      if (e.target.closest('.urban-category-marker')) return;
      this.isDragging = true;
      this.startX = e.clientX - this.translateX;
      this.startY = e.clientY - this.translateY;
      this.container.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      this.translateX = e.clientX - this.startX;
      this.translateY = e.clientY - this.startY;
      this.applyTransform();
    });

    window.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.container.style.cursor = 'grab';
      }
    });

    // Mouse wheel to zoom smoothly
    this.container.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
      this.zoomBy(zoomFactor, e.clientX, e.clientY);
    }, { passive: false });

    // Touch events for mobile/tablet
    let touchStartX = 0;
    let touchStartY = 0;
    this.container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        touchStartX = e.touches[0].clientX - this.translateX;
        touchStartY = e.touches[0].clientY - this.translateY;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!this.isDragging || e.touches.length !== 1) return;
      this.translateX = e.touches[0].clientX - touchStartX;
      this.translateY = e.touches[0].clientY - touchStartY;
      this.applyTransform();
    }, { passive: true });

    window.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  zoomBy(factor, originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
    const prevScale = this.scale;
    let newScale = this.scale * factor;
    newScale = Math.max(this.minScale, Math.min(this.maxScale, newScale));

    // Anchor zoom around cursor position
    const rect = this.container.getBoundingClientRect();
    const cx = originX - rect.left;
    const cy = originY - rect.top;

    this.translateX = cx - (cx - this.translateX) * (newScale / prevScale);
    this.translateY = cy - (cy - this.translateY) * (newScale / prevScale);
    this.scale = newScale;

    this.applyTransform();
  }

  applyTransform(transition = false) {
    if (!this.mapViewport) return;
    
    if (transition) {
      this.mapViewport.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => {
        if (this.mapViewport) this.mapViewport.style.transition = 'none';
      }, 450);
    } else {
      this.mapViewport.style.transition = 'none';
    }

    const tiltStr = this.is3D ? 'perspective(1200px) rotateX(24deg) translateY(-25px)' : 'none';
    this.mapViewport.style.transform = `translate(${this.translateX}px, ${this.translateY}px) scale(${this.scale}) ${tiltStr}`;
  }

  centerOnPune() {
    const rect = this.container.getBoundingClientRect();
    // SVG coordinate for Central Pune is approx (650, 520)
    // Scale 1.0 means SVG width=1600, height=1000
    this.scale = 1.05;
    this.translateX = (rect.width / 2) - 660 * this.scale;
    this.translateY = (rect.height / 2) - 530 * this.scale;
    this.applyTransform(true);
  }

  // --------------------------------------------------------------------------
  // CATEGORY MARKERS: FOOD, HERITAGE, PARK, CULTURE, HOTEL
  // Replaces arbitrary 01,02,03,04 with meaningful, interactive intelligence markers
  // --------------------------------------------------------------------------
  renderMarkers(locations) {
    this.markersContainer.innerHTML = '';

    // Relative SVG coordinates for recognizable Pune landmarks
    const coordsMap = {
      'shaniwar-wada': { x: 600, y: 490, category: 'HERITAGE', icon: '🏛️', color: '#0284C7' },
      'local-food-stop': { x: 570, y: 550, category: 'FOOD', icon: '🍲', color: '#EA580C' },
      'dagdusheth': { x: 630, y: 560, category: 'CULTURE', icon: '🛕', color: '#D97706' },
      'fc-road': { x: 420, y: 480, category: 'FOOD', icon: '☕', color: '#8B5CF6' },
      'saras-baug': { x: 570, y: 800, category: 'PARK', icon: '🌳', color: '#16A34A' },
      'camp-mg-road': { x: 940, y: 600, category: 'FOOD', icon: '🥖', color: '#D97706' },
      'koregaon-park': { x: 1120, y: 460, category: 'HOTEL', icon: '🏨', color: '#0284C7' },
      'aga-khan-palace': { x: 1260, y: 270, category: 'HERITAGE', icon: '🏛️', color: '#0284C7' },
      'viman-nagar': { x: 1420, y: 210, category: 'HOTEL', icon: '✈️', color: '#0284C7' }
    };

    locations.forEach((loc) => {
      const coord = coordsMap[loc.id] || { x: 650, y: 520, category: 'HERITAGE', icon: '📍', color: '#00E5FF' };

      const markerEl = document.createElement('div');
      markerEl.className = 'urban-category-marker';
      markerEl.dataset.id = loc.id;
      markerEl.style.left = `${coord.x}px`;
      markerEl.style.top = `${coord.y}px`;

      markerEl.innerHTML = `
        <div class="category-badge" style="--badge-accent: ${coord.color}">
          <span class="badge-icon">${coord.icon}</span>
          <span class="badge-tag">${coord.category}</span>
          <span class="badge-score">${loc.urbanScore}</span>
        </div>
        <div class="marker-location-title">${loc.shortName || loc.name}</div>
        <div class="marker-hover-card">
          <div class="hover-head">
            <strong>${loc.name}</strong>
            <span class="hover-score">${loc.urbanScore}/100</span>
          </div>
          <p class="hover-why">${loc.whyThisPlace}</p>
          <div class="hover-meta">
            <span>⏱️ ${loc.visitTime}</span>
            <span>💰 ${loc.cost}</span>
          </div>
        </div>
      `;

      markerEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.selectLocation(loc.id);
      });

      this.markersContainer.appendChild(markerEl);
    });
  }

  selectLocation(locationId) {
    this.selectedLocationId = locationId;

    // Highlight active marker
    const allMarkers = this.markersContainer.querySelectorAll('.urban-category-marker');
    allMarkers.forEach((m) => {
      if (m.dataset.id === locationId) {
        m.classList.add('is-active');
        m.style.zIndex = '60';
      } else {
        m.classList.remove('is-active');
        m.style.zIndex = '10';
      }
    });

    // Smoothly pan towards selected landmark
    const target = LOCATIONS.find((l) => l.id === locationId);
    if (target) {
      const activeEl = this.markersContainer.querySelector(`.urban-category-marker[data-id="${locationId}"]`);
      if (activeEl) {
        const x = parseFloat(activeEl.style.left);
        const y = parseFloat(activeEl.style.top);
        const rect = this.container.getBoundingClientRect();
        this.scale = Math.max(1.25, this.scale);
        this.translateX = (rect.width / 2) - x * this.scale;
        this.translateY = (rect.height / 2) - y * this.scale;
        this.applyTransform(true);
      }
      this.onLocationSelect(target);
    }
  }

  clearSelection() {
    this.selectedLocationId = null;
    const allMarkers = this.markersContainer.querySelectorAll('.urban-category-marker');
    allMarkers.forEach((m) => {
      m.classList.remove('is-active');
      m.style.zIndex = '10';
    });
  }

  // --------------------------------------------------------------------------
  // CITY SCAN ROUTE ANIMATION
  // Shaniwar Wada -> Local Food Stop -> Dagdusheth -> FC Road -> Saras Baug
  // --------------------------------------------------------------------------
  showCityScanRoute(planData = DEMO_CITY_PLAN) {
    this.routeActive = true;
    if (this.routeGroup) {
      this.routeGroup.style.opacity = '1';
    }

    // Trigger stroke dash animation
    const path = document.getElementById('city-scan-main-path');
    if (path) {
      const length = path.getTotalLength ? path.getTotalLength() : 1200;
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.getBoundingClientRect(); // trigger reflow
      path.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1)';
      path.style.strokeDashoffset = '0';
    }

    // Smooth camera framing around route
    const rect = this.container.getBoundingClientRect();
    this.scale = 1.15;
    this.translateX = (rect.width / 2) - 540 * this.scale;
    this.translateY = (rect.height / 2) - 580 * this.scale;
    this.applyTransform(true);
  }

  hideCityScanRoute() {
    this.routeActive = false;
    if (this.routeGroup) {
      this.routeGroup.style.opacity = '0';
    }
  }

  // --------------------------------------------------------------------------
  // SAFETY INTELLIGENCE MODE
  // --------------------------------------------------------------------------
  setSafetyMode(active = true) {
    this.safetyActive = active;
    if (this.safetyGroup) {
      this.safetyGroup.style.opacity = active ? '1' : '0';
    }

    if (active) {
      this.hideCityScanRoute();
      // Center view on safety corridor
      const rect = this.container.getBoundingClientRect();
      this.scale = 1.1;
      this.translateX = (rect.width / 2) - 680 * this.scale;
      this.translateY = (rect.height / 2) - 490 * this.scale;
      this.applyTransform(true);
    }
  }

  // --------------------------------------------------------------------------
  // CONTROLS: ZOOM IN (+), ZOOM OUT (-), RECENTER, 3D
  // --------------------------------------------------------------------------
  zoomIn() {
    this.zoomBy(1.25);
  }

  zoomOut() {
    this.zoomBy(0.8);
  }

  resetToPune() {
    this.centerOnPune();
  }

  toggle3D() {
    this.is3D = !this.is3D;
    this.applyTransform(true);
    return this.is3D;
  }

  // Dynamic Community Hazard Marker
  addReportMarker(report) {
    const el = document.createElement('div');
    el.className = 'urban-category-marker report-marker-live';
    el.style.left = '600px';
    el.style.top = '510px';
    el.innerHTML = `
      <div class="category-badge" style="--badge-accent: #EF4444; background: #FEF2F2; border-color: #EF4444;">
        <span class="badge-icon">⚠️</span>
        <span class="badge-tag" style="color: #DC2626;">HAZARD</span>
      </div>
      <div class="marker-location-title" style="color: #DC2626;">${report.category}</div>
      <div class="marker-hover-card">
        <div class="hover-head">
          <strong style="color: #DC2626;">Reported Incident</strong>
          <span class="hover-score">Active</span>
        </div>
        <p class="hover-why">${report.description}</p>
        <span style="font-size: 10px; color: #64748B;">Just now • Community Telemetry</span>
      </div>
    `;

    this.markersContainer.appendChild(el);

    // Focus on report
    this.selectLocation('shaniwar-wada');
  }
}
