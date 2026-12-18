import { POCKET_BASE_URL } from "../general/consts";
import PocketBase from 'pocketbase';

export class KomApi{
   constructor(){

   } 


   async getVariants(){
    const url = "api/v1/variant/user_id?description="
    const token = localStorage.getItem('token');
    const response = await fetch(url,{ headers: token ? { Authorization: `Bearer ${token}` } : {}});
       
        if (response.ok) { // если HTTP-статус в диапазоне 200-299 
            return response.json()
        }
        else{
            throw ("Ошибка HTTP: " + response.status)
        }
   }
}


export class pocketBaseApi{
    pb = new PocketBase(POCKET_BASE_URL);

    async createTask(){
        debugger
         const url ="/api/tasks/create_or_update"
        return this.pb.send(url, {
            
            method: 'POST',
            body: {kim:1, description:"лыдвыдывдывдывы", comment:"adadafddfda"}}).then((data)=>{debugger}).catch((err)=>console.error(err))          
    }

}