import { MapManager } from './map/map-manager.js';
import { CITY_META, LOCATIONS, DEMO_CITY_PLAN, SAFETY_DATA, COMPARISON_DATA } from './data/pune-data.js';

// ============================================================================
// URBAN//INTELLIGENCE APP CONTROLLER
// ============================================================================
class UrbanIntelligenceApp {
  constructor() {
    this.mapManager = null;
    this.currentNav = 'explore'; // 'explore' | 'scan' | 'safety' | 'compare'
    this.communityReportsCount = CITY_META.pulse.communityReports;
    this.selectedConcernCategory = 'Unsafe Area';
    this.activeLocation = null;
    this.isCityPlanGenerated = false;

    this.dom = {};
  }

  async init() {
    this.cacheDom();
    this.bindEvents();

    // Initialize MapLibre GL
    this.mapManager = new MapManager('map', {
      onLocationSelect: (location) => this.showLocationIntel(location)
    });

    try {
      await this.mapManager.init();
      console.log('URBAN//INTELLIGENCE spatial map engine online.');
    } catch (e) {
      console.error('Map initialization issue:', e);
    }
  }

  cacheDom() {
    // Navigation
    this.dom.navTabs = document.querySelectorAll('.nav-tab-btn');
    this.dom.btnToggle3d = document.getElementById('btn-toggle-3d');
    this.dom.perspectiveLabel = document.getElementById('perspective-label');
    this.dom.btnOpenReport = document.getElementById('btn-open-report');

    // Presentation Demo Chips
    this.dom.demoChips = document.querySelectorAll('.demo-step-chip');

    // Panels
    this.dom.panelCityScan = document.getElementById('panel-city-scan');
    this.dom.closeCityScan = document.getElementById('close-city-scan');
    this.dom.panelSafety = document.getElementById('panel-safety');
    this.dom.closeSafetyPanel = document.getElementById('close-safety-panel');
    this.dom.panelLocationIntel = document.getElementById('panel-location-intel');
    this.dom.closeLocationIntel = document.getElementById('close-location-intel');

    // City Scan Controls
    this.dom.scanPromptInput = document.getElementById('scan-prompt-input');
    this.dom.btnPlanCity = document.getElementById('btn-plan-city');
    this.dom.scanAnalyzing = document.getElementById('scan-analyzing');
    this.dom.scanStepLabel = document.getElementById('scan-step-label');
    this.dom.scanResults = document.getElementById('scan-results');
    this.dom.chipHackathon = document.getElementById('chip-hackathon-preset');
    this.dom.chipFood = document.getElementById('chip-food-culture');
    this.dom.chipEvening = document.getElementById('chip-evening-safe');
    this.dom.itineraryStopCards = document.querySelectorAll('.itinerary-stop-card');

    // Location Intel Elements
    this.dom.locCatBadge = document.getElementById('loc-cat-badge');
    this.dom.locTitle = document.getElementById('loc-title');
    this.dom.scoreValBig = document.getElementById('score-val-big');
    this.dom.scoreRadialText = document.getElementById('score-radial-text');
    this.dom.scoreCircleBar = document.getElementById('score-circle-bar');
    this.dom.valSafety = document.getElementById('val-safety');
    this.dom.barSafety = document.getElementById('bar-safety');
    this.dom.valAfford = document.getElementById('val-afford');
    this.dom.barAfford = document.getElementById('bar-afford');
    this.dom.valAccess = document.getElementById('val-access');
    this.dom.barAccess = document.getElementById('bar-access');
    this.dom.valCulture = document.getElementById('val-culture');
    this.dom.barCulture = document.getElementById('bar-culture');
    this.dom.valExp = document.getElementById('val-exp');
    this.dom.barExp = document.getElementById('bar-exp');
    this.dom.locWhyText = document.getElementById('loc-why-text');
    this.dom.factVisitTime = document.getElementById('fact-visit-time');
    this.dom.factCost = document.getElementById('fact-cost');
    this.dom.factConfidence = document.getElementById('fact-confidence');

    // Floating Map Controls
    this.dom.ctrlRecenter = document.getElementById('ctrl-recenter');
    this.dom.ctrlZoomIn = document.getElementById('ctrl-zoom-in');
    this.dom.ctrlZoomOut = document.getElementById('ctrl-zoom-out');

    // Modals
    this.dom.modalCompare = document.getElementById('modal-compare');
    this.dom.closeCompareModal = document.getElementById('close-compare-modal');
    this.dom.modalReport = document.getElementById('modal-report');
    this.dom.closeReportModal = document.getElementById('close-report-modal');
    this.dom.concernCatBtns = document.querySelectorAll('.concern-cat-btn');
    this.dom.reportDescInput = document.getElementById('report-desc-input');
    this.dom.btnSubmitReport = document.getElementById('btn-submit-report');
    this.dom.pulseReportsCount = document.getElementById('pulse-reports-count');

    // Toast
    this.dom.toastNotice = document.getElementById('toast-notice');
    this.dom.toastMsg = document.getElementById('toast-msg');
  }

  bindEvents() {
    // Navigation Tabs Click
    this.dom.navTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.nav;
        this.setNavigation(target);
      });
    });

    // 2D / 3D Toggle
    this.dom.btnToggle3d.addEventListener('click', () => {
      const is3D = this.mapManager.toggle3D();
      this.dom.perspectiveLabel.textContent = is3D ? '3D VIEW' : '2D VIEW';
      this.showToast(is3D ? 'Switched to 3D Spatial Perspective' : 'Switched to 2D Top-Down View');
    });

    // Presentation Demo Steps Pill
    this.dom.demoChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const step = parseInt(chip.dataset.demoStep, 10);
        this.executeDemoStep(step);
      });
    });

    // City Scan Panel Toggle & Close
    this.dom.closeCityScan.addEventListener('click', () => {
      this.dom.panelCityScan.classList.add('is-hidden');
      if (this.currentNav === 'scan') this.setNavigation('explore');
    });

    // Safety Panel Close
    this.dom.closeSafetyPanel.addEventListener('click', () => {
      this.setNavigation('explore');
    });

    // Location Intel Close
    this.dom.closeLocationIntel.addEventListener('click', () => {
      this.hideLocationIntel();
    });

    // Floating Map Controls
    this.dom.ctrlRecenter.addEventListener('click', () => {
      this.mapManager.resetToPune();
      this.showToast('Recentered to Pune Heritage Core');
    });

    this.dom.ctrlZoomIn.addEventListener('click', () => {
      this.mapManager.zoomIn();
    });

    this.dom.ctrlZoomOut.addEventListener('click', () => {
      this.mapManager.zoomOut();
    });

    // City Scan Prompt Preset Chips
    this.dom.chipHackathon.addEventListener('click', () => {
      this.dom.scanPromptInput.value = DEMO_CITY_PLAN.request;
    });

    this.dom.chipFood.addEventListener('click', () => {
      this.dom.scanPromptInput.value = 'I have 3 hours in Pune. I want authentic Maharashtrian street food and heritage temples under ₹800.';
    });

    this.dom.chipEvening.addEventListener('click', () => {
      this.dom.scanPromptInput.value = 'I have 2.5 hours tonight in Pune. I want well-lit cafe culture on FC Road and Koregaon Park, prioritizing safest walking routes.';
    });

    // Plan My City Button Action
    this.dom.btnPlanCity.addEventListener('click', () => {
      this.triggerCityScan();
    });

    // Itinerary Stop Cards Click
    this.dom.itineraryStopCards.forEach((card) => {
      card.addEventListener('click', () => {
        const stopId = card.dataset.stopId;
        this.selectItineraryStop(stopId);
      });
    });

    // Compare Modal Controls
    this.dom.closeCompareModal.addEventListener('click', () => {
      this.closeModal(this.dom.modalCompare);
      if (this.currentNav === 'compare') this.setNavigation('explore');
    });

    this.dom.modalCompare.addEventListener('click', (e) => {
      if (e.target === this.dom.modalCompare) {
        this.closeModal(this.dom.modalCompare);
        if (this.currentNav === 'compare') this.setNavigation('explore');
      }
    });

    // Report Concern Trigger
    this.dom.btnOpenReport.addEventListener('click', () => {
      this.openModal(this.dom.modalReport);
    });

    this.dom.closeReportModal.addEventListener('click', () => {
      this.closeModal(this.dom.modalReport);
    });

    this.dom.modalReport.addEventListener('click', (e) => {
      if (e.target === this.dom.modalReport) {
        this.closeModal(this.dom.modalReport);
      }
    });

    // Concern Category Selection
    this.dom.concernCatBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.dom.concernCatBtns.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        this.selectedConcernCategory = btn.dataset.cat;
      });
    });

    // Submit Report
    this.dom.btnSubmitReport.addEventListener('click', () => {
      this.submitReport();
    });
  }

  // ==========================================================================
  // NAVIGATION CONTROLLER
  // ==========================================================================
  setNavigation(navMode) {
    this.currentNav = navMode;

    // Update nav tab buttons
    this.dom.navTabs.forEach((tab) => {
      if (tab.dataset.nav === navMode) {
        tab.classList.add('is-active');
      } else {
        tab.classList.remove('is-active');
      }
    });

    if (navMode === 'explore') {
      this.dom.panelCityScan.classList.add('is-hidden');
      this.dom.panelSafety.classList.add('is-hidden');
      this.closeModal(this.dom.modalCompare);
      this.mapManager.setSafetyMode(false);
      if (this.isCityPlanGenerated) {
        this.mapManager.showCityScanRoute(DEMO_CITY_PLAN);
      }
    } else if (navMode === 'scan') {
      this.dom.panelSafety.classList.add('is-hidden');
      this.dom.panelCityScan.classList.remove('is-hidden');
      this.closeModal(this.dom.modalCompare);
      this.mapManager.setSafetyMode(false);
      if (this.isCityPlanGenerated) {
        this.mapManager.showCityScanRoute(DEMO_CITY_PLAN);
      }
    } else if (navMode === 'safety') {
      this.dom.panelCityScan.classList.add('is-hidden');
      this.dom.panelSafety.classList.remove('is-hidden');
      this.closeModal(this.dom.modalCompare);
      this.mapManager.setSafetyMode(true);
      this.hideLocationIntel();
      this.showToast('Safety Mode Active • Simulated Corridors Loaded');
    } else if (navMode === 'compare') {
      this.openModal(this.dom.modalCompare);
    }
  }

  // ==========================================================================
  // CITY SCAN HERO FLOW
  // ==========================================================================
  async triggerCityScan() {
    this.dom.btnPlanCity.disabled = true;
    this.dom.btnPlanCity.style.opacity = '0.6';
    this.dom.scanResults.style.display = 'none';
    this.dom.scanAnalyzing.style.display = 'flex';

    // Sequence of intelligent simulation steps
    const steps = [
      'Parsing temporal & budget constraints (4 Hours, ₹1500)...',
      'Scanning Pune heritage & culinary density graph...',
      'Cross-referencing safety corridors (94% low risk threshold)...',
      'Optimizing multi-modal transit graph...'
    ];

    for (let i = 0; i < steps.length; i++) {
      this.dom.scanStepLabel.textContent = steps[i];
      await new Promise((r) => setTimeout(r, 320));
    }

    this.dom.scanAnalyzing.style.display = 'none';
    this.dom.scanResults.style.display = 'flex';
    this.dom.btnPlanCity.disabled = false;
    this.dom.btnPlanCity.style.opacity = '1';
    this.isCityPlanGenerated = true;

    // Animate route onto the map!
    this.mapManager.showCityScanRoute(DEMO_CITY_PLAN);

    this.showToast('City Plan Synthesized • 4 Stops across Pune');
  }

  selectItineraryStop(stopId) {
    // Highlight stop card
    this.dom.itineraryStopCards.forEach((card) => {
      if (card.dataset.stopId === stopId) {
        card.classList.add('is-active');
      } else {
        card.classList.remove('is-active');
      }
    });

    // Select on map
    this.mapManager.selectLocation(stopId, true);
  }

  // ==========================================================================
  // LOCATION INTELLIGENCE PANEL (RIGHT SIDE)
  // ==========================================================================
  showLocationIntel(loc) {
    this.activeLocation = loc;

    this.dom.locCatBadge.textContent = loc.category.toUpperCase();
    this.dom.locTitle.textContent = loc.name;

    // Score counters and animations
    this.dom.scoreValBig.textContent = loc.urbanScore;
    this.dom.scoreRadialText.textContent = loc.urbanScore;

    // Radial circle offset: 157 is circumference for r=25
    const dashOffset = 157 - (157 * loc.urbanScore) / 100;
    this.dom.scoreCircleBar.style.strokeDashoffset = dashOffset;

    // Sub-scores
    this.dom.valSafety.textContent = loc.scores.safety;
    this.dom.barSafety.style.width = `${loc.scores.safety}%`;

    this.dom.valAfford.textContent = loc.scores.affordability;
    this.dom.barAfford.style.width = `${loc.scores.affordability}%`;

    this.dom.valAccess.textContent = loc.scores.accessibility;
    this.dom.barAccess.style.width = `${loc.scores.accessibility}%`;

    this.dom.valCulture.textContent = loc.scores.culture;
    this.dom.barCulture.style.width = `${loc.scores.culture}%`;

    this.dom.valExp.textContent = loc.scores.experience;
    this.dom.barExp.style.width = `${loc.scores.experience}%`;

    // Why this place text
    this.dom.locWhyText.textContent = loc.whyThisPlace;

    // Facts
    this.dom.factVisitTime.textContent = loc.visitTime;
    this.dom.factCost.textContent = loc.cost;
    this.dom.factConfidence.textContent = loc.confidence;

    // Reveal panel
    this.dom.panelLocationIntel.classList.remove('is-hidden');
  }

  hideLocationIntel() {
    this.dom.panelLocationIntel.classList.add('is-hidden');
    this.mapManager.clearSelection();
  }

  // ==========================================================================
  // COMMUNITY REPORT CONCERN
  // ==========================================================================
  submitReport() {
    const desc = this.dom.reportDescInput.value.trim() || 'Illumination issue reported near transit node';
    this.communityReportsCount += 1;
    this.dom.pulseReportsCount.textContent = this.communityReportsCount;

    // Pin marker to map
    const newReport = {
      category: this.selectedConcernCategory,
      description: desc,
      coordinates: [73.8540, 18.5210] // Near city center
    };

    this.mapManager.addReportMarker(newReport);
    this.closeModal(this.dom.modalReport);
    this.dom.reportDescInput.value = '';

    this.showToast('Report added to City Intelligence. Community count updated.');
  }

  // ==========================================================================
  // MODAL HELPERS
  // ==========================================================================
  openModal(modalEl) {
    modalEl.classList.remove('is-hidden');
  }

  closeModal(modalEl) {
    modalEl.classList.add('is-hidden');
  }

  // ==========================================================================
  // TOAST NOTIFICATIONS
  // ==========================================================================
  showToast(msg) {
    this.dom.toastMsg.textContent = msg;
    this.dom.toastNotice.classList.add('is-visible');

    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      this.dom.toastNotice.classList.remove('is-visible');
    }, 3200);
  }

  // ==========================================================================
  // STEP-BY-STEP DEMO PRESENTATION CONTROLLER (FOR JUDGES & 2-MIN RUN)
  // Exact Journey from Prompt Section 16:
  // Step 1: Open URBAN//INTELLIGENCE. Show Pune map immediately.
  // Step 2: Open CITY SCAN with user prompt.
  // Step 3 & 4: Click PLAN MY CITY & show generated route.
  // Step 5: Click one recommended location (Shaniwar Wada) & open panel.
  // Step 6: Switch to SAFETY (show safety layer & alternative safer route).
  // Step 7: Open COMPARE (show Best vs Worst location comparison).
  // Step 8: Return to main map.
  // ==========================================================================
  async executeDemoStep(stepNumber) {
    this.dom.demoChips.forEach((chip) => {
      if (parseInt(chip.dataset.demoStep, 10) === stepNumber) {
        chip.classList.add('is-active');
      } else {
        chip.classList.remove('is-active');
      }
    });

    switch (stepNumber) {
      case 1:
        // Main Pune Map Explore
        this.setNavigation('explore');
        this.hideLocationIntel();
        this.mapManager.resetToPune();
        this.showToast('Step 1: Pune City Intelligence Core');
        break;

      case 2:
        // Open City Scan
        this.setNavigation('scan');
        this.hideLocationIntel();
        this.dom.scanPromptInput.value = DEMO_CITY_PLAN.request;
        this.showToast('Step 2: City Scan Prompt Ready');
        break;

      case 3:
        // Trigger Plan My City + Select Location
        this.setNavigation('scan');
        if (!this.isCityPlanGenerated) {
          await this.triggerCityScan();
        }
        // Select Shaniwar Wada
        const shaniwar = LOCATIONS.find((l) => l.id === 'shaniwar-wada');
        if (shaniwar) {
          this.selectItineraryStop('shaniwar-wada');
        }
        this.showToast('Step 3: Shaniwar Wada Intelligence & Score 91');
        break;

      case 4:
        // Safety Intelligence Mode
        this.setNavigation('safety');
        this.showToast('Step 4: Safety Corridors & Safer Alternative Route');
        break;

      case 5:
        // Best vs Worst Comparison
        this.setNavigation('compare');
        this.showToast('Step 5: Best vs Worst Location Benchmark');
        break;

      default:
        this.setNavigation('explore');
    }
  }
}

// Instantiate on DOM load
window.addEventListener('DOMContentLoaded', () => {
  const app = new UrbanIntelligenceApp();
  app.init();
  window.urbanApp = app; // Accessible in console for quick testing
});
