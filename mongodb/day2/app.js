const express=require("express");
const mongoose = require("mongoose");






const app=express();


mongoose.connect("mongodb://127.0.0.1:27017/mydb")
.then(() =>console.log("DB Connected"))
.catch(err =>console.log(err));



const studentSchema=new mongoose.Schema({
  name:"String",
  age:Number,
  courses:"String"
});


const Student=mongoose.model("Student",studentSchema);
console.log(Student);







// let x=90;
// console.log(x);



app.get("/",async (req,res)=>{

    let allStudent= await Student.find();
    console.log(allStudent);
    

let obj={
    "name":"parth",
    age:20
};


    res.send(obj);
})











app.listen(3000,()=>{
        console.log("server is running at port 3000");
        
    })