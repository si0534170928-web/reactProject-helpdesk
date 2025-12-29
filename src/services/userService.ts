import type { CreateUserAdmin, User } from "../types/types";
import http from "./http";

export const getUsers=async ():Promise<User[]>=> {
    try {
        const response = await http.get('/users');
        return response.data;
    }       
    catch (error: any) {    

        throw error;    

    }}

    export const addUser=async (userData: CreateUserAdmin):Promise<any>=> {
        try {
            const response= await http.post('/users', userData);
            return response.data;
        }
        catch (error: any) {
            throw error;
        }}
    const getUserById=async (userId:number):Promise<User>=> {
        try {
            const response = await http.get(`/users/${userId}`);
            return response.data;
        }       
        catch (error: any) {        
            throw error;
        }}