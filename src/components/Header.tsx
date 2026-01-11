import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { globalStyles } from '../styles/global';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = (): void => {
    logout();
  };

  return (
    <SafeAreaView style={{ backgroundColor: '#2c3e50' }}>
      <View style={{ 
        backgroundColor: '#2c3e50', 
        paddingHorizontal: 16, 
        paddingVertical: 12,
        paddingTop: 10 // Ajustement pour iOS
      }}>
        <View style={[globalStyles.row, { justifyContent: 'space-between', alignItems: 'center' }]}>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>
            Location de Voitures
          </Text>
          {user && (
            <View style={[globalStyles.row, { alignItems: 'center' }]}>
              <Text style={{ color: 'white', marginRight: 12, fontSize: 14 }}>
                {user.name} ({user.role})
              </Text>
              <TouchableOpacity 
                onPress={handleLogout}
                style={{
                  backgroundColor: '#e74c3c',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 5
                }}
              >
                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 12 }}>
                  Déconnexion
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Header;