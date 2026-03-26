import React from 'react';
import { Text, View} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import styles from '../screens/Style';
import { BatLogo } from '../components/BatLogo/BatLog';
import { BatTextInput } from '../components/BatTextInput/BatTextInput';
import { BatButton } from '../components/BatButton/BatButton';

export default function Home() {
  return (
    <View style={styles.appcontainer}>
      <View style={styles.logoContainer}>
        <BatLogo />
      </View>

      <View style={styles.inputContainer}>
        <BatButton />    
        </View> 
      <StatusBar style="light" />
    </View>
  );
}