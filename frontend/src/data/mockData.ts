export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  type: string;
  notes?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  experience: number;
  availability: string[];
  fee: number;
}

export interface Resource {
  id: string;
  name: string;
  type: 'bed' | 'medicine' | 'equipment';
  total: number;
  available: number;
  occupied: number;
  lowStockThreshold?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'John Smith',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    date: '2025-01-20',
    time: '10:00',
    status: 'confirmed',
    type: 'Consultation',
    notes: 'Regular checkup'
  },
  {
    id: '2',
    patientId: '1',
    patientName: 'John Smith',
    doctorId: '3',
    doctorName: 'Dr. Michael Chen',
    date: '2025-01-18',
    time: '14:30',
    status: 'completed',
    type: 'Follow-up',
  },
  {
    id: '3',
    patientId: '4',
    patientName: 'Emma Wilson',
    doctorId: '2',
    doctorName: 'Dr. Sarah Johnson',
    date: '2025-01-21',
    time: '09:00',
    status: 'pending',
    type: 'Consultation'
  }
];

export const mockDoctors: Doctor[] = [
  {
    id: '2',
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiology',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    rating: 4.8,
    experience: 12,
    availability: ['09:00', '10:00', '11:00', '14:00', '15:00'],
    fee: 150
  },
  {
    id: '3',
    name: 'Dr. Michael Chen',
    specialty: 'Neurology',
    avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
    rating: 4.9,
    experience: 15,
    availability: ['08:00', '09:00', '13:00', '14:00', '16:00'],
    fee: 200
  },
  {
    id: '4',
    name: 'Dr. Lisa Anderson',
    specialty: 'Pediatrics',
    avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
    rating: 4.7,
    experience: 8,
    availability: ['10:00', '11:00', '14:30', '15:30', '16:30'],
    fee: 120
  }
];

export const mockResources: Resource[] = [
  {
    id: '1',
    name: 'General Beds',
    type: 'bed',
    total: 100,
    available: 15,
    occupied: 85
  },
  {
    id: '2',
    name: 'ICU Beds',
    type: 'bed',
    total: 20,
    available: 2,
    occupied: 18
  },
  {
    id: '3',
    name: 'Paracetamol',
    type: 'medicine',
    total: 1000,
    available: 50,
    occupied: 950,
    lowStockThreshold: 100
  },
  {
    id: '4',
    name: 'X-Ray Machine',
    type: 'equipment',
    total: 3,
    available: 1,
    occupied: 2
  },
  {
    id: '5',
    name: 'MRI Scanner',
    type: 'equipment',
    total: 2,
    available: 0,
    occupied: 2
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Upcoming Appointment',
    message: 'Your appointment with Dr. Sarah Johnson is tomorrow at 10:00 AM',
    type: 'info',
    timestamp: '2025-01-19T08:00:00Z',
    read: false
  },
  {
    id: '2',
    title: 'Low Stock Alert',
    message: 'Paracetamol stock is running low (50 remaining)',
    type: 'warning',
    timestamp: '2025-01-19T09:30:00Z',
    read: false
  },
  {
    id: '3',
    title: 'Bed Capacity Warning',
    message: 'ICU beds are at 90% capacity',
    type: 'error',
    timestamp: '2025-01-19T10:15:00Z',
    read: true
  }
];