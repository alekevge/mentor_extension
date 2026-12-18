import { POCKET_BASE_URL } from "../general/consts";
import PocketBase from 'pocketbase';

export class Translator{
    pb = new PocketBase(POCKET_BASE_URL);
    constructor(){
    }

    async getAuthData(){
        return browser.storage.local.get("pocketbase_auth").then(( {pocketbase_auth})=>{ const {token,record} = JSON.parse(pocketbase_auth as string); return {token, record} })
    }

    async createUpdateTask(){
        const data  = await this.getAuthData()
        const url ="/api/tasks/create_or_update"
   
        return this.pb.send(url, {
            method: 'POST',
            headers: { Authorization: `Bearer ${data.token}` },
            body: {kim:1, description:"ada", comment:"adadafddfda"}}).then((data)=>{debugger}).catch((err)=>console.error(err))
    }

}