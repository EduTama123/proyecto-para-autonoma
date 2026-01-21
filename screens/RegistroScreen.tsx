import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'
import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth'

export default function RegistroScreen({navigation} : any) {

  const [correo, setcorreo] = useState("")
  const [contrasenia, setcontrasenia] = useState("")

  function registro() {
    

    const auth = getAuth();
    createUserWithEmailAndPassword(auth, correo, contrasenia)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        // ...
        navigation.navigate("Login")
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        // ..
        console.log(errorCode)
      });
  }

  return (
    <View>
      <Text>RegistroScreen</Text>
      <TextInput
        placeholder='Ingresar correo'
        style={styles.input}
        onChangeText={(texto) => setcorreo(texto)}
      />
      <TextInput
        placeholder='Ingresar correo'
        style={styles.input}
        onChangeText={(texto) => setcontrasenia(texto)}
      />

      <Button
        title='Registrar' color={'green'}
        onPress={() => registro}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  input: {
    fontSize: 20,
    backgroundColor: 'gray',
    margin: 5
  }
})