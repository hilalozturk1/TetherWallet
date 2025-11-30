import React from 'react';
import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import { useWallet } from '../hooks/useWallet';

export default function CreateWalletScreen() {
  const { createWallet } = useWallet();

  const handleCreate = async () => {
    const phrase = await createWallet();
    Alert.alert("Cüzdan Oluşturuldu!", phrase, [{ text: "Kopyaladım" }]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yeni Cüzdan Oluştur</Text>
      <Text style={styles.desc}>12 kelime ile güvenli cüzdan oluştur</Text>
      <Button title="CÜZDAN OLUŞTUR" onPress={handleCreate} color="#00A86B" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 30, justifyContent: 'center' },
  title: { fontSize: 32, color: '#00A86B', textAlign: 'center', marginBottom: 20 },
  desc: { color: '#aaa', textAlign: 'center', marginBottom: 40 }
});