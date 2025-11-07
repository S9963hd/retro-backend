const express=require('express');
const app=express();
const bodyParser=require('body-parser');
const cors=require('cors'); 
const fs=require('fs');

app.use(bodyParser.json());
app.use(cors());

const {connect,collections}=require('./utilities/connection');

app.get('/',(req,res)=>{
    res.send('Game Backend Server is running');
});

// Newly Launched Games
app.get('/newly-launched-games',async(req,res)=>{
    try{
    let newReleaseData=await collections.newrelease.find({});
    res.send(newReleaseData).status(200);
    }catch(err){
        console.log("Error Occured",err);
    }
})

//Games poster
app.get("/poster/:gameName",async(req,res)=>{
    try{
    let gamePoster=await collections.gameposter.findOne({gameName:req.params.gameName});
    console.log("executing<><><><><<><<<<><<>>"+gamePoster.image);
    res.sendFile(gamePoster.image)
    }catch(err){
        console.log("Error Occured",err);
    }
})

app.get('/all-games/:gameName',async(req,res)=>{
    // http://localhost:3001/all-games/${searchItems}
    try{
    let gameName= (req.params.gameName+"").toLowerCase();
    console.log("Game ID Receives",gameName);
    let gameData=await collections.newrelease.find({name:{$regex: new RegExp(`^${gameName}`)}});
    res.send(gameData).status(200);
    }catch(err){
        console.log("Error Occured",err);
    }
})

app.get('/game/:gameId',async(req,res)=>{
    try{
    let gameId= (req.params.gameId+"").toLowerCase();
    console.log("Game ID Received",gameId);
    let gameData=await collections.newrelease.findOne({name:{$regex: new RegExp(`^${gameId}`)}});
    res.send(gameData).status(200);
    }catch(err){
        console.log("Error Occured",err);
    }
});

app.listen(3001,async()=>{
    await connect();
    console.log("Server is running on port 3001");
});