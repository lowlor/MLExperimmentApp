import { Pressable, StyleSheet, View } from "react-native"
import FontAwesome from '@expo/vector-icons/FontAwesome';
const Upbar = ({setShowBar} : any) =>{
    const styles = style()
    return (
        <View style={styles.container}>
            <Pressable onPress={()=>setShowBar(true)}>
                <FontAwesome name="bars" size={24} color="black" />
            </Pressable>
        </View>
    )
}

export default Upbar

const style = ()=>{
    return StyleSheet.create({
        container: {
            width: '100%',
            height: 40,
            backgroundColor:'white'
        }
    })
}