import { useState } from 'react';
import * as Keychain from 'react-native-keychain';
import { generateMnemonic } from 'bip39';

export const useWallet = () => {
  const [mnemonic, setMnemonic] = useState<string | null>(null);
  const [address, setAddress] = useState<string | null>(null);

  const createWallet = async () => {
    const phrase = generateMnemonic(128);
    await Keychain.setGenericPassword('mnemonic', phrase);
    setMnemonic(phrase);
    setAddress("0x..." + Math.random().toString(36).substring(7)); // Demo
    return phrase;
  };

  const importWallet = async (phrase: string) => {
    await Keychain.setGenericPassword('mnemonic', phrase);
    setMnemonic(phrase);
    setAddress("0x..." + Math.random().toString(36).substring(7));
  };

  const loadWallet = async () => {
    const credentials = await Keychain.getGenericPassword();
    if (credentials) setMnemonic(credentials.password);
  };

  return { mnemonic, address, createWallet, importWallet, loadWallet };
};