import { Image } from 'expo-image';
import { Alert, Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useContext, useEffect, useState } from 'react';
import { Data, storage } from '@/data/data';
import { UseData } from '@/hooks/useContextData';
import SettingSetModel from '@/components/SettingSetModel';
import { SafeAreaView } from 'react-native-safe-area-context';
import Upbar from '@/components/UpBar';
import TabBar from '@/components/TabBar';

export default function Setting() {
    const [data,setData] = useState<Data>()
    const [showBar , setShowBar] = useState<boolean>()
    useEffect(()=>{
        const fetch = async()=>{
            const pre_data = await storage.getString('data')
            
            if(pre_data){
                const data = JSON.parse(pre_data)
                setData(data)
            }else{
                setData({classifierPath:'',classifierImgSize:0})
            }
        }
        fetch()
    },[])

    useEffect(()=>{
        const save = ()=>{
            const dataToPut = JSON.stringify(data)
            if(dataToPut){
                storage.set('item',dataToPut)
            }else{
                Alert.alert('Error','no data to save',[{
                    text:'Ok', onPress: ()=>null                }])
            }
        }
        save()
    },[data])

    return (
        <UseData.Provider value={{data,setData}}>
            <SafeAreaView style={{width:'100%', height:'100%'}}>
                {showBar? <TabBar></TabBar> : <></>}
                <Upbar></Upbar>
                <SettingSetModel></SettingSetModel>
            </SafeAreaView>
        </UseData.Provider>
    )
}