
export type UserRole = 'patient' | 'doctor';

export interface User {
  id: string;
  phoneNumber: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Doctor extends User {
  specialty: string;
  experience: string;
  isAvailable: boolean;
  hospital: string;
  rating: number;
  bio?: string;
  education?: string[];
  languages?: string[];
  totalConsultations?: number;
}

export interface Pharmacy {
  id: string;
  name: string;
  location: string;
  isOpen: boolean;
  deliveryAvailable: boolean;
  rating: number;
  image: string;
  services: string[];
}

export interface Medicine {
  id: string;
  name: string;
  description: string;
  price: number;
  requiresPrescription: boolean;
  category: string;
}

export interface MentalHealthSpecialist {
  id: string;
  name: string;
  type: 'Counselor' | 'Psychologist' | 'Psychiatrist';
  specialty: string;
  experience: string;
  rating: number;
  avatar: string;
  isAvailable: boolean;
  bio: string;
}

export interface PatientRequest {
  id: string;
  name: string;
  phoneNumber: string;
  urgency: UrgencyLevel;
  symptoms: string;
  time: string;
  severityScore: number;
  triageSummary: string;
  riskFactors: string[];
}

export interface Consultation {
  id: string;
  patientName: string;
  date: string;
  fee: number;
  status: 'Completed' | 'Refunded';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  role: 'user' | 'model' | 'doctor' | 'system';
}

export enum UrgencyLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  EMERGENCY = 'EMERGENCY'
}

export interface TriageResult {
  urgency: UrgencyLevel;
  summary: string;
  specialtyRecommended: string;
  severityScore: number;
  riskFactors: string[];
}
