import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, Platform } from 'react-native';
import { globalStyles } from '../styles/global';
import { Car } from '../data/types';
import DateTimePicker from '@react-native-community/datetimepicker';

interface RentalFormProps {
  car: Car;
  onSubmit: (rentalData: { carId: number; startDate: string; endDate: string; totalPrice: number }) => void;
  onCancel: () => void;
}

const RentalForm: React.FC<RentalFormProps> = ({ car, onSubmit, onCancel }) => {
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  });
  const [showStartPicker, setShowStartPicker] = useState<boolean>(false);
  const [showEndPicker, setShowEndPicker] = useState<boolean>(false);

  // Formater la date en YYYY-MM-DD
  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  // Obtenir la date minimale (aujourd'hui)
  const getTodayDate = (): string => {
    return formatDate(new Date());
  };

  // Obtenir la date minimale pour la fin (début + 1 jour)
  const getMinEndDate = (): string => {
    const minDate = new Date(startDate);
    minDate.setDate(minDate.getDate() + 1);
    return formatDate(minDate);
  };

  const calculatePrice = (): number => {
    const timeDiff = endDate.getTime() - startDate.getTime();
    const days = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    return days > 0 ? days * car.price : 0;
  };

  const getNumberOfDays = (): number => {
    const timeDiff = endDate.getTime() - startDate.getTime();
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  };

  const handleStartDateChange = (event: any, selectedDate?: Date) => {
    setShowStartPicker(false);
    if (selectedDate) {
      setStartDate(selectedDate);
      // Si la nouvelle date de début est après la date de fin, mettre à jour la date de fin
      if (selectedDate >= endDate) {
        const newEndDate = new Date(selectedDate);
        newEndDate.setDate(newEndDate.getDate() + 1);
        setEndDate(newEndDate);
      }
    }
  };

  const handleEndDateChange = (event: any, selectedDate?: Date) => {
    setShowEndPicker(false);
    if (selectedDate && selectedDate > startDate) {
      setEndDate(selectedDate);
    } else if (selectedDate) {
      Alert.alert('Erreur', 'La date de fin doit être après la date de début');
    }
  };

  const handleSubmit = (): void => {
    const totalPrice = calculatePrice();
    
    if (startDate >= endDate) {
      Alert.alert('Erreur', 'La date de fin doit être après la date de début');
      return;
    }

    if (totalPrice <= 0) {
      Alert.alert('Erreur', 'Les dates sélectionnées sont invalides');
      return;
    }

    onSubmit({ 
      carId: car.id, 
      startDate: formatDate(startDate), 
      endDate: formatDate(endDate),
      totalPrice
    });
  };

  const totalPrice = calculatePrice();
  const days = getNumberOfDays();

  return (
    <ScrollView style={globalStyles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <Text style={globalStyles.title}>Location: {car.brand} {car.model}</Text>
      
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Sélectionnez les dates</Text>
        
        <Text style={globalStyles.text}>Date de début:</Text>
        <TouchableOpacity onPress={() => setShowStartPicker(true)}>
          <TextInput
            style={globalStyles.input}
            placeholder="Sélectionner une date"
            value={formatDate(startDate)}
            editable={false}
            pointerEvents="none"
          />
        </TouchableOpacity>
        
        {showStartPicker && (
          <DateTimePicker
            value={startDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleStartDateChange}
            minimumDate={new Date()}
          />
        )}

        <Text style={globalStyles.text}>Date de fin:</Text>
        <TouchableOpacity onPress={() => setShowEndPicker(true)}>
          <TextInput
            style={globalStyles.input}
            placeholder="Sélectionner une date"
            value={formatDate(endDate)}
            editable={false}
            pointerEvents="none"
          />
        </TouchableOpacity>
        
        {showEndPicker && (
          <DateTimePicker
            value={endDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleEndDateChange}
            minimumDate={new Date(startDate.getTime() + 24 * 60 * 60 * 1000)} // Début + 1 jour
          />
        )}

        {totalPrice > 0 && (
          <View style={[globalStyles.card, { backgroundColor: '#f8f9fa', marginVertical: 12 }]}>
            <Text style={[globalStyles.subtitle, { textAlign: 'center' }]}>Détails de la location</Text>
            <View style={globalStyles.row}>
              <Text style={globalStyles.text}>Prix par jour:</Text>
              <Text style={globalStyles.text}>{car.price}€</Text>
            </View>
            <View style={globalStyles.row}>
              <Text style={globalStyles.text}>Nombre de jours:</Text>
              <Text style={globalStyles.text}>{days}</Text>
            </View>
            <View style={globalStyles.row}>
              <Text style={[globalStyles.text, { fontWeight: 'bold' }]}>Total:</Text>
              <Text style={[globalStyles.text, { fontWeight: 'bold', color: '#27ae60' }]}>
                {totalPrice}€
              </Text>
            </View>
          </View>
        )}

        <View style={[globalStyles.row, { marginTop: 16 }]}>
          <TouchableOpacity 
            style={[globalStyles.button, { flex: 1, marginHorizontal: 4, backgroundColor: '#3498db' }]}
            onPress={handleSubmit}
            disabled={totalPrice <= 0}
          >
            <Text style={globalStyles.buttonText}>Confirmer</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[globalStyles.button, { flex: 1, marginHorizontal: 4, backgroundColor: '#95a5a6' }]}
            onPress={onCancel}
          >
            <Text style={globalStyles.buttonText}>Annuler</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default RentalForm;