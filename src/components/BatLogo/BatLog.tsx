import React from 'react';
import { View, Text, Image } from 'react-native';

import { styles } from './BatLogoStyles';
const logoBat = require('../../../assets/bat_logo.png');

export function BatLogo() {
  return (
    <View>
      <Text style={styles.title}>
        BAT PASS GENERATOR
      </Text>
        <Image source={logoBat} style={{resizeMode: 'contain', height: 180}} />
    </View>
  );
}

export default BatLogo;