import AsyncStorage from '@react-native-async-storage/async-storage';
import { users, cars, rentals } from '../data/mockData';
import { User, Car, Rental } from '../data/types';

export const initializeData = async (): Promise<void> => {
  try {
    const existingUsers = await AsyncStorage.getItem('users');
    if (!existingUsers) {
      await AsyncStorage.setItem('users', JSON.stringify(users));
    }

    const existingCars = await AsyncStorage.getItem('cars');
    if (!existingCars) {
      await AsyncStorage.setItem('cars', JSON.stringify(cars));
    }

    const existingRentals = await AsyncStorage.getItem('rentals');
    if (!existingRentals) {
      await AsyncStorage.setItem('rentals', JSON.stringify(rentals));
    }
  } catch (error) {
    console.error('Error initializing data:', error);
  }
};

export const getUsers = async (): Promise<User[]> => {
  try {
    const usersData = await AsyncStorage.getItem('users');
    return usersData ? JSON.parse(usersData) : users;
  } catch (error) {
    console.error('Error getting users:', error);
    return users;
  }
};

export const getCars = async (): Promise<Car[]> => {
  try {
    const carsData = await AsyncStorage.getItem('cars');
    return carsData ? JSON.parse(carsData) : cars;
  } catch (error) {
    console.error('Error getting cars:', error);
    return cars;
  }
};

export const getRentals = async (): Promise<Rental[]> => {
  try {
    const rentalsData = await AsyncStorage.getItem('rentals');
    return rentalsData ? JSON.parse(rentalsData) : rentals;
  } catch (error) {
    console.error('Error getting rentals:', error);
    return rentals;
  }
};