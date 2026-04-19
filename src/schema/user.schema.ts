/** user schema  */
import mongoose,{Document,Schema} from "mongoose";

export interface IUser extends Document{
    userName:string,
    userEmail:string,
    userPassword:string,
    userAge:number,
    userAddress:string,
    createdAt:Date,
    updatedAt:Date
}


const UserSchema = new Schema({
    userName:{
        type:String,
        required:true},
    userEmail:{
         type:String,
         required:true,
         unique:true    
    },
    userPassword:{
        type:String,
        required:true
    },
    userAge:{
        type:Number,
        required:true
    },
    userAddress:{
        type:String,
        required:true
    },
    createAt:{
        type:Date,
        default:Date.now
    },
    updateAt:{
        type:Date,
        default:null
    }
})

export default mongoose.model<IUser>("User",UserSchema);