import mongoose from "mongoose"
import { DB_URI } from "../../../config/config.service.js";


export const checkConnectionDB = async ()=>{

    await mongoose.connect (DB_URI)
    .then(()=>{
        console.log(`DB Connected Successfully on ${DB_URI}`);
    })
    .catch((error)=>{
        console.log(error,"DB Connection Failed");   
    })
}