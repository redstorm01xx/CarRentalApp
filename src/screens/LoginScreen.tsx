import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { globalStyles } from '../styles/global';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../utils/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../context/AuthContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import Footer from '../components/Footer';

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState<boolean>(false);
  const { login } = useAuth();

  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  // Validation d'email
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async (): Promise<void> => {
    if (!formData.email || !formData.password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    // Validation email
    if (!isValidEmail(formData.email)) {
      Alert.alert('Erreur', 'Veuillez entrer une adresse email valide');
      return;
    }

    setLoading(true);
    try {
      const usersData = await getUsers();

      // Vérification admin
      if (formData.email === 'admin@location.com' && formData.password === 'admin123') {
        const adminUser = usersData.find(u => u.role === 'admin');
        if (adminUser) {
          await login(adminUser);
          setLoading(false);
          return;
        }
      }

      // Vérification utilisateur normal
      const user = usersData.find(u => 
        u.email === formData.email && u.password === formData.password
      );

      if (user) {
        await login(user);
      } else {
        Alert.alert('Erreur', 'Email ou mot de passe incorrect');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (): Promise<void> => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    // Validation email
    if (!isValidEmail(formData.email)) {
      Alert.alert('Erreur', 'Veuillez entrer une adresse email valide');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Erreur', 'Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);
    try {
      const existingUsers = await getUsers();

      if (existingUsers.find(u => u.email === formData.email)) {
        Alert.alert('Erreur', 'Cet email est déjà utilisé');
        setLoading(false);
        return;
      }

      const newUser: User = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: 'user'
      };

      const updatedUsers = [...existingUsers, newUser];
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
      await login(newUser);
      Alert.alert('Succès', 'Compte créé avec succès!');
    } catch (error) {
      console.error('Signup error:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = (): void => {
    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
  };

  return (
    <ScrollView style={globalStyles.container} contentContainerStyle={{ flexGrow: 1 }}>
      <Text style={globalStyles.title}>
        {isLogin ? 'Connexion' : 'Inscription'}
      </Text>

      <View style={globalStyles.card}>
        {!isLogin && (
          <TextInput
            style={globalStyles.input}
            placeholder="Nom complet"
            value={formData.name}
            onChangeText={(text) => handleInputChange('name', text)}
            editable={!loading}
          />
        )}
        
        <TextInput
          style={globalStyles.input}
          placeholder="Adresse email"
          value={formData.email}
          onChangeText={(text) => handleInputChange('email', text)}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          editable={!loading}
        />
        
        <TextInput
          style={globalStyles.input}
          placeholder="Mot de passe"
          value={formData.password}
          onChangeText={(text) => handleInputChange('password', text)}
          secureTextEntry
          editable={!loading}
        />
        
        {!isLogin && (
          <TextInput
            style={globalStyles.input}
            placeholder="Confirmer le mot de passe"
            value={formData.confirmPassword}
            onChangeText={(text) => handleInputChange('confirmPassword', text)}
            secureTextEntry
            editable={!loading}
          />
        )}

        <TouchableOpacity 
          style={[globalStyles.button, loading && { backgroundColor: '#95a5a6' }]}
          onPress={isLogin ? handleLogin : handleSignup}
          disabled={loading}
        >
          <Text style={globalStyles.buttonText}>
            {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : "S'inscrire")}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => {
            setIsLogin(!isLogin);
            resetForm();
          }}
          disabled={loading}
        >
          <Text style={[globalStyles.text, { 
            textAlign: 'center', 
            color: '#3498db',
            opacity: loading ? 0.5 : 1
          }]}>
            {isLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? Se connecter"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={globalStyles.card}>
        <Text style={[globalStyles.subtitle, { textAlign: 'center' }]}>
          Comptes de test
        </Text>
        <Text style={globalStyles.text}>
          <Text style={{ fontWeight: 'bold' }}>Admin:</Text> admin@location.com / admin123
        </Text>
        <Text style={globalStyles.text}>
          <Text style={{ fontWeight: 'bold' }}>Utilisateur:</Text> jean.dupont@email.com / user123
        </Text>
      </View>

      <Footer />
    </ScrollView>
  );
};

export default LoginScreen;