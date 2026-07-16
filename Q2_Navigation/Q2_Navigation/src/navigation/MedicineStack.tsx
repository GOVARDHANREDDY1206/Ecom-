import React from 'react';
import {TouchableOpacity, Text} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {DrawerActions} from '@react-navigation/native';
import {MedicineListScreen, MedicineDetailsScreen, MedicineStackParamList} from '../screens/MedicineScreens';

const Stack = createNativeStackNavigator<MedicineStackParamList>();

// Drawer.Screen for this route has headerShown:false, so this stack owns its
// own header; add hamburger manually on the list screen to reopen the drawer.
const MedicineStack = () => (
  <Stack.Navigator screenOptions={{headerStyle: {backgroundColor: '#1976D2'}, headerTintColor: '#fff'}}>
    <Stack.Screen
      name="MedicineList"
      component={MedicineListScreen}
      options={({navigation}) => ({
        title: 'Medicine Catalog',
        headerLeft: () => (
          <TouchableOpacity onPress={() => navigation.getParent()?.dispatch(DrawerActions.openDrawer())} style={{paddingHorizontal: 10}}>
            <Text style={{fontSize: 20, color: '#fff'}}>≡</Text>
          </TouchableOpacity>
        ),
      })}
    />
    <Stack.Screen name="MedicineDetails" component={MedicineDetailsScreen} options={{title: 'Medicine Details'}} />
  </Stack.Navigator>
);

export default MedicineStack;
