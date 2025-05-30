import Entypo from '@expo/vector-icons/Entypo';
import { Platform, StyleSheet,View,Text, Pressable } from 'react-native';
import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react';
import { useModelImgClassifier } from '@/utils/classifier';
const ImgClassifier = ()=>{
    const [image,setImage] = useState<string| null>()
    const styles = style()
    const handlePhoto = async()=>{
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            aspect: [4,3],
            quality : 1
        })

        if(!result.canceled){
            setImage(result.assets[0].uri)
            useModelImgClassifier(result.assets[0].uri,'asset/')
        }
    }
    return (
        <Pressable onPress={handlePhoto} style={styles.container}>
            <View>
                <Entypo name="camera" size={30} color="white" />
                <Text style={styles.text}>Take a photo or pick it</Text>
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
            justifyContent: 'center',
            height:'100%'
        },
        text : {
            fontSize: 30,
            color:'white'
        }
    })
}