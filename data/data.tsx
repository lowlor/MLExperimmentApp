import { Dispatch, SetStateAction } from 'react'
import { MMKV} from 'react-native-mmkv'

export type Data = {
    classifierPath : string,
    classifierImgSize : number
}

export type DataContext = {
    data : Data | undefined,
    setData : Dispatch<SetStateAction<Data | undefined>>
}
export const storage = new MMKV()

