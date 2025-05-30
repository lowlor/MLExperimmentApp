import Entypo from '@expo/vector-icons/Entypo';
import { Platform, StyleSheet,View,Text, Pressable } from 'react-native';
import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react';
const ImgClassifier = ()=>{
    const [image,setImage] = useState<string| null>()
    const styles = style()
    const handlePhoto = async()=>{
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            aspect: [4,3],
            quality : 1
        })

        if(!result.canceled){
            setImage(result.assets[0].uri)
        }
    }
    return (
        <Pressable onPress={handlePhoto}>
            <View style={styles.container}>
                <Entypo name="camera" size={30} color="black" />
                <Text>Take a photo or pick it</Text>
            </View>
        </Pressable>
    )
}

export default ImgClassifier

const style = ()=>{
    return StyleSheet.create({
        container : {
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center'
        },
        text : {
            fontSize: 30
        }
    })
}