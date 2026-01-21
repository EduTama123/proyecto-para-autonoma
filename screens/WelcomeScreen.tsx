
import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen({ navigation }: any) {
    return (
        <View>
            <Text>WelcomeScreen</Text>
            <Button title='Login' onPress={() => navigation.navigate("Login")} />
            <Button title='Registrar' onPress={() => navigation.navigate("Registro")} />
        </View>
    )
}

const styles = StyleSheet.create({})