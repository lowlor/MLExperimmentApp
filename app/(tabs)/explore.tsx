import { Image } from 'expo-image';
import { Platform, StyleSheet,View,Text } from 'react-native';
import Entypo from '@expo/vector-icons/Entypo';
import { SafeAreaProvider} from 'react-native-safe-area-context'
export default function TabTwoScreen() {
  return (
    <SafeAreaProvider>
      <View>
        <Entypo name="camera" size={24} color="black" />
        <Text>Take a photo or pick it</Text>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
