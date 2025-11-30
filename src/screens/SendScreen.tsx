import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';

export default function SendScreen() {
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');

  const send = () => {
    Alert.alert("Gönderildi!", `${amount} USDT → ${to.substring(0,10)}...`, [{ text: "Tamam" }]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>USDT Gönder</Text>
      <TextInput style={styles.input} placeholder="Alıcı adres" value={to} onChangeText={setTo} />
      <TextInput style={styles.input} placeholder="Miktar (USDT)" value={amount} onChangeText={setAmount} keyboardType="numeric" />
      <Button title="GÖNDER (Gas-Free)" onPress={send} color="#00A86B" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  title: { fontSize: 28, color: '#00A86B', textAlign: 'center', marginBottom: 40 },
  input: { backgroundColor: '#1e1e1e', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 20 }
});