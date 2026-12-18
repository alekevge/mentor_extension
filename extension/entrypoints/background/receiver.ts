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
            this.handlers.get(type)!
                (payload).then((payload))
  
        });
    }

    on(key: MsgType, handler: Handler): this {
        this.handlers.set(key, handler);
        return this;
    }
}