import React from 'react';
import {View, Text, FlatList, TouchableOpacity, ScrollView, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {medicines, Medicine} from '../data/medicines';

export type MedicineStackParamList = {
  MedicineList: undefined;
  MedicineDetails: {medicine: Medicine};
};

type ListProps = NativeStackScreenProps<MedicineStackParamList, 'MedicineList'>;
type DetailProps = NativeStackScreenProps<MedicineStackParamList, 'MedicineDetails'>;

export const MedicineListScreen: React.FC<ListProps> = ({navigation}) => (
  <FlatList
    data={medicines}
    keyExtractor={item => item.id.toString()}
    contentContainerStyle={{padding: 15}}
    renderItem={({item}: {item: Medicine}) => (
      <TouchableOpacity style={s.card} onPress={() => navigation.navigate('MedicineDetails', {medicine: item})}>
        <Text style={s.name}>{item.name}</Text>
        <Text style={s.sub}>{item.manufacturer}</Text>
        <View style={s.row}>
          <Text style={s.category}>{item.category}</Text>
          <Text style={s.price}>Rs. {item.price}</Text>
        </View>
        <Text style={s.sub}>Stock : {item.stock}</Text>
      </TouchableOpacity>
    )}
  />
);

export const MedicineDetailsScreen: React.FC<DetailProps> = ({route}) => {
  const {medicine} = route.params;
  return (
    <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 20}}>
      <View style={s.card}>
        <Text style={s.detailTitle}>{medicine.name}</Text>
        <Row label="Manufacturer" value={medicine.manufacturer} />
        <Row label="Category" value={medicine.category} />
        <Row label="Price" value={`Rs. ${medicine.price}`} />
        <Row label="Stock" value={String(medicine.stock)} />
        <Text style={[s.name, {marginTop: 15}]}>Description</Text>
        <Text style={s.sub}>{medicine.description}</Text>
      </View>
    </ScrollView>
  );
};

const Row = ({label, value}: {label: string; value: string}) => (
  <View style={s.row}><Text style={s.name}>{label}</Text><Text style={s.sub}>{value}</Text></View>
);

const s = StyleSheet.create({
  card: {backgroundColor: '#fff', borderRadius: 12, padding: 18, marginBottom: 15, elevation: 3},
  name: {fontSize: 16, fontWeight: '700', color: '#212121'},
  sub: {marginTop: 4, color: '#757575', fontSize: 14},
  row: {flexDirection: 'row', justifyContent: 'space-between', marginTop: 10},
  category: {color: '#1976D2', fontWeight: '600'},
  price: {fontWeight: '700', color: '#43A047'},
  detailTitle: {fontSize: 22, fontWeight: '700', color: '#1976D2', marginBottom: 15},
});
