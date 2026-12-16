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