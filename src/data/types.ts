export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    role: 'admin' | 'user';
  }
  
  export interface Car {
    id: number;
    model: string;
    brand: string;
    price: number;
    available: boolean;
    year: number;
    image: string;
  }
  
  export interface Rental {
    id: number;
    userId: number;
    carId: number;
    startDate: string;
    endDate: string;
    totalPrice: number;
    status: 'active' | 'completed' | 'cancelled';
  }