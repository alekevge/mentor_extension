import { getErrorMsg } from "../general/func";
import { MsgType } from "../general/type";

type Handler = (payload: any) => Promise<any>

interface Msg  {
    type:MsgType,
    payload: any
}

export class Receiver{
    private readonly handlers = new Map<MsgType, Handler>();

    constructor(){   
        browser.runtime.onMessage.addListener(({type, payload}:Msg, sender, sendResponse) => {
            const func = this.handlers.get(type);

            if (!func) {
                sendResponse({error:"Нет обработчика"+type})
            }
            else {
                func(payload).then((payload)=>{ sendResponse(payload)})
                             .catch((err)=>{
                                const errorMsg = getErrorMsg(err);
                                sendResponse({error:  "Ошибка "+type+": "+ errorMsg  })
                            })
            }
            return true;  
        });
    }

    on(key: MsgType, handler: Handler): this {
        this.handlers.set(key, handler);
        return this;
    }
}