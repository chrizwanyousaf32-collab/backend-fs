import mongoose from "mongoose";


const imageSchema = new mongoose.Schema({

    folder:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Folder",
        required:true
    },


    folderName:{
        type:String,
        required:true
    },


    imageUrl:{
        type:String,
        required:true
    },


    publicId:{
        type:String,
        required:true
    },


    originalName:{
        type:String,
        required:true
    },


    fileType:{
        type:String,
        required:true
    }


},
{
    timestamps:true
});


export default mongoose.model("Image", imageSchema);