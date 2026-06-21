const express = require("express")
const mongoose = require("mongoose")
const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/student_db")
.then(()=>{
  console.log("DB Connected")
})
.catch((err)=>{
  console.log(err," Error aaa gya")
});

const studentSchema = new mongoose.Schema({
  name:String,
  age:Number,
  course:String
})

//model
const Student = mongoose.model("student",studentSchema)



app.get('/',async(req,res)=>{

  let allstudent = await Student.find();
  console.log(allstudent);
  

  // let obj ={
  //   "name":"Bhavesh",
  //   age:19
  // }
  // res.send(obj)

  res.json(allstudent)
})









app.listen(3000,()=>{
  console.log("server is running at 3000");
  
})