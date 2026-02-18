
import React from 'react';
import { Doctor, Pharmacy, MentalHealthSpecialist, Medicine } from './types';

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 'doc1',
    name: 'Dr. Sarah Namazzi',
    phoneNumber: '+256700000001',
    role: 'doctor',
    specialty: 'General Practitioner',
    experience: '8 years',
    isAvailable: true,
    hospital: 'Mulago Hospital',
    rating: 4.8,
    avatar: 'https://picsum.photos/seed/doc1/200',
    bio: 'Dedicated GP with a passion for community health and preventive medicine in rural Uganda.',
    education: ['MBChB - Makerere University', 'MPH - Johns Hopkins'],
    languages: ['English', 'Luganda', 'Lusoga'],
    totalConsultations: 1240
  },
  {
    id: 'doc2',
    name: 'Dr. John Okello',
    phoneNumber: '+256700000002',
    role: 'doctor',
    specialty: 'Pediatrician',
    experience: '12 years',
    isAvailable: true,
    hospital: 'Nsambya Hospital',
    rating: 4.9,
    avatar: 'https://picsum.photos/seed/doc2/200',
    bio: 'Specialist in neonatal care and adolescent health with over a decade of experience in Kampala.',
    education: ['MBChB - Makerere University', 'MMed Pediatrics - Nairobi'],
    languages: ['English', 'Luo', 'Luganda'],
    totalConsultations: 3100
  },
  {
    id: 'doc3',
    name: 'Dr. Florence Akello',
    phoneNumber: '+256700000003',
    role: 'doctor',
    specialty: 'Cardiologist',
    experience: '15 years',
    isAvailable: false,
    hospital: 'UHI Mulago',
    rating: 5.0,
    avatar: 'https://picsum.photos/seed/doc3/200',
    bio: 'Expert in non-invasive cardiology and hypertension management.',
    education: ['MBChB - Mbarara University', 'Fellowship in Cardiology - Cape Town'],
    languages: ['English', 'Luganda', 'Ateso'],
    totalConsultations: 850
  },
  {
    id: 'doc4',
    name: 'Dr. Isaac Lule',
    phoneNumber: '+256700000004',
    role: 'doctor',
    specialty: 'Ophthalmologist (Eye Doctor)',
    experience: '10 years',
    isAvailable: true,
    hospital: 'Benedictine Eye Hospital',
    rating: 4.7,
    avatar: 'https://picsum.photos/seed/eye1/200',
    bio: 'Committed to eradicating preventable blindness through advanced surgical techniques.',
    education: ['MBChB - Makerere', 'MMed Ophthalmology'],
    languages: ['English', 'Luganda'],
    totalConsultations: 2100
  },
  {
    id: 'doc5',
    name: 'Dr. Prossy Nakafeero',
    phoneNumber: '+256700000005',
    role: 'doctor',
    specialty: 'Dentist',
    experience: '6 years',
    isAvailable: true,
    hospital: 'Pan Dental Clinic',
    rating: 4.6,
    avatar: 'https://picsum.photos/seed/dentist1/200',
    bio: 'Focusing on family dentistry and oral hygiene education.',
    education: ['BDS - Makerere University'],
    languages: ['English', 'Luganda', 'Runyankole'],
    totalConsultations: 1500
  },
  {
    id: 'doc6',
    name: 'Dr. Juliet Namono',
    phoneNumber: '+256700000006',
    role: 'doctor',
    specialty: 'Gynaecologist',
    experience: '14 years',
    isAvailable: true,
    hospital: 'Kawempe Referral Hospital',
    rating: 4.9,
    avatar: 'https://picsum.photos/seed/gyn1/200',
    bio: 'Advocate for maternal health and safe delivery practices.',
    education: ['MBChB', 'MMed OBGYN'],
    languages: ['English', 'Luganda', 'Lusamia'],
    totalConsultations: 2800
  },
  {
    id: 'doc7',
    name: 'Dr. Moses Kizito',
    phoneNumber: '+256700000007',
    role: 'doctor',
    specialty: 'Pediatrician',
    experience: '9 years',
    isAvailable: true,
    hospital: 'Case Clinic',
    rating: 4.8,
    avatar: 'https://picsum.photos/seed/kid1/200',
    bio: 'Passionate about child nutrition and developmental health.',
    education: ['MBChB', 'DCH'],
    languages: ['English', 'Luganda'],
    totalConsultations: 1900
  }
];

export const MOCK_PHARMACIES: Pharmacy[] = [
  {
    id: 'pharma1',
    name: 'Guardian Pharmacy',
    location: 'Kampala Road, Central',
    isOpen: true,
    deliveryAvailable: true,
    rating: 4.7,
    image: 'https://picsum.photos/seed/pharma1/400/250',
    services: ['Prescriptions', 'Wellness', 'Vaccines']
  },
  {
    id: 'pharma2',
    name: 'First Pharmacy',
    location: 'Wandegeya Market Street',
    isOpen: true,
    deliveryAvailable: true,
    rating: 4.5,
    image: 'https://picsum.photos/seed/pharma2/400/250',
    services: ['24/7 Service', 'Lab Pickup', 'Mobile Money Pay']
  },
  {
    id: 'pharma3',
    name: 'Vine Pharmaceuticals',
    location: 'Ntinda Complex',
    isOpen: false,
    deliveryAvailable: false,
    rating: 4.8,
    image: 'https://picsum.photos/seed/pharma3/400/250',
    services: ['Specialist Meds', 'Consultations']
  }
];

export const MOCK_MEDICINES: Medicine[] = [
  { id: 'm1', name: 'Panadol (Paracetamol)', description: 'Pain relief and fever reduction.', price: 2000, requiresPrescription: false, category: 'Painkillers' },
  { id: 'm2', name: 'Amoxicillin 500mg', description: 'Broad-spectrum antibiotic.', price: 15000, requiresPrescription: true, category: 'Antibiotics' },
  { id: 'm3', name: 'Lumartem (Artemether)', description: 'Effective Malaria treatment.', price: 12000, requiresPrescription: false, category: 'Antimalarials' },
  { id: 'm4', name: 'Cetirizine Syrup', description: 'Allergy relief for kids.', price: 8000, requiresPrescription: false, category: 'Allergies' },
  { id: 'm5', name: 'ORS (Oral Rehydration)', description: 'For dehydration treatment.', price: 1500, requiresPrescription: false, category: 'First Aid' },
];

export const MOCK_MENTAL_HEALTH: MentalHealthSpecialist[] = [
  {
    id: 'mh1',
    name: 'Amina Kato',
    type: 'Counselor',
    specialty: 'Stress & Anxiety',
    experience: '5 years',
    rating: 4.9,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amina',
    isAvailable: true,
    bio: 'Specializing in workplace stress and student anxiety. Fluent in English and Luganda.'
  },
  {
    id: 'mh2',
    name: 'Dr. Peter Mukasa',
    type: 'Psychologist',
    specialty: 'Trauma & PTSD',
    experience: '10 years',
    rating: 4.7,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Peter',
    isAvailable: true,
    bio: 'Clinical psychologist with extensive experience in community trauma recovery.'
  },
  {
    id: 'mh3',
    name: 'Grace Namubiru',
    type: 'Counselor',
    specialty: 'Family & Marriage',
    experience: '7 years',
    rating: 4.8,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Grace',
    isAvailable: false,
    bio: 'Helping families navigate difficult transitions and building stronger relationships.'
  }
];

export const LUGANDA_PHRASES = [
  { en: "How are you?", lug: "Oli otya?" },
  { en: "Good morning", lug: "Wasuze otya nno?" },
  { en: "Where does it hurt?", lug: "Wuluma wa?" },
  { en: "Thank you", lug: "Webale nnyo" },
  { en: "Goodbye", lug: "Weeraba" }
];
