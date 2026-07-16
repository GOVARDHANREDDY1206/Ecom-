import React from 'react';
import {View, Text, Alert, StyleSheet} from 'react-native';
import {createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem} from '@react-navigation/drawer';
import HomeScreen from '../screens/HomeScreen';
import {OrdersScreen, ProfileScreen, SettingsScreen} from '../screens/PlaceholderScreens';
import MedicineStack from './MedicineStack';
import {useAuth} from '../context/AuthContext';

const Drawer = createDrawerNavigator();

// Custom drawer content: rep header (name, company code, avatar) + active-item
// highlight (via drawerActiveTintColor below) + Logout with confirmation.
const CustomDrawerContent = (props: any) => {
  const {user, logout} = useAuth();
  const confirmLogout = () =>
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Logout', style: 'destructive', onPress: logout},
    ]);

  return (
    <DrawerContentScrollView {...props}>
      <View style={s.header}>
        <View style={s.avatar}><Text style={s.avatarText}>{user?.name?.charAt(0) ?? 'U'}</Text></View>
        <Text style={s.name}>{user?.name}</Text>
        <Text style={s.company}>Company Code: {user?.companyCode}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem label="Logout" labelStyle={{color: '#E53935', fontWeight: '700'}} onPress={confirmLogout} />
    </DrawerContentScrollView>
  );
};

const DrawerNavigator = () => (
  <Drawer.Navigator
    drawerContent={props => <CustomDrawerContent {...props} />}
    screenOptions={{
      headerShown: true,
      headerStyle: {backgroundColor: '#1976D2'},
      headerTintColor: '#fff',
      swipeEdgeWidth: 40, // only opens on swipe starting near the left edge
      drawerActiveTintColor: '#1976D2',
      drawerActiveBackgroundColor: '#E3F2FD',
    }}>
    <Drawer.Screen name="Home" component={HomeScreen} options={{title: 'Pharmacy App'}} />
    <Drawer.Screen name="MedicineCatalog" component={MedicineStack} options={{title: 'Medicine Catalog', headerShown: false}} />
    <Drawer.Screen name="Orders" component={OrdersScreen} options={{title: 'My Orders'}} />
    <Drawer.Screen name="Profile" component={ProfileScreen} />
    <Drawer.Screen name="Settings" component={SettingsScreen} />
  </Drawer.Navigator>
);

export default DrawerNavigator;

const s = StyleSheet.create({
  header: {backgroundColor: '#1976D2', paddingVertical: 28, alignItems: 'center', marginBottom: 10},
  avatar: {width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center'},
  avatarText: {fontSize: 26, fontWeight: '700', color: '#1976D2'},
  name: {marginTop: 10, color: '#fff', fontSize: 17, fontWeight: '700'},
  company: {color: '#fff', marginTop: 3, fontSize: 12},
});
