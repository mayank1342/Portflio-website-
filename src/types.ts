export type CityName = 'Delhi NCR' | 'Mumbai' | 'Bengaluru' | 'Chennai' | 'Hyderabad' | 'Pune' | 'Kolkata';

export type TransportType = 'City Bus' | 'Electric Bus' | 'Metro' | 'BRTS' | 'Intercity Express';

export interface BusStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  estimatedArrivalMin: number;
  isPassed?: boolean;
}

export interface BusFleetItem {
  id: string;
  busNumber: string; // e.g. DL-01-PC-4321
  routeCode: string; // e.g. DTC-534A
  routeName: string; // e.g. Anand Vihar ISBT to Nehru Place
  city: CityName;
  type: TransportType;
  driverName: string;
  driverPhone: string;
  lat: number;
  lng: number;
  speedKmH: number;
  headingDegree: number;
  currentOccupancy: 'Empty' | 'Low' | 'Medium' | 'High' | 'Full';
  totalSeats: number;
  availableSeats: number;
  standingCount: number;
  batteryOrFuelPercent: number;
  isEV: boolean;
  nextStopName: string;
  nextStopEtaMin: number;
  aiDelayRisk: 'On Time' | 'Minor Delay (2-5m)' | 'Moderate Delay (5-12m)' | 'High Delay (>15m)';
  aiDelayReason?: string;
  aiConfidencePercent: number;
  maintenanceStatus: 'Optimal' | 'Inspection Due' | 'Alert: Brake Wear' | 'Alert: Battery Temp';
  stops: BusStop[];
}

export interface Ticket {
  id: string;
  passengerName: string;
  routeCode: string;
  routeName: string;
  city: CityName;
  sourceStop: string;
  destinationStop: string;
  fareAmountRs: number;
  ticketType: 'Single Journey' | 'Daily Pass' | 'Weekly Pass' | 'Monthly Pass';
  busNumber: string;
  bookingTime: string;
  validUntil: string;
  qrCodeData: string;
  status: 'ACTIVE' | 'USED' | 'EXPIRED';
  passengerCount: number;
  paymentMethod: 'UPI' | 'Credit Card' | 'Transit Wallet';
}

export interface SmartComplaint {
  id: string;
  trackingId: string;
  category: 'Late Bus' | 'Driver Misbehavior' | 'Overcrowding' | 'Vehicle Cleanliness' | 'AC Breakdown' | 'Safety Concern';
  busNumber: string;
  routeCode: string;
  description: string;
  location: string;
  submittedAt: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'DEPOT_ACTION_TAKEN' | 'RESOLVED';
  assignedOfficer: string;
  resolutionNote?: string;
  passengerPhone: string;
}

export interface RouteLeg {
  id: string;
  mode: 'Bus' | 'Metro' | 'Walk' | 'Auto' | 'BRTS';
  title: string;
  fromStop: string;
  toStop: string;
  durationMin: number;
  fareRs: number;
  routeNumberOrLine?: string;
  frequencyOrEta?: string;
  instructions?: string;
}

export interface AIRouteOption {
  id: string;
  title: string;
  tag: 'FASTEST' | 'CHEAPEST' | 'LEAST_CROWDED' | 'ECO_FRIENDLY' | 'MULTI_MODAL';
  routeSummary: string;
  durationMin: number;
  transfers: number;
  fareRs: number;
  crowdLevel: 'Low' | 'Medium' | 'High';
  co2SavingsKg: number;
  isMultiModal?: boolean;
  modesUsed?: ('Bus' | 'Metro' | 'Walk' | 'Auto' | 'BRTS')[];
  interchangeHub?: string;
  steps: string[];
  legs?: RouteLeg[];
}

export interface MaintenanceAlert {
  id: string;
  busNumber: string;
  component: 'Engine' | 'Brakes' | 'Battery Pack' | 'Tires' | 'Air Conditioning';
  healthScorePercent: number;
  predictedFailureDays: number;
  recommendedAction: string;
  urgency: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  language?: 'English' | 'Hindi' | 'Marathi' | 'Tamil' | 'Bengali';
  actionableData?: {
    routeCode?: string;
    buses?: Partial<BusFleetItem>[];
    eta?: string;
    fare?: number;
  };
}
