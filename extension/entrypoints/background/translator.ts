import { POCKET_BASE_URL } from "../general/consts";
import PocketBase from 'pocketbase';
import { getAuthData } from "../general/func";

export class Translator{
    pb = new PocketBase(POCKET_BASE_URL);
   
    constructor(){
    }

    async createUpdateTask(payload:any){
        const {token, record, error}  = await getAuthData();
        const url = "/api/tasks/create_or_update";
        if (error) throw Error(error);

        return this.pb.send(url, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: payload})
    }

}