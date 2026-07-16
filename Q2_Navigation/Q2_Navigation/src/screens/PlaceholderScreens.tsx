import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useAuth} from '../context/AuthContext';

export const OrdersScreen = () => (
  <View style={s.container}>
    <Text style={s.title}>My Orders</Text>
    <Text style={s.text}>No orders found. Orders will appear here.</Text>
  </View>
);

export const ProfileScreen = () => {
  const {user} = useAuth();
  return (
    <View style={s.container}>
      <Text style={s.title}>{user?.name}</Text>
      <Text style={s.text}>Company Code: {user?.companyCode}</Text>
      <Text style={s.text}>Email: {user?.email}</Text>
    </View>
  );
};

export const SettingsScreen = () => (
  <View style={s.container}>
    <Text style={s.title}>Settings</Text>
    <Text style={s.text}>App Version: 1.0.0</Text>
    <Text style={s.text}>Theme: Default</Text>
    <Text style={s.text}>Notifications: Enabled</Text>
  </View>
);

const s = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F5F5', alignItems: 'center', paddingTop: 40, padding: 20},
  title: {fontSize: 22, fontWeight: '700', marginBottom: 15, color: '#1976D2'},
  text: {fontSize: 15, color: '#555', marginBottom: 8},
});
