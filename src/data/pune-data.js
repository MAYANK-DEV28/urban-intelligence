// ============================================================================
// URBAN//INTELLIGENCE — DEMO DATA ARCHITECTURE (PUNE, INDIA)
// Modular intelligence signals designed for future API integration
// ============================================================================

export const CITY_META = {
  name: "Pune",
  country: "India",
  state: "Maharashtra",
  tagline: "Oxford of the East • Cultural & IT Capital",
  center: [73.8567, 18.5204], // [lng, lat]
  defaultZoom: 13.5,
  defaultPitch: 35,
  defaultBearing: -12,
  pulse: {
    temperature: "28°C",
    condition: "Clear Sky",
    traffic: "Moderate",
    trafficNote: "Peak evening flow easing along JM Rd & FC Rd",
    airQuality: "Good (AQI 62)",
    communityReports: 12,
    lastSync: "Just now"
  }
};

export const LOCATIONS = [
  {
    id: "shaniwar-wada",
    name: "Shaniwar Wada",
    shortName: "Shaniwar Wada",
    tagline: "Historic seat of the Peshwa Empire",
    category: "Heritage",
    categoryColor: "#00E5FF", // Cyan accent
    coordinates: [73.8553, 18.5196],
    urbanScore: 91,
    scores: {
      safety: 89,
      affordability: 94,
      accessibility: 91,
      culture: 98,
      experience: 93,
      cleanliness: 82
    },
    whyThisPlace: "Strong cultural value, affordable entry and high accessibility make this a strong match for your current trip.",
    visitTime: "45 min",
    cost: "₹30",
    costNum: 30,
    confidence: "High",
    crowdLevel: "Moderate (Peak: 4:30 PM)",
    highlights: ["18th-century Dilli Darwaza", "Fountain complex", "ASI heritage protection"],
    safetyNotes: "Dedicated security perimeter, ticketed entry, well-lit surrounding promenade."
  },
  {
    id: "local-food-stop",
    name: "Local Food Stop (Joshi Wadewale & ABC)",
    shortName: "Local Food Stop",
    tagline: "Iconic Puneri street culinary landmark",
    category: "Food",
    categoryColor: "#F59E0B",
    coordinates: [73.8530, 18.5178],
    urbanScore: 88,
    scores: {
      safety: 86,
      affordability: 96,
      accessibility: 89,
      culture: 90,
      experience: 91,
      cleanliness: 80
    },
    whyThisPlace: "Authentic Puneri flavors with instant service, extremely high local footfall, and budget-friendly authenticity.",
    visitTime: "45 min",
    cost: "₹250",
    costNum: 250,
    confidence: "High",
    crowdLevel: "Active & vibrant",
    highlights: ["Crispy authentic Wada Pav", "Misal Pav with rassa", "Kothimbir Vadi"],
    safetyNotes: "Dense daytime pedestrian activity; active shopkeeper vigilance."
  },
  {
    id: "dagdusheth",
    name: "Dagdusheth Halwai Ganpati Temple",
    shortName: "Dagdusheth",
    tagline: "Premier spiritual epicenter of Maharashtra",
    category: "Culture",
    categoryColor: "#10B981",
    coordinates: [73.8561, 18.5165],
    urbanScore: 94,
    scores: {
      safety: 93,
      affordability: 99,
      accessibility: 92,
      culture: 99,
      experience: 95,
      cleanliness: 91
    },
    whyThisPlace: "Centuries of cultural devotion, magnificent gold artisan work, zero entrance fee, and dedicated pedestrian safety corridor.",
    visitTime: "30 min",
    cost: "Free",
    costNum: 0,
    confidence: "High",
    crowdLevel: "High (Smooth queue management)",
    highlights: ["Handcrafted gold idol", "Pedestrian-only sanctuary plaza", "CCTV coverage"],
    safetyNotes: "Continuous local police kiosk, metal detectors, high 24/7 surveillance."
  },
  {
    id: "fc-road",
    name: "FC Road (Fergusson College Rd)",
    shortName: "FC Road",
    tagline: "Youth promenade, book stalls & cafe culture",
    category: "Local Experience",
    categoryColor: "#A78BFA",
    coordinates: [73.8415, 18.5236],
    urbanScore: 92,
    scores: {
      safety: 91,
      affordability: 88,
      accessibility: 94,
      culture: 90,
      experience: 96,
      cleanliness: 85
    },
    whyThisPlace: "Pulse of Pune's student spirit: vibrant street shopping, iconic Irani bun maska chai at Cafe Goodluck, and tree-lined walkways.",
    visitTime: "60 min",
    cost: "₹300",
    costNum: 300,
    confidence: "High",
    crowdLevel: "Vibrant & lively",
    highlights: ["Cafe Goodluck (est. 1935)", "Second-hand book street", "Charming heritage avenue"],
    safetyNotes: "Well-lit streetscape, high late-evening student footfall, active municipal patrolling."
  },
  {
    id: "koregaon-park",
    name: "Koregaon Park (North Main Road)",
    shortName: "Koregaon Park",
    tagline: "Boutique cafes, lush banyan lanes & art galleries",
    category: "Modern / Culture",
    categoryColor: "#00E5FF",
    coordinates: [73.8940, 18.5362],
    urbanScore: 91,
    scores: {
      safety: 92,
      affordability: 74,
      accessibility: 88,
      culture: 96,
      experience: 94,
      cleanliness: 89
    },
    whyThisPlace: "Canopy of heritage banyan trees, upscale artisan bakeries, cosmopolitan vibrancy, and high pedestrian safety rating.",
    visitTime: "75 min",
    cost: "₹550",
    costNum: 550,
    confidence: "High",
    crowdLevel: "Moderate (Evenings lively)",
    highlights: ["Lush canopy lanes", "Artisan cafes & roasteries", "Osho Garden perimeter"],
    safetyNotes: "Gated residential corridors, private security checkpoints, excellent street illumination."
  },
  {
    id: "aga-khan-palace",
    name: "Aga Khan Palace",
    shortName: "Aga Khan Palace",
    tagline: "Italianate arches & national freedom memorial",
    category: "Heritage",
    categoryColor: "#00E5FF",
    coordinates: [73.9015, 18.5524],
    urbanScore: 89,
    scores: {
      safety: 92,
      affordability: 93,
      accessibility: 85,
      culture: 97,
      experience: 90,
      cleanliness: 93
    },
    whyThisPlace: "Serene manicured gardens with deep historical resonance, Italian arches, and Kasturba Gandhi memorial.",
    visitTime: "60 min",
    cost: "₹25",
    costNum: 25,
    confidence: "High",
    crowdLevel: "Peaceful",
    highlights: ["Spacious Italian arches", "Mahatma Gandhi memorial", "Lush lawn gardens"],
    safetyNotes: "Secured central monument grounds, gated perimeter, daytime visiting hours."
  },
  {
    id: "camp-mg-road",
    name: "Camp & MG Road",
    shortName: "Camp",
    tagline: "Colonial cantonment heritage & heritage bakeries",
    category: "Local Experience",
    categoryColor: "#A78BFA",
    coordinates: [73.8780, 18.5140],
    urbanScore: 87,
    scores: {
      safety: 85,
      affordability: 87,
      accessibility: 90,
      culture: 91,
      experience: 88,
      cleanliness: 81
    },
    whyThisPlace: "Old-world cantonment architecture, legendary Kayani Bakery mawa cakes, and classic British-era street layout.",
    visitTime: "50 min",
    cost: "₹350",
    costNum: 350,
    confidence: "High",
    crowdLevel: "Busy evening commerce",
    highlights: ["Kayani Bakery", "Cantonment architecture", "Walking plaza on weekends"],
    safetyNotes: "Cantonment board municipal policing, broad pavements, commercial lighting."
  },
  {
    id: "saras-baug",
    name: "Saras Baug & Peshwe Lake",
    shortName: "Saras Baug",
    tagline: "Historic lakeside park with Talyatla Ganpati",
    category: "Culture",
    categoryColor: "#10B981",
    coordinates: [73.8536, 18.5009],
    urbanScore: 86,
    scores: {
      safety: 88,
      affordability: 98,
      accessibility: 87,
      culture: 89,
      experience: 86,
      cleanliness: 82
    },
    whyThisPlace: "Lush green oasis in the southern city core with an 18th-century island shrine and evening family recreational lawns.",
    visitTime: "40 min",
    cost: "Free",
    costNum: 0,
    confidence: "High",
    crowdLevel: "Family-oriented sunset crowd",
    highlights: ["Island temple", "Sprawling lawn gardens", "Evening street bhelpuri"],
    safetyNotes: "Family-dense municipal park, fenced perimeter with closing timings."
  },
  {
    id: "viman-nagar",
    name: "Viman Nagar",
    shortName: "Viman Nagar",
    tagline: "Contemporary culinary hub & tech lifestyle",
    category: "Modern / Culture",
    categoryColor: "#00E5FF",
    coordinates: [73.9143, 18.5679],
    urbanScore: 88,
    scores: {
      safety: 90,
      affordability: 76,
      accessibility: 89,
      culture: 82,
      experience: 91,
      cleanliness: 88
    },
    whyThisPlace: "Cosmopolitan hub near airport with premium cafes, modern plazas, and tech-student vibrance.",
    visitTime: "60 min",
    cost: "₹450",
    costNum: 450,
    confidence: "High",
    crowdLevel: "Lively evening crowd",
    highlights: ["Modern dining avenues", "Wide boulevard paths", "Proximity to transit"],
    safetyNotes: "Wide well-lit avenues, active private security, high student & corporate footfall."
  }
];

// ============================================================================
// CITY SCAN HERO ITINERARY
// Exact 4-hour hackathon demo plan matching the prompt specification:
// "I have 4 hours in Pune. I want historical places and local food under ₹1500, prioritizing safer routes."
// ============================================================================
export const DEMO_CITY_PLAN = {
  title: "YOUR 4-HOUR CITY PLAN",
  request: "I have 4 hours in Pune. I want historical places and local food under ₹1500, prioritizing safer routes.",
  totalDuration: "3h 40m",
  totalDurationMinutes: 220,
  totalCost: "~₹580",
  totalCostNum: 580,
  budgetCap: 1500,
  budgetSaved: 920,
  safetyScore: 94,
  safetyLabel: "Optimal Safe Corridor",
  stops: [
    {
      step: "01",
      id: "shaniwar-wada",
      name: "Shaniwar Wada",
      type: "Heritage",
      duration: "45 min",
      cost: "₹30",
      reason: "Epicenter of 18th-century Maratha architecture with fortified heritage gates and safe ticketed entry.",
      score: 91,
      coordinates: [73.8553, 18.5196]
    },
    {
      step: "02",
      id: "local-food-stop",
      name: "Local Food Stop",
      subname: "Joshi Wadewale & ABC Chowk",
      type: "Food",
      duration: "45 min",
      cost: "₹250",
      reason: "Authentic Puneri misal & wada pav in a high-footfall, bustling market street with active shopkeeper surveillance.",
      score: 88,
      coordinates: [73.8530, 18.5178]
    },
    {
      step: "03",
      id: "dagdusheth",
      name: "Dagdusheth",
      subname: "Halwai Ganpati Temple",
      type: "Culture",
      duration: "30 min",
      cost: "Free",
      reason: "Premier spiritual landmark with dedicated pedestrian security corridor and 24/7 CCTV coverage.",
      score: 94,
      coordinates: [73.8561, 18.5165]
    },
    {
      step: "04",
      id: "fc-road",
      name: "FC Road",
      subname: "Goodluck Cafe & Youth Promenade",
      type: "Local Experience",
      duration: "60 min",
      cost: "₹300",
      reason: "Historic college boulevard with bun maska chai, indie bookstores, and illuminated street shopping.",
      score: 92,
      coordinates: [73.8415, 18.5236]
    },
    {
      step: "05",
      id: "saras-baug",
      name: "Saras Baug",
      subname: "Peshwe Lake & Gardens",
      type: "Park & Culture",
      duration: "35 min",
      cost: "Free",
      reason: "Historic lakeside gardens with 18th-century island shrine; tranquil sunset promenade.",
      score: 86,
      coordinates: [73.8536, 18.5009]
    }
  ],
  routeGeoJSON: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "City Scan 4-Hour Intelligence Route", status: "optimized" },
        geometry: {
          type: "LineString",
          coordinates: [
            // Shaniwar Wada
            [73.8553, 18.5196],
            [73.8548, 18.5191],
            [73.8540, 18.5185],
            // Local Food Stop (ABC / Appa Balwant Chowk)
            [73.8530, 18.5178],
            [73.8542, 18.5172],
            [73.8555, 18.5168],
            // Dagdusheth Ganpati
            [73.8561, 18.5165],
            // Crossing Shivaji Bridge toward FC Road
            [73.8550, 18.5175],
            [73.8532, 18.5190],
            [73.8510, 18.5210],
            [73.8475, 18.5225],
            [73.8445, 18.5230],
            // FC Road (Fergusson College Rd)
            [73.8415, 18.5236]
          ]
        }
      }
    ]
  }
};

// ============================================================================
// SAFETY INTELLIGENCE DATA
// Choropleth Zones & Alternative Safe Routing
// ============================================================================
export const SAFETY_DATA = {
  legend: [
    { label: "Lower Reported Risk", color: "#10B981", range: "Score 85–100", desc: "High footfall, continuous illumination, CCTV coverage" },
    { label: "Caution / Congestion", color: "#F59E0B", range: "Score 65–84", desc: "Mixed pedestrian flow, heavy vehicular interchange" },
    { label: "Monitored Incident Risk", color: "#EF4444", range: "Score <65", desc: "Low night lighting, industrial or isolated siding" }
  ],
  zones: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {
          id: "zone-fc-deccan",
          name: "Deccan & FC Road Student Corridor",
          riskLevel: "low",
          score: 93,
          color: "#10B981",
          lighting: "Excellent (Continuous LED)",
          footfall: "Very High (Students & shoppers)",
          surveillance: "CCTV + Active Police beat"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [73.8370, 18.5210],
            [73.8450, 18.5265],
            [73.8490, 18.5240],
            [73.8420, 18.5180],
            [73.8370, 18.5210]
          ]]
        }
      },
      {
        type: "Feature",
        properties: {
          id: "zone-kp-northmain",
          name: "Koregaon Park Lifestyle Belt",
          riskLevel: "low",
          score: 90,
          color: "#10B981",
          lighting: "Good (Tree canopy + commercial spots)",
          footfall: "High evening cafe patrons",
          surveillance: "Private security + police patrol"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [73.8860, 18.5320],
            [73.9020, 18.5380],
            [73.9000, 18.5440],
            [73.8840, 18.5380],
            [73.8860, 18.5320]
          ]]
        }
      },
      {
        type: "Feature",
        properties: {
          id: "zone-heritage-core",
          name: "Old City Heritage & Bazaar District",
          riskLevel: "caution",
          score: 74,
          color: "#F59E0B",
          lighting: "Moderate (Narrow street lamps)",
          footfall: "Dense daytime, empties post 10 PM",
          surveillance: "High commercial shop presence"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [73.8510, 18.5140],
            [73.8600, 18.5140],
            [73.8610, 18.5220],
            [73.8520, 18.5220],
            [73.8510, 18.5140]
          ]]
        }
      },
      {
        type: "Feature",
        properties: {
          id: "zone-swargate-transit",
          name: "Swargate Transit Interchanges",
          riskLevel: "caution",
          score: 68,
          color: "#F59E0B",
          lighting: "Variable near bus terminal bays",
          footfall: "Transient intercity commuters",
          surveillance: "Station security"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [73.8530, 18.4980],
            [73.8640, 18.4980],
            [73.8640, 18.5060],
            [73.8530, 18.5060],
            [73.8530, 18.4980]
          ]]
        }
      },
      {
        type: "Feature",
        properties: {
          id: "zone-railway-siding",
          name: "Outer Shivajinagar Rail Yard & Underpass",
          riskLevel: "high",
          score: 52,
          color: "#EF4444",
          lighting: "Poor / Intermittent underpass lighting",
          footfall: "Low pedestrian density after dark",
          surveillance: "Sparse community reports"
        },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [73.8530, 18.5280],
            [73.8610, 18.5280],
            [73.8610, 18.5340],
            [73.8530, 18.5340],
            [73.8530, 18.5280]
          ]]
        }
      }
    ]
  },
  routes: {
    standard: {
      id: "route-standard",
      name: "Direct Route",
      time: "18 min",
      distance: "2.6 km",
      safetyScore: 61,
      riskLevel: "caution",
      tag: "Crosses Monitored / Low-Lighting Alleys",
      desc: "Shortest transit line, but cuts through unmonitored railway underpass with lower visibility.",
      coordinates: [
        [73.8553, 18.5196],
        [73.8560, 18.5240],
        [73.8570, 18.5290], // cuts into siding
        [73.8535, 18.5310],
        [73.8470, 18.5320],
        [73.8415, 18.5236]
      ]
    },
    safer: {
      id: "route-safer",
      name: "SAFER ROUTE",
      time: "22 min",
      distance: "3.2 km",
      safetyScore: 92,
      riskLevel: "safe",
      tag: "+4 min • 42% Lower Risk Index",
      desc: "Alternative route selected based on prototype safety signals. Prioritizes illuminated commercial corridors, active shops, and CCTV coverage over dark shortcuts.",
      coordinates: [
        [73.8553, 18.5196],
        [73.8520, 18.5200],
        [73.8490, 18.5220],
        [73.8460, 18.5230],
        [73.8430, 18.5235],
        [73.8415, 18.5236]
      ]
    }
  }
};

// ============================================================================
// COMPARE INTELLIGENCE DATA
// Best vs Worst side-by-side location benchmark
// ============================================================================
export const COMPARISON_DATA = {
  title: "BEST VS WORST AREA BENCHMARK",
  subtitle: "Cross-corridor intelligence comparison across safety, cultural density, and infrastructure yield.",
  locationA: {
    id: "loc-a",
    name: "Koregaon Park (Lane 7 & North Main)",
    zone: "High Livability & Culture",
    urbanScore: 91,
    scores: {
      safety: 92,
      affordability: 74,
      accessibility: 88,
      culture: 96,
      cleanliness: 89,
      rating: 4.7
    },
    pros: [
      "24/7 security presence with gated lane monitoring",
      "World-class culinary & artisan cafe density",
      "Canopied pedestrian lanes with dedicated footpaths"
    ],
    cons: [
      "Higher average ticket price for dining (~₹600/person)"
    ]
  },
  locationB: {
    id: "loc-b",
    name: "Outer Swargate Freight & Bus Depot",
    zone: "High Friction Transit Junction",
    urbanScore: 58,
    scores: {
      safety: 52,
      affordability: 88,
      accessibility: 62,
      culture: 40,
      cleanliness: 48,
      rating: 3.2
    },
    pros: [
      "Economical transit options and wholesale markets",
      "High frequency of public bus connections"
    ],
    cons: [
      "Frequent pedestrian bottlenecks and vehicle fumes",
      "Night lighting gaps reported in southern feeder lanes",
      "Limited cultural or leisure dwell points"
    ]
  },
  takeaway: "Location A delivers 2.4x higher cultural and pedestrian safety yield despite slightly premium dining pricing. Location B serves utilitarian intercity transit but rates low for pedestrian exploration after sunset."
};
