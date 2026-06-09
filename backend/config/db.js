import mongoose from "mongoose";

export const connectDb = async ()=>{
    await mongoose.connect(process.env.MONGOSE_URI).then(()=> {console.log('db is connected')
    })


}