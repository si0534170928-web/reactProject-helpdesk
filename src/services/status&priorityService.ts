import type { AxiosError } from "axios";
import http from "./http";

export const getStatuses= async()=>{
    try{
        const response=await http.get('/statuses') ;
        return response.data
    }
    catch(err)
    {
        const error=err as AxiosError;
        console.error(error);  
    }
}
export const getPriorities=async()=>{
    try{
        const response=await http.get('/priorities');
        return response.data
    }
    catch(err)
    {
        const error=err as AxiosError;
        console.error(error);
    }
}