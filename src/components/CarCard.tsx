import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { globalStyles } from '../styles/global';
import { Car } from '../data/types';

interface CarCardProps {
  car: Car;
  onRent: (car: Car) => void;
}

const CarCard: React.FC<CarCardProps> = ({ car, onRent }) => {
  return (
    <View style={[globalStyles.card, { marginVertical: 8 }]}>
      <Image 
        source={{ uri: car.image }} 
        style={{ width: '100%', height: 150, borderRadius: 8, marginBottom: 12 }}
        resizeMode="cover"
      />
      <Text style={[globalStyles.text, { fontWeight: 'bold', fontSize: 18 }]}>
        {car.brand} {car.model}
      </Text>
      <Text style={globalStyles.text}>Année: {car.year}</Text>
      <Text style={globalStyles.text}>Prix: {car.price}€/jour</Text>
      <View style={globalStyles.row}>
        <Text style={globalStyles.text}>Disponible:</Text>
        <View style={[globalStyles.badge, car.available ? globalStyles.available : globalStyles.unavailable]}>
          <Text style={{ color: car.available ? '#155724' : '#721c24', fontSize: 12 }}>
            {car.available ? 'Oui' : 'Non'}
          </Text>
        </View>
      </View>
      {car.available && (
        <TouchableOpacity 
          style={[globalStyles.button, { backgroundColor: '#27ae60', marginTop: 12 }]}
          onPress={() => onRent(car)}
        >
          <Text style={globalStyles.buttonText}>Louer cette voiture</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CarCard;