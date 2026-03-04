export interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  departments: string[];
  emergency: boolean;
  onlineConsultation: boolean;
  rating: number;
  lat: number;
  lng: number;
}

export const sampleHospitals: Hospital[] = [
  {
    id: '1',
    name: 'Apollo Hospitals',
    address: '21 Greams Lane, Off Greams Road, Chennai - 600006',
    phone: '+91-44-2829-3333',
    distance: '2.3 km',
    departments: ['Cardiology', 'Emergency Medicine', 'Cardiac Surgery', 'Internal Medicine', 'Interventional Cardiology'],
    emergency: true,
    onlineConsultation: true,
    rating: 4.5,
    lat: 13.0604,
    lng: 80.2496,
  },
  {
    id: '2',
    name: 'Fortis Malar Hospital',
    address: '52 1st Main Road, Gandhi Nagar, Adyar, Chennai - 600020',
    phone: '+91-44-4289-2222',
    distance: '4.1 km',
    departments: ['Cardiology', 'Emergency Medicine', 'Cardiothoracic Surgery', 'General Medicine'],
    emergency: true,
    onlineConsultation: true,
    rating: 4.3,
    lat: 13.0067,
    lng: 80.2571,
  },
  {
    id: '3',
    name: 'SIMS Hospital',
    address: 'No. 1 Jawaharlal Nehru Salai, Vadapalani, Chennai - 600026',
    phone: '+91-44-4539-5599',
    distance: '5.8 km',
    departments: ['Cardiology', 'Cardiac Rehabilitation', 'Emergency Department', 'Preventive Cardiology'],
    emergency: true,
    onlineConsultation: false,
    rating: 4.2,
    lat: 13.0500,
    lng: 80.2121,
  },
  {
    id: '4',
    name: 'Kauvery Hospital',
    address: 'No. 199, Luz Church Road, Mylapore, Chennai - 600004',
    phone: '+91-44-4000-6000',
    distance: '3.5 km',
    departments: ['Cardiology', 'Emergency Medicine', 'Electrophysiology', 'Heart Failure Clinic'],
    emergency: true,
    onlineConsultation: true,
    rating: 4.4,
    lat: 13.0339,
    lng: 80.2707,
  },
  {
    id: '5',
    name: 'Sri Ramachandra Medical Centre',
    address: 'No. 1, Ramachandra Nagar, Porur, Chennai - 600116',
    phone: '+91-44-2476-8027',
    distance: '8.2 km',
    departments: ['Cardiology', 'General Medicine', 'Cardiac Surgery', 'Preventive Health'],
    emergency: true,
    onlineConsultation: true,
    rating: 4.1,
    lat: 13.0349,
    lng: 80.1416,
  },
];
