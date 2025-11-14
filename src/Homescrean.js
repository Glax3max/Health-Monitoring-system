import React, { useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { BleManager } from 'react-native-ble-plx';

const manager = new BleManager();

export default function HomeScreen({ navigation }) {
  const [devices, setDevices] = useState([]);

  const scanDevices = () => {
    setDevices([]);
    manager.startDeviceScan(null, null, (error, device) => {
      if (error) return;
      if (device?.name && device.name.includes('Fit')) {
        setDevices(prev => {
          const exists = prev.find(d => d.id === device.id);
          return exists ? prev : [...prev, device];
        });
      }
    });
    setTimeout(() => manager.stopDeviceScan(), 8000);
  };

  const connectToDevice = async (device) => {
    const connected = await manager.connectToDevice(device.id);
    await connected.discoverAllServicesAndCharacteristics();
    navigation.navigate('Monitor', { device: connected });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Connect to Fitness Band</Text>
      <Button title="Scan Devices" onPress={scanDevices} />
      <FlatList
        data={devices}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Button title={`Connect to ${item.name}`} onPress={() => connectToDevice(item)} />
        )}
      />
    </View>
  );
}
