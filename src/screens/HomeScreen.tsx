import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useWallet } from '../hooks/useWallet';

export default function HomeScreen() {
  const { address, loadWallet } = useWallet();

  useEffect(() => {
    loadWallet();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tether Multi-Chain Wallet</Text>
      <Text style={styles.address}>
        {address ? address : "Henüz cüzdan yok"}
      </Text>
      <Text style={styles.usdt}>USDT Bakiye: 1,250.00 $</Text>
      <Text style={styles.network}>Ağ: Ethereum • Tron • Solana • TON</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, color: '#00A86B', fontWeight: 'bold', marginBottom: 20 },
  address: { color: '#fff', fontSize: 16, marginVertical: 20 },
  usdt: { color: '#00A86B', fontSize: 36, fontWeight: 'bold' },
  network: { color: '#888', marginTop: 30 }
});