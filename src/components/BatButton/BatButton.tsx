import React from 'react';
import { View, Button, Text, Pressable} from 'react-native';
import * as Clipboard from 'expo-clipboard';


import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePass from '../../services/passwordService';

export function BatButton() {
    const [pass, setPass] = React.useState('');

    function handleGeneratePass() {
        // Lógica para gerar a senha
        const generatedPass = generatePass(); // Exemplo de senha gerada
        setPass(generatedPass);
    }
  return (
    <>
        <BatTextInput pass={pass} />
        <Pressable
            onPress={handleGeneratePass}
            style={styles.button}
        >
          <Text style={styles.text}>GENERATE</Text>
        </Pressable>
        
        <Pressable
            onPress={()=>{Clipboard.setStringAsync(pass);}}
            style={styles.button}
        >
          <Text style={styles.text}>⚡ COPY</Text>
        </Pressable>


    </>
  );
}