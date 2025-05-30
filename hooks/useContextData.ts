import { Data, DataContext } from "@/data/data";
import { createContext, useContext } from "react";

export const UseData = createContext<DataContext | undefined>(undefined)

export const useContextData = ()=>{
    const t = useContext(UseData)

    if (t == undefined){
        throw new Error('error')
    }
    return t
    
}