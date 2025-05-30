import {loadTensorflowModel} from 'react-native-fast-tflite'
import {useResizePlugin} from 'vision-camera-resize-plugin'
import {fetch, decodeJpeg} from '@tensorflow/tfjs-react-native'

import * as tf from '@tensorflow/tfjs'
const useModelImgClassifier = async(imagePath : string) =>{
    const model = await tf.loadLayersModel('assets/model')
    const output = await model.run(imagePath)


}