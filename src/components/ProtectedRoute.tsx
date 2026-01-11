import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { globalStyles } from '../styles/global';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'user';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={[globalStyles.text, { marginTop: 16 }]}>Chargement...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={globalStyles.title}>Accès non autorisé</Text>
        <Text style={globalStyles.text}>Veuillez vous connecter pour accéder à cette page</Text>
      </View>
    );
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={globalStyles.title}>Accès refusé</Text>
        <Text style={globalStyles.text}>Vous n'avez pas les permissions nécessaires</Text>
      </View>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;