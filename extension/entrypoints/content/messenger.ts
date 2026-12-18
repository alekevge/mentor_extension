import { MsgType } from "../general/type";

export class Messenger{
    constructor(){
    }

    async send( type: MsgType, data: any) {
        return await browser.runtime.sendMessage({
            type: type,
            payload: data,
        }) 
    }

}