import { MsgType } from "../general/type";

type Handler = (payload: any) => Promise<any>

interface Msg  {
    type:MsgType,
    payload: any
}

export class Receiver{
    private readonly handlers = new Map<MsgType, Handler>();

    constructor(){   
    }

    on(key: MsgType, handler: Handler): this {
        this.handlers.set(key, handler);
        return this;
    }
}