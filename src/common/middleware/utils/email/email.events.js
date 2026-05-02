

    import EventEmitter from "node:events";
    import { EmailEnum } from "../../enum/event.enum";


    export const eventEmitter = new EventEmitter()
    eventEmitter.on(EmailEnum.confirmEmail, async (fn)=>{
        await fn()
    })