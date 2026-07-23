import { BusFleetItem, SmartComplaint, MaintenanceAlert, AIRouteOption } from '../types';

export const INITIAL_BUS_FLEET: BusFleetItem[] = [
  {
    id: 'bus-1',
    busNumber: 'DL-01-PC-5341',
    routeCode: 'DTC-534A',
    routeName: 'Anand Vihar ISBT ➔ Nehru Place',
    city: 'Delhi NCR',
    type: 'Electric Bus',
    driverName: 'Rajesh Kumar Sharma',
    driverPhone: '+91 98102 33412',
    lat: 28.5912,
    lng: 77.2289,
    speedKmH: 34,
    headingDegree: 145,
    currentOccupancy: 'Medium',
    totalSeats: 45,
    availableSeats: 16,
    standingCount: 8,
    batteryOrFuelPercent: 78,
    isEV: true,
    nextStopName: 'Lajpat Nagar Metro Station',
    nextStopEtaMin: 4,
    aiDelayRisk: 'On Time',
    aiDelayReason: 'Clear flow on Ring Road Expressway',
    aiConfidencePercent: 96,
    maintenanceStatus: 'Optimal',
    stops: [
      { id: 's1', name: 'Anand Vihar ISBT', lat: 28.6469, lng: 77.3162, estimatedArrivalMin: 0, isPassed: true },
      { id: 's2', name: 'IP Extension', lat: 28.6291, lng: 77.3011, estimatedArrivalMin: 0, isPassed: true },
      { id: 's3', name: 'Mayur Vihar Ph-1', lat: 28.6085, lng: 77.2933, estimatedArrivalMin: 0, isPassed: true },
      { id: 's4', name: 'Lajpat Nagar Metro', lat: 28.5700, lng: 77.2433, estimatedArrivalMin: 4, isPassed: false },
      { id: 's5', name: 'Nehru Place Bus Terminal', lat: 28.5492, lng: 77.2519, estimatedArrivalMin: 14, isPassed: false }
    ]
  },
  {
    id: 'bus-2',
    busNumber: 'KA-01-F-8890',
    routeCode: 'BMTC-500A',
    routeName: 'Silk Board ➔ ITPL Whitefield',
    city: 'Bengaluru',
    type: 'Electric Bus',
    driverName: 'Venkatesh Murthy',
    driverPhone: '+91 94481 09822',
    lat: 12.9250,
    lng: 77.6820,
    speedKmH: 18,
    headingDegree: 60,
    currentOccupancy: 'High',
    totalSeats: 40,
    availableSeats: 3,
    standingCount: 22,
    batteryOrFuelPercent: 62,
    isEV: true,
    nextStopName: 'Marathahalli Innovative Multiplex',
    nextStopEtaMin: 7,
    aiDelayRisk: 'Moderate Delay (5-12m)',
    aiDelayReason: 'Flyover construction congestion near Bellandur Junction',
    aiConfidencePercent: 92,
    maintenanceStatus: 'Optimal',
    stops: [
      { id: 'b1', name: 'Central Silk Board', lat: 12.9172, lng: 77.6228, estimatedArrivalMin: 0, isPassed: true },
      { id: 'b2', name: 'HSR Layout 14th Main', lat: 12.9121, lng: 77.6445, estimatedArrivalMin: 0, isPassed: true },
      { id: 'b3', name: 'Bellandur EcoSpace', lat: 12.9268, lng: 77.6800, estimatedArrivalMin: 0, isPassed: true },
      { id: 'b4', name: 'Marathahalli Bridge', lat: 12.9560, lng: 77.7011, estimatedArrivalMin: 7, isPassed: false },
      { id: 'b5', name: 'ITPL Main Gate', lat: 12.9860, lng: 77.7340, estimatedArrivalMin: 22, isPassed: false }
    ]
  },
  {
    id: 'bus-3',
    busNumber: 'MH-01-CV-1204',
    routeCode: 'BEST-C12',
    routeName: 'Colaba Bus Depot ➔ Santacruz West',
    city: 'Mumbai',
    type: 'City Bus',
    driverName: 'Eknath Shinde',
    driverPhone: '+91 98200 45199',
    lat: 18.9950,
    lng: 72.8250,
    speedKmH: 26,
    headingDegree: 350,
    currentOccupancy: 'Full',
    totalSeats: 52,
    availableSeats: 0,
    standingCount: 35,
    batteryOrFuelPercent: 88,
    isEV: false,
    nextStopName: 'Dadarr Western Railway Station',
    nextStopEtaMin: 5,
    aiDelayRisk: 'Minor Delay (2-5m)',
    aiDelayReason: 'Waterlogging alert near Parel flyover underpass cleared',
    aiConfidencePercent: 89,
    maintenanceStatus: 'Inspection Due',
    stops: [
      { id: 'm1', name: 'Colaba Bus Depot', lat: 18.9067, lng: 72.8147, estimatedArrivalMin: 0, isPassed: true },
      { id: 'm2', name: 'CSMT Station Outer', lat: 18.9400, lng: 72.8350, estimatedArrivalMin: 0, isPassed: true },
      { id: 'm3', name: 'Dadar TT Circle', lat: 19.0178, lng: 72.8478, estimatedArrivalMin: 5, isPassed: false },
      { id: 'm4', name: 'Bandra Reclamation', lat: 19.0544, lng: 72.8402, estimatedArrivalMin: 18, isPassed: false },
      { id: 'm5', name: 'Santacruz Bus Depot', lat: 19.0800, lng: 72.8380, estimatedArrivalMin: 30, isPassed: false }
    ]
  },
  {
    id: 'bus-4',
    busNumber: 'TS-09-UA-2200',
    routeCode: 'TSRTC-222',
    routeName: 'Koti Bus Terminal ➔ Patancheru Industrial',
    city: 'Hyderabad',
    type: 'Electric Bus',
    driverName: 'Mohammed Aslam',
    driverPhone: '+91 99890 12043',
    lat: 17.4400,
    lng: 78.3800,
    speedKmH: 42,
    headingDegree: 290,
    currentOccupancy: 'Low',
    totalSeats: 45,
    availableSeats: 28,
    standingCount: 2,
    batteryOrFuelPercent: 91,
    isEV: true,
    nextStopName: 'HITECH City Mindspace',
    nextStopEtaMin: 3,
    aiDelayRisk: 'On Time',
    aiDelayReason: 'Optimal signals along Cyberabad Corridor',
    aiConfidencePercent: 98,
    maintenanceStatus: 'Optimal',
    stops: [
      { id: 'h1', name: 'Koti Terminal', lat: 17.3820, lng: 78.4810, estimatedArrivalMin: 0, isPassed: true },
      { id: 'h2', name: 'Ameerpet Metro Station', lat: 17.4350, lng: 78.4480, estimatedArrivalMin: 0, isPassed: true },
      { id: 'h3', name: 'HITECH City Mindspace', lat: 17.4430, lng: 78.3780, estimatedArrivalMin: 3, isPassed: false },
      { id: 'h4', name: 'Miyapur Junction', lat: 17.4960, lng: 78.3610, estimatedArrivalMin: 16, isPassed: false }
    ]
  },
  {
    id: 'bus-5',
    busNumber: 'TN-01-N-3788',
    routeCode: 'MTC-37G',
    routeName: 'Koyambedu Market ➔ Guindy Industrial Estate',
    city: 'Chennai',
    type: 'City Bus',
    driverName: 'S. Ramanathan',
    driverPhone: '+91 94440 88201',
    lat: 13.0600,
    lng: 80.2000,
    speedKmH: 29,
    headingDegree: 180,
    currentOccupancy: 'Medium',
    totalSeats: 48,
    availableSeats: 19,
    standingCount: 11,
    batteryOrFuelPercent: 70,
    isEV: false,
    nextStopName: 'Vadapalani Bus Station',
    nextStopEtaMin: 6,
    aiDelayRisk: 'Minor Delay (2-5m)',
    aiDelayReason: 'Temple procession crowd near Vadapalani Temple',
    aiConfidencePercent: 91,
    maintenanceStatus: 'Alert: Brake Wear',
    stops: [
      { id: 'c1', name: 'Koyambedu Bus Terminus', lat: 13.0694, lng: 80.1948, estimatedArrivalMin: 0, isPassed: true },
      { id: 'c2', name: 'Vadapalani Station', lat: 13.0500, lng: 80.2120, estimatedArrivalMin: 6, isPassed: false },
      { id: 'c3', name: 'Guindy Industrial Estate', lat: 13.0067, lng: 80.2020, estimatedArrivalMin: 20, isPassed: false }
    ]
  }
];

export const INITIAL_COMPLAINTS: SmartComplaint[] = [
  {
    id: 'cmp-101',
    trackingId: 'YATRA-2026-8901',
    category: 'Late Bus',
    busNumber: 'KA-01-F-8890',
    routeCode: 'BMTC-500A',
    description: 'Bus was delayed by over 25 minutes at Silk Board stop without ETA update in the app.',
    location: 'Central Silk Board, Bengaluru',
    submittedAt: '2026-07-22 18:30',
    status: 'DEPOT_ACTION_TAKEN',
    assignedOfficer: 'Depot Manager - Agara Depot',
    resolutionNote: 'Traffic bottleneck identified near Silk Board flyover. 2 standby buses deployed on Route 500A during peak hours.',
    passengerPhone: '+91 98450 11223'
  },
  {
    id: 'cmp-102',
    trackingId: 'YATRA-2026-8902',
    category: 'AC Breakdown',
    busNumber: 'DL-01-PC-5341',
    routeCode: 'DTC-534A',
    description: 'AC unit was blowing lukewarm air on Electric Bus during peak afternoon heat.',
    location: 'Lajpat Nagar, New Delhi',
    submittedAt: '2026-07-23 09:15',
    status: 'UNDER_REVIEW',
    assignedOfficer: 'Senior HVAC Engineer - Nehru Place Workshop',
    passengerPhone: '+91 98110 55667'
  }
];

export const INITIAL_MAINTENANCE_ALERTS: MaintenanceAlert[] = [
  {
    id: 'm-1',
    busNumber: 'TN-01-N-3788',
    component: 'Brakes',
    healthScorePercent: 42,
    predictedFailureDays: 3,
    recommendedAction: 'Replace front brake pads during overnight shift.',
    urgency: 'High'
  },
  {
    id: 'm-2',
    busNumber: 'MH-01-CV-1204',
    component: 'Engine',
    healthScorePercent: 68,
    predictedFailureDays: 8,
    recommendedAction: 'Oil filter replacement and coolant flush required.',
    urgency: 'Medium'
  },
  {
    id: 'm-3',
    busNumber: 'DL-01-PC-5341',
    component: 'Air Conditioning',
    healthScorePercent: 71,
    predictedFailureDays: 5,
    recommendedAction: 'Regas AC compressor coolant lines.',
    urgency: 'Medium'
  },
  {
    id: 'm-4',
    busNumber: 'KA-01-F-8890',
    component: 'Battery Pack',
    healthScorePercent: 88,
    predictedFailureDays: 24,
    recommendedAction: 'Cell thermal balance check during scheduled Sunday servicing.',
    urgency: 'Low'
  }
];

export const MOCK_AI_ROUTES: AIRouteOption[] = [
  {
    id: 'r-1',
    title: 'Metro Blue Line + DTC Electric Bus',
    tag: 'MULTI_MODAL',
    routeSummary: 'Delhi Metro Blue Line ➔ Lajpat Nagar Hub ➔ DTC Green EV Bus',
    durationMin: 28,
    transfers: 1,
    fareRs: 35,
    crowdLevel: 'Low',
    co2SavingsKg: 3.8,
    isMultiModal: true,
    modesUsed: ['Metro', 'Walk', 'Bus'],
    interchangeHub: 'Lajpat Nagar Multi-Modal Transport Hub (Gate 3)',
    steps: [
      'Board Delhi Metro Blue Line towards Botanical Garden (14 min, 6 stops)',
      'Interchange at Lajpat Nagar Multi-Modal Hub via Gate 3 Skywalk (3 min walk)',
      'Board DTC-534A Electric Bus from Bay #2 directly to Nehru Place (11 min)'
    ],
    legs: [
      {
        id: 'leg-1a',
        mode: 'Metro',
        title: 'Delhi Metro Blue Line',
        fromStop: 'Anand Vihar Metro Station',
        toStop: 'Lajpat Nagar Interchange',
        durationMin: 14,
        fareRs: 25,
        routeNumberOrLine: 'Blue Line (Line 3)',
        frequencyOrEta: 'Trains every 3 mins',
        instructions: 'Board AC Metro Coach 3 or 4 for quick exit towards Gate 3 Skywalk.'
      },
      {
        id: 'leg-1b',
        mode: 'Walk',
        title: 'Pedestrian Skywalk Connection',
        fromStop: 'Metro Concourse',
        toStop: 'Bus Bay #2',
        durationMin: 3,
        fareRs: 0,
        instructions: 'Follow illuminated Green Multi-Modal signs across covered skywalk.'
      },
      {
        id: 'leg-1c',
        mode: 'Bus',
        title: 'DTC Low-Floor Electric Bus',
        fromStop: 'Lajpat Nagar Bus Hub',
        toStop: 'Nehru Place Bus Terminal',
        durationMin: 11,
        fareRs: 10,
        routeNumberOrLine: 'DTC-534A Green EV',
        frequencyOrEta: 'Bus arriving in 2 mins (Occupancy: 35%)',
        instructions: 'Tap YatraAI Single QR Pass on door reader.'
      }
    ]
  },
  {
    id: 'r-2',
    title: 'Express EV Bus + Metro Green Line',
    tag: 'FASTEST',
    routeSummary: 'BMTC Express EV Shuttle ➔ Silk Board Metro Interchange',
    durationMin: 31,
    transfers: 1,
    fareRs: 40,
    crowdLevel: 'Low',
    co2SavingsKg: 3.2,
    isMultiModal: true,
    modesUsed: ['Bus', 'Metro', 'Walk'],
    interchangeHub: 'Silk Board Multi-Modal Interchange (Bridge #2)',
    steps: [
      'Board BMTC-500A EV Bus at HSR Layout Junction (12 mins)',
      'Cross Central Silk Board Transit Bridge to Yellow Line Station (2 min walk)',
      'Board Yellow Line Metro towards Electronic City Phase 1 (17 mins)'
    ],
    legs: [
      {
        id: 'leg-2a',
        mode: 'Bus',
        title: 'BMTC Electric Express Shuttle',
        fromStop: 'HSR Layout 14th Main',
        toStop: 'Silk Board Junction',
        durationMin: 12,
        fareRs: 15,
        routeNumberOrLine: 'BMTC-500A EV',
        frequencyOrEta: 'Buses every 5 mins',
        instructions: 'Board at front door for priority EV seats.'
      },
      {
        id: 'leg-2b',
        mode: 'Walk',
        title: 'Skywalk Walkway',
        fromStop: 'Silk Board Bus Bay',
        toStop: 'Metro Gate 2',
        durationMin: 2,
        fareRs: 0,
        instructions: 'Wheelchair accessible covered ramp.'
      },
      {
        id: 'leg-2c',
        mode: 'Metro',
        title: 'Namma Metro Yellow Line',
        fromStop: 'Silk Board Metro Station',
        toStop: 'Electronic City Terminal',
        durationMin: 17,
        fareRs: 25,
        routeNumberOrLine: 'Yellow Line',
        frequencyOrEta: 'Metro train arriving in 3 mins',
        instructions: 'Fastest non-congested corridor.'
      }
    ]
  },
  {
    id: 'r-3',
    title: 'Metro + Last-Mile E-Rickshaw',
    tag: 'ECO_FRIENDLY',
    routeSummary: 'Mumbai Metro Line 2A ➔ Dadar Skywalk ➔ Shared E-Rickshaw',
    durationMin: 35,
    transfers: 1,
    fareRs: 30,
    crowdLevel: 'Medium',
    co2SavingsKg: 4.5,
    isMultiModal: true,
    modesUsed: ['Metro', 'Walk', 'Auto'],
    interchangeHub: 'Dadar Multi-Modal Station Gate 4',
    steps: [
      'Board Mumbai Metro Line 2A from Andheri West towards Dadar (22 min)',
      'Walk down to Smart E-Rickshaw Stand at Gate 4 (3 min walk)',
      'Hop on YatraAI Integrated Green E-Rickshaw to destination (10 min)'
    ],
    legs: [
      {
        id: 'leg-3a',
        mode: 'Metro',
        title: 'Mumbai Metro Line 2A',
        fromStop: 'Andheri West Station',
        toStop: 'Dadar Metro Station',
        durationMin: 22,
        fareRs: 20,
        routeNumberOrLine: 'Yellow Line 2A',
        frequencyOrEta: 'Trains every 4 mins',
        instructions: 'AC coach with high-speed wifi.'
      },
      {
        id: 'leg-3b',
        mode: 'Auto',
        title: 'Shared Solar E-Rickshaw',
        fromStop: 'Dadar Gate 4 E-Stand',
        toStop: 'Santacruz West',
        durationMin: 10,
        fareRs: 10,
        routeNumberOrLine: 'Yatra-E-Pick',
        frequencyOrEta: 'Continuous zero-wait service',
        instructions: 'Pre-paid via YatraAI wallet pass.'
      }
    ]
  },
  {
    id: 'r-4',
    title: 'Direct AC Electric Bus Corridor',
    tag: 'CHEAPEST',
    routeSummary: 'Direct DTC Express Green EV Bus (No Transfers)',
    durationMin: 42,
    transfers: 0,
    fareRs: 20,
    crowdLevel: 'Medium',
    co2SavingsKg: 3.1,
    isMultiModal: false,
    modesUsed: ['Bus'],
    steps: [
      'Board DTC-534 EV Bus at Gate #2 Terminal',
      'Direct service via Ring Road Expressway BRT corridor'
    ],
    legs: [
      {
        id: 'leg-4a',
        mode: 'Bus',
        title: 'DTC Green Electric Bus',
        fromStop: 'Anand Vihar ISBT',
        toStop: 'Nehru Place Bus Terminal',
        durationMin: 42,
        fareRs: 20,
        routeNumberOrLine: 'DTC-534 Express',
        frequencyOrEta: 'Runs every 8 mins',
        instructions: 'Direct route with no transfers.'
      }
    ]
  }
];
