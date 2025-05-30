import { useContextData, UseData } from "@/hooks/useContextData"
import { useContext, useState } from "react"
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import * as DocumentPicker from 'expo-document-picker'
import { data } from "@tensorflow/tfjs";
const SettingSetModel = ()=>{
    const {data,setData} = useContextData();
    const [imgNumber, setImgNumber] = useState<string>('');
    const [classifiedModelPath, setClasifiedModelPath] = useState<string>('')
    const handleClassifiedModelClick = async()=>{
        console.log('go to pick json');
        
        const result =await DocumentPicker.getDocumentAsync({
            type:'application/json'
        })
        
        if(!result.canceled){
            console.log(result.assets[0]);
            
            setClasifiedModelPath(result.assets[0].uri)
        }
    }
    const handleClassifiedModelSaveClick = async()=>{
        if(data){
            const dataToPut = {...data,
                classifiedPath: classifiedModelPath,
                classifiedImgSize: imgNumber
            }
            setData(dataToPut)
        }
    }
    const styles = style()
    return (
        <View style={styles.container}>
            <View style={styles.containerSub}>
                <Text style={styles.text}>Path : {data?.classifierPath}</Text>
                <Pressable style={styles.setModelBtn} onPress={handleClassifiedModelClick}>
                    <Text style={[styles.text,{fontSize:20,color:'black'}]}>
                        Set
                    </Text>
                </Pressable>
            </View>
            <View style={styles.containerSub}>
                <TextInput style={styles.numberInput} value={imgNumber} keyboardType="decimal-pad" onChangeText={setImgNumber}/>
            </View>
            <Pressable onPress={handleClassifiedModelSaveClick}>
                <Text style={styles.text}>Save model</Text>
            </Pressable>
        </View>
    )
}

export default SettingSetModel

const style = ()=>{
    return StyleSheet.create({
        container: {
            width:'100%',
            justifyContent: 'center',
            alignItems: 'center',
            borderColor: 'red',
            borderWidth: 2
        },
        containerSub: {
            width:'100%',
            flexDirection:'row',
            justifyContent: 'space-between'
        },
        text: {
            color:'white',
            fontSize:24
        },
        numberInput : {
            width: 200,
            height: 40,
            borderRadius: 40,
            borderWidth: 2,
            borderColor: 'white',
            backgroundColor:'gray'
        },
        setModelBtn : {
            width: 50,
            height: 50,
            borderRadius:10,
            backgroundColor: 'white',
            alignItems:'center',
            justifyContent:'center'
        }
    })
}