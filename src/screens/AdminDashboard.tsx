import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { globalStyles } from '../styles/global';
import { getCars, getRentals } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Car, Rental } from '../data/types';

interface NewCarForm {
  model: string;
  brand: string;
  price: string;
  year: string;
  available: boolean;
  image: string;
}

const AdminDashboard: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [newCar, setNewCar] = useState<NewCarForm>({ 
    model: '', 
    brand: '', 
    price: '', 
    year: new Date().getFullYear().toString(),
    available: true,
    image: '' 
  });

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

  const handleAddCar = async (): Promise<void> => {
    if (!newCar.brand || !newCar.model || !newCar.price || !newCar.image) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    // Validation des nombres
    const price = parseInt(newCar.price);
    const year = parseInt(newCar.year);
    
    if (isNaN(price) || price <= 0) {
      Alert.alert('Erreur', 'Le prix doit être un nombre positif');
      return;
    }

    if (isNaN(year) || year < 1900 || year > new Date().getFullYear() + 1) {
      Alert.alert('Erreur', 'L\'année doit être valide');
      return;
    }

    try {
      const car: Car = { 
        id: Date.now(), 
        model: newCar.model,
        brand: newCar.brand,
        price: price,
        year: year,
        available: newCar.available,
        image: newCar.image
      };
      
      const updatedCars = [...cars, car];
      setCars(updatedCars);
      await AsyncStorage.setItem('cars', JSON.stringify(updatedCars));
      
      setNewCar({ 
        model: '', 
        brand: '', 
        price: '', 
        year: new Date().getFullYear().toString(),
        available: true,
        image: '' 
      });
      
      Alert.alert('Succès', 'Voiture ajoutée avec succès!');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d\'ajouter la voiture');
    }
  };

  const handleDeleteCar = async (id: number): Promise<void> => {
    Alert.alert(
      'Confirmation',
      'Êtes-vous sûr de vouloir supprimer cette voiture ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedCars = cars.filter(car => car.id !== id);
              setCars(updatedCars);
              await AsyncStorage.setItem('cars', JSON.stringify(updatedCars));
              Alert.alert('Succès', 'Voiture supprimée avec succès!');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer la voiture');
            }
          }
        }
      ]
    );
  };

  const toggleCarAvailability = async (id: number): Promise<void> => {
    try {
      const updatedCars = cars.map(car => 
        car.id === id ? { ...car, available: !car.available } : car
      );
      setCars(updatedCars);
      await AsyncStorage.setItem('cars', JSON.stringify(updatedCars));
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de modifier la disponibilité');
    }
  };

  const handleDeleteRental = async (id: number): Promise<void> => {
    Alert.alert(
      'Confirmation',
      'Êtes-vous sûr de vouloir supprimer cette location ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Supprimer', 
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedRentals = rentals.filter(rental => rental.id !== id);
              setRentals(updatedRentals);
              await AsyncStorage.setItem('rentals', JSON.stringify(updatedRentals));
              Alert.alert('Succès', 'Location supprimée avec succès!');
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de supprimer la location');
            }
          }
        }
      ]
    );
  };

  const updateRentalStatus = async (id: number, newStatus: 'active' | 'completed' | 'cancelled'): Promise<void> => {
    try {
      const updatedRentals = rentals.map(rental => 
        rental.id === id ? { ...rental, status: newStatus } : rental
      );
      setRentals(updatedRentals);
      await AsyncStorage.setItem('rentals', JSON.stringify(updatedRentals));
      Alert.alert('Succès', 'Statut mis à jour avec succès!');
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de mettre à jour le statut');
    }
  };

  const availableCarsCount = cars.filter(car => car.available).length;
  const totalRentalsCount = rentals.length;
  const activeRentalsCount = rentals.filter(r => r.status === 'active').length;
  const totalRevenue = rentals.reduce((sum, rental) => sum + (rental.totalPrice || 0), 0);

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Tableau de bord Admin</Text>
      
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Statistiques</Text>
        <View style={globalStyles.row}>
          <Text style={globalStyles.text}>Voitures totales:</Text>
          <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>{cars.length}</Text>
        </View>
        <View style={globalStyles.row}>
          <Text style={globalStyles.text}>Voitures disponibles:</Text>
          <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>{availableCarsCount}</Text>
        </View>
        <View style={globalStyles.row}>
          <Text style={globalStyles.text}>Locations totales:</Text>
          <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>{totalRentalsCount}</Text>
        </View>
        <View style={globalStyles.row}>
          <Text style={globalStyles.text}>Locations actives:</Text>
          <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>{activeRentalsCount}</Text>
        </View>
        <View style={globalStyles.row}>
          <Text style={globalStyles.text}>Revenu total:</Text>
          <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>{totalRevenue} DHS</Text>
        </View>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Ajouter une voiture</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="Marque"
          value={newCar.brand}
          onChangeText={(text) => setNewCar({...newCar, brand: text})}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Modèle"
          value={newCar.model}
          onChangeText={(text) => setNewCar({...newCar, model: text})}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Prix par jour"
          value={newCar.price}
          onChangeText={(text) => setNewCar({...newCar, price: text})}
          keyboardType="numeric"
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Année"
          value={newCar.year}
          onChangeText={(text) => setNewCar({...newCar, year: text})}
          keyboardType="numeric"
        />
        <TextInput
          style={globalStyles.input}
          placeholder="URL de l'image"
          value={newCar.image}
          onChangeText={(text) => setNewCar({...newCar, image: text})}
        />
        <TouchableOpacity style={globalStyles.button} onPress={handleAddCar}>
          <Text style={globalStyles.buttonText}>Ajouter la voiture</Text>
        </TouchableOpacity>
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Gestion des voitures ({cars.length})</Text>
        {cars.map(car => (
          <View key={car.id} style={[globalStyles.card, { marginVertical: 4 }]}>
            <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>{car.brand} {car.model}</Text>
            <Text style={globalStyles.text}>Année: {car.year}</Text>
            <Text style={globalStyles.text}>Prix: {car.price} DHS/jour</Text>
            <View style={globalStyles.row}>
              <Text style={globalStyles.text}>Disponible:</Text>
              <View style={[globalStyles.badge, car.available ? globalStyles.available : globalStyles.unavailable]}>
                <Text style={{ color: car.available ? '#155724' : '#721c24', fontSize: 12 }}>
                  {car.available ? 'Oui' : 'Non'}
                </Text>
              </View>
            </View>
            <View style={[globalStyles.row, { marginTop: 8 }]}>
              <TouchableOpacity 
                style={[globalStyles.button, { flex: 1, marginHorizontal: 4, backgroundColor: car.available ? '#e74c3c' : '#27ae60' }]}
                onPress={() => toggleCarAvailability(car.id)}
              >
                <Text style={globalStyles.buttonText}>
                  {car.available ? 'Rendre Indisponible' : 'Rendre Disponible'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[globalStyles.button, { flex: 1, marginHorizontal: 4, backgroundColor: '#c0392b' }]}
                onPress={() => handleDeleteCar(car.id)}
              >
                <Text style={globalStyles.buttonText}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Gestion des locations ({rentals.length})</Text>
        {rentals.length === 0 ? (
          <Text style={globalStyles.text}>Aucune location pour le moment</Text>
        ) : (
          rentals.map(rental => {
            const car = cars.find(c => c.id === rental.carId);
            return (
              <View key={rental.id} style={[globalStyles.card, { marginVertical: 4 }]}>
                <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>Location #{rental.id}</Text>
                <Text style={globalStyles.text}>Voiture: {car ? `${car.brand} ${car.model}` : 'N/A'}</Text>
                <Text style={globalStyles.text}>Utilisateur ID: {rental.userId}</Text>
                <Text style={globalStyles.text}>Période: Du {rental.startDate} au {rental.endDate}</Text>
                <Text style={globalStyles.text}>Prix: {rental.totalPrice} DHS</Text>
                <View style={[globalStyles.badge, 
                  rental.status === 'active' ? globalStyles.available :
                  rental.status === 'completed' ? { backgroundColor: '#d1ecf1' } :
                  globalStyles.unavailable
                ]}>
                  <Text style={{ 
                    color: rental.status === 'active' ? '#155724' :
                    rental.status === 'completed' ? '#0c5460' : '#721c24',
                    fontSize: 12 
                  }}>
                    {rental.status === 'active' ? 'En cours' : 
                     rental.status === 'completed' ? 'Terminée' : 'Annulée'}
                  </Text>
                </View>
                <View style={[globalStyles.row, { marginTop: 8 }]}>
                  {rental.status === 'active' && (
                    <>
                      <TouchableOpacity 
                        style={[globalStyles.button, { flex: 1, marginHorizontal: 2, backgroundColor: '#27ae60' }]}
                        onPress={() => updateRentalStatus(rental.id, 'completed')}
                      >
                        <Text style={globalStyles.buttonText}>Terminer</Text>
                      </TouchableOpacity>
                      <TouchableOpacity 
                        style={[globalStyles.button, { flex: 1, marginHorizontal: 2, backgroundColor: '#e67e22' }]}
                        onPress={() => updateRentalStatus(rental.id, 'cancelled')}
                      >
                        <Text style={globalStyles.buttonText}>Annuler</Text>
                      </TouchableOpacity>
                    </>
                  )}
                  <TouchableOpacity 
                    style={[globalStyles.button, { flex: 1, marginHorizontal: 2, backgroundColor: '#c0392b' }]}
                    onPress={() => handleDeleteRental(rental.id)}
                  >
                    <Text style={globalStyles.buttonText}>Supprimer</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
    
  );
};

export default AdminDashboard;