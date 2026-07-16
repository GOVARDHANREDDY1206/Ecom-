import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useAuth} from '../context/AuthContext';

const HomeScreen = () => {
  const {user} = useAuth();
  return (
    <View style={s.container}>
      <Text style={s.title}>Welcome, {user?.name}</Text>
      <Text style={s.text}>Company Code: {user?.companyCode}</Text>
      <Text style={s.text}>{user?.email}</Text>
      <Text style={s.hint}>Tap the menu icon (top-left) or swipe from the left edge to navigate.</Text>
    </View>
  );
};

export default HomeScreen;

const s = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', padding: 24, paddingTop: 40},
  title: {fontSize: 22, fontWeight: '700', color: '#1976D2', marginBottom: 10},
  text: {fontSize: 15, color: '#555', marginBottom: 4},
  hint: {marginTop: 20, color: '#888', fontSize: 13},
});
