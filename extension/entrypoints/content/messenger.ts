import { MsgType } from "../general/type";

export class Messenger{
    constructor(){
    }

    send( type: MsgType, data: any) {
        return browser.runtime.sendMessage({
            type: type,
            payload: data,
        })
    }

}