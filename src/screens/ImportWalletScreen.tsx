import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { useWallet } from '../hooks/useWallet';

export default function ImportWalletScreen() {
  const [phrase, setPhrase] = useState('');
  const { importWallet } = useWallet();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cüzdanı İçe Aktar</Text>
      <TextInput
        style={styles.input}
        placeholder="12 kelimeyi boşlukla yaz..."
        placeholderTextColor="#666"
        value={phrase}
        onChangeText={setPhrase}
        multiline
      />
      <Button title="İÇE AKTAR" onPress={() => importWallet(phrase)} color="#00A86B" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  title: { fontSize: 28, color: '#00A86B', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: '#1e1e1e', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 20, height: 120, textAlignVertical: 'top' }
});