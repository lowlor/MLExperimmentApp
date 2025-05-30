import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import ImgClassifier from '@/components/ImgClassifier';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Upbar from '@/components/UpBar';
import TabBar from '@/components/TabBar';

export default function HomeScreen() {
  const [showBar, setShowBar] = useState<boolean>()
  return (
    <SafeAreaView style={{width:'100%',height:'100%',flex:1}}>
      {showBar ? <TabBar></TabBar> : <></>}
      <Upbar setShowBar={setShowBar}></Upbar>
      <ImgClassifier></ImgClassifier>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
