import { Alert, Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/config'

export default function LoginScreen({ navigation }: any) {

    const [correo, setcorreo] = useState("")
    const [contrasenia, setcontrasenia] = useState("")


    function login() {
        signInWithEmailAndPassword(auth, correo, contrasenia)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                // ...
                console.log(user);
                navigation.navigate("Perfil")
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                Alert.alert(errorCode, errorMessage)
                let titulo = "Error"
                let mensaje = "Revisar credenciales"

                if (errorCode == "auth/invalid-credential") {
                    titulo = "Credenciales invalidas"
                    mensaje = "Por favor revisar correo y contraseña"
                } else if (errorCode == "auth/invalid-email") {
                    titulo = "Correo invalido"
                    mensaje = "Por favor revisar correo "
                }
            });
    }


    return (
        <View>
            <Text>LoginScreen</Text>
            <TextInput
                placeholder='Insertar correo'
                style={styles.input}
                onChangeText={(texto) => setcorreo(texto)}
            />
            <TextInput
                placeholder='Insertar contraseña'
                secureTextEntry={false}
                style={styles.input}
                onChangeText={(texto) => setcontrasenia(texto)}
            />

            <Button title='Sigin' onPress={() => login} />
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