import {loadTensorflowModel} from 'react-native-fast-tflite'
import {useResizePlugin} from 'vision-camera-resize-plugin'
import {fetch, decodeJpeg} from '@tensorflow/tfjs-react-native'
import * as tf from '@tensorflow/tfjs'
import * as FileSystem from 'expo-file-system'
export const useModelImgClassifier = async(imagePath : string,modelPath : string) =>{
    const imageToTensor = async ()=>{
        const response = await fetch(imagePath, {}, { isBinary: true})
        const imageDataArrayBuffer = await response.arrayBuffer();
        const imageData = new Uint8Array(imageDataArrayBuffer);
        const imageTensor = decodeJpeg(imageData)
        const scalar = tf.scalar(255)

        const imgTensor = tf.image.resizeNearestNeighbor(imageTensor, [32,32])

        const tensorScaled = imgTensor.div(scalar)
        const img = tf.reshape(tensorScaled, [1,32,32,3])
        return img
    }
    const imgTensor = await imageToTensor()
    try {
        const model = await tf.loadLayersModel(modelPath)
        const output = model.predict(imgTensor)
        console.log(output);

    } catch (error) {
        console.log(error);
    }
}