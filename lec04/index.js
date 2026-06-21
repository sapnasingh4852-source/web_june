let express = require("express");
// console.log(express);
let application=express();
// console.log(x)


application.get("/",(req,res)=>{
    console.log("prince garib hai yarr..");
    res.send("client ko bhj diya...")


})

application.get("/payment",(req,res)=>{
    console.log("serverside rendering...");
    res.send("payment completed..")
})

application.listen(3000);

