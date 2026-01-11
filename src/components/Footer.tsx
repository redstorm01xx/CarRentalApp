import React from 'react';
import { View, Text, Linking } from 'react-native';
import { globalStyles } from '../styles/global';

const Footer: React.FC = () => {
  const openLink = (url: string): void => {
    Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
  };

  return (
    <View style={{ 
      backgroundColor: '#2c3e50', 
      padding: 20,
      width: '100%'
    }}>
      <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' }}>
        Contactez-nous
      </Text>
      
      <View style={{ marginBottom: 10 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>📞 +212 663 32 02 16</Text>
        <Text style={{ color: 'white', textAlign: 'center' }}>✉️ ridarayane07@gmail.com</Text>
        <Text style={{ color: 'white', textAlign: 'center' }}>📍 Hay Nassim , Casablanca</Text>
      </View>

      <View style={{ marginBottom: 15 }}>
        <Text style={{ color: '#3498db', textAlign: 'center', marginBottom: 8 }}>Suivez-nous</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 15 }}>
          <Text 
            style={{ color: 'white' }} 
            onPress={() => openLink('https://facebook.com')}
          >
            📘 Facebook
          </Text>
          <Text 
            style={{ color: 'white' }} 
            onPress={() => openLink('https://instagram.com')}
          >
            📷 Instagram
          </Text>
          <Text 
            style={{ color: 'white' }} 
            onPress={() => openLink('https://twitter.com')}
          >
            🐦 Twitter
          </Text>
        </View>
      </View>

      <Text style={{ color: '#bdc3c7', textAlign: 'center', fontSize: 12 }}>
        © 2024 Location de Voitures. Tous droits réservés.
      </Text>
    </View>
  );
};

export default Footer;