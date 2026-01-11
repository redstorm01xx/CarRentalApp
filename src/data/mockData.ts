import { User, Car, Rental } from './types';

export const users: User[] = [
  { 
    id: 1, 
    name: 'Admin', 
    role: 'admin', 
    email: 'admin@location.com',
    password: 'admin123'
  },
  { 
    id: 2, 
    name: 'Jean Dupont', 
    role: 'user', 
    email: 'jean.dupont@email.com',
    password: 'user123'
  },
];

export const cars: Car[] = [
  { 
    id: 1, 
    model: 'Corolla', 
    brand: 'Toyota',
    price: 50, 
    available: true,
    year: 2022,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400'
  },
  { 
    id: 2, 
    model: 'Civic', 
    brand: 'Honda',
    price: 60, 
    available: false,
    year: 2023,
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=400'
  },
];

export const rentals: Rental[] = [
  { 
    id: 1, 
    userId: 2, 
    carId: 1, 
    startDate: '2024-01-01', 
    endDate: '2024-01-05',
    totalPrice: 200,
    status: 'completed'
  },
];