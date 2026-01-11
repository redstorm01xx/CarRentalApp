import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { globalStyles } from '../styles/global';
import { useAuth } from '../context/AuthContext';
import { getCars, getRentals } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CarCard from '../components/CarCard';
import RentalForm from '../components/RentalForm';
import Footer from '../components/Footer';
import { Car, Rental } from '../data/types';

const UserDashboard: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async (): Promise<void> => {
    try {
      const carsData = await getCars();
      const rentalsData = await getRentals();
      setCars(carsData);
      setRentals(rentalsData);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de charger les données');
    }
  };

  const handleRent = (car: Car): void => {
    setSelectedCar(car);
  };

  const handleRentalSubmit = async (rentalData: { carId: number; startDate: string; endDate: string; totalPrice: number }): Promise<void> => {
    try {
      if (!user) return;

      const newRental: Rental = { 
        id: Date.now(), 
        userId: user.id, 
        ...rentalData,
        status: 'active'
      };
      
      const updatedRentals = [...rentals, newRental];
      setRentals(updatedRentals);
      await AsyncStorage.setItem('rentals', JSON.stringify(updatedRentals));
      
      const updatedCars = cars.map(car => 
        car.id === rentalData.carId ? { ...car, available: false } : car
      );
      setCars(updatedCars);
      await AsyncStorage.setItem('cars', JSON.stringify(updatedCars));
      
      setSelectedCar(null);
      Alert.alert('Succès', 'Location confirmée avec succès!');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de confirmer la location');
    }
  };

  const handleCancelRental = (): void => {
    setSelectedCar(null);
  };

  const userRentals = rentals.filter(r => r.userId === user?.id);

  if (selectedCar) {
    return (
      <RentalForm 
        car={selectedCar} 
        onSubmit={handleRentalSubmit}
        onCancel={handleCancelRental}
      />
    );
  }

  return (
    <ScrollView style={globalStyles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <Text style={globalStyles.title}>Tableau de bord</Text>
      
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Voitures disponibles</Text>
        {cars.filter(car => car.available).map(car => (
          <CarCard key={car.id} car={car} onRent={handleRent} />
        ))}
        {cars.filter(car => car.available).length === 0 && (
          <Text style={globalStyles.text}>Aucune voiture disponible pour le moment</Text>
        )}
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Mes locations</Text>
        {userRentals.length === 0 ? (
          <Text style={globalStyles.text}>Aucune location pour le moment</Text>
        ) : (
          userRentals.map(rental => {
            const car = cars.find(c => c.id === rental.carId);
            return (
              <View key={rental.id} style={[globalStyles.card, { marginVertical: 4 }]}>
                <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>
                  {car ? `${car.brand} ${car.model}` : 'Voiture'}
                </Text>
                <Text style={globalStyles.text}>Du {rental.startDate} au {rental.endDate}</Text>
                <Text style={globalStyles.text}>Prix total : {rental.totalPrice} DHS</Text>
                <View style={[globalStyles.badge, rental.status === 'active' ? globalStyles.available : globalStyles.unavailable]}>
                  <Text style={{ color: rental.status === 'active' ? '#155724' : '#721c24', fontSize: 12 }}>
                    {rental.status === 'active' ? 'En cours' : 'Terminée'}
                  </Text>
                </View>
              </View>
            );
          })
        )}
      </View>
        <Footer />
    </ScrollView>
  );
};

export default UserDashboard;