import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { globalStyles } from '../styles/global';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useAuth();

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Location de Voitures</Text>
      
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Bienvenue</Text>
        <Text style={globalStyles.text}>
          Découvrez notre large gamme de véhicules et profitez de nos tarifs compétitifs
        </Text>
        
        {!user ? (
          <View>
            <TouchableOpacity 
              style={globalStyles.button}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={globalStyles.buttonText}>Se connecter</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity 
            style={globalStyles.button}
            onPress={() => navigation.navigate(user.role === 'admin' ? 'AdminDashboard' : 'UserDashboard')}
          >
            <Text style={globalStyles.buttonText}>
              Accéder au tableau de bord
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitle}>Nos services</Text>
        <Text style={globalStyles.text}>• Large choix de véhicules</Text>
        <Text style={globalStyles.text}>• Tarifs compétitifs</Text>
        <Text style={globalStyles.text}>• Réservation rapide</Text>
        <Text style={globalStyles.text}>• Paiement sécurisé</Text>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;