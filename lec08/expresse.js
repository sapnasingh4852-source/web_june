const express = require("express");
const app = express();


app.set("view wngine","ejs")

//file, sata ko retrive kiya
let prince ={
    name : "p"
}


app.get("/",(req,res)=>{
    res.send("home page...")
})



app.listen(3000,()=>{
    console.log("server is running at 3000")
})