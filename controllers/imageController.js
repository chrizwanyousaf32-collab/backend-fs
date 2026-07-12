import Folder from "../models/Folder.js";
import Image from "../models/Image.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs-extra";


// Upload page
export const uploadPage = async(req,res)=>{

    try{

        const folder = await Folder.findById(req.params.id);


        if(!folder){
            return res.status(404).send("Folder not found");
        }


        res.render("upload",{folder});


    }catch(error){

        console.log(error);
        res.status(500).send("Server Error");

    }

};




// Upload file
export const uploadImage = async(req,res)=>{

try{


const folder = await Folder.findById(req.params.id);


if(!folder){

return res.status(404).send("Folder not found");

}



if(!req.file){

return res.send("Please select file");

}



const result = await cloudinary.uploader.upload(
    req.file.path,
    {
        folder:folder.name,
        resource_type:"auto"
    }
);



let fileType;


if(req.file.mimetype.startsWith("video")){

    fileType="video";

}else{

    fileType="image";

}




await Image.create({

folder:folder._id,

folderName:folder.name,

imageUrl:result.secure_url,

publicId:result.public_id,

originalName:req.file.originalname,

fileType:fileType

});



await fs.remove(req.file.path);



res.redirect(`/folder/${folder._id}`);



}catch(error){

console.log(error);

res.status(500).send("Upload Failed");


}


};