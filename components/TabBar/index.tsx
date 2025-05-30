import { router } from "expo-router"
import { Pressable, StyleSheet, Text, View } from "react-native"
import React from "react"
const TabBar = ()=>{
    const styles = style()
    
    const handleToClassifier =()=>{
        router.push('/')
    }
    const handleToSetting = ()=>{
        router.push('/setting')
    }

    return (
        <View style={styles.container}>
            <Pressable style={styles.optionContainer} onPress={handleToClassifier}>
                <Text>Classifier</Text>
            </Pressable>
            <Pressable style={styles.optionContainer} onPress={handleToSetting}>
                <Text>Setting</Text>
            </Pressable>
        </View>
    )
}

export default TabBar

const style = ()=>{
    return StyleSheet.create({
        container: {
            width : '60%',
            height: '100%',
            flexDirection : 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 4,
            backgroundColor: 'white',
            position: 'absolute'
        },
        optionContainer : {
            width: '100%',
            height: 100,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'gray'
        }
    })
}