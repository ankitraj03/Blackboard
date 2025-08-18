import mongoose from "mongoose";

const classSchema= new mongoose.Schema({
    institute:{
        type:String,
        required:true
    },
    teacher:{
        type:String,
        required:true
    },
    className:{
        type:String,
        required:true
    }
});


const Class=mongoose.model('Class', classSchema, 'classroom');
export default Class;