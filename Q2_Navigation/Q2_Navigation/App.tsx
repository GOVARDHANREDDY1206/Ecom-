import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AuthProvider, useAuth} from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import DrawerNavigator from './src/navigation/DrawerNavigator';

const Root = () => {
  const {token, isLoading} = useAuth();
  if (isLoading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return <NavigationContainer>{token ? <DrawerNavigator /> : <LoginScreen />}</NavigationContainer>;
};

const App = () => (
  <AuthProvider>
    <Root />
  </AuthProvider>
);

export default App;
