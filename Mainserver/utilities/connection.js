const mongoose=require('mongoose');

let schemas={
    "newrelease":new mongoose.Schema({
        name:String,
        description:String,
        rating:Number,
        image:String,
        likes:Number,
        Feedbacks:Array
    }),
    "gameposter":new mongoose.Schema({
        image:String
    }),        
}

//list of collections
let collections={
    "newrelease":mongoose.model('newrelease',schemas.newrelease),
    "gameposter":mongoose.model('gameposter',schemas.gameposter)
}

 let connect = async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27018/retrokonnect');
        console.log("Connection Established Successfully");
    }catch(err){
        console.log("Error Occured",err);
    }
 }
module.exports={connect,collections};