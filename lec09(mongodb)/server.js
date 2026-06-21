const express=require("express");
const mongoose =require("mongoose");
const app=express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));


mongoose.connect("mongodb://127.0.0.1:27017/students_db")
.then(()=>{
    console.log("mondoBD local bala connected");

})
.catch(()=>{
    console.log("error");
})
const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    course:String

})
//model
const Student=mongoose.model("Student",studentSchema);


app.get("/",async(req,res)=>{
    let allstudent=await Student.find();
    console.log(allstudent);
    // let obj={
    //     "name":"anshika",
    //     age:19
    // };
    // res.send(allstudent);
    res.render("student.ejs",{allstudent})

    // res.send("home page");
})
app.post("/createdata",async(req,res)=>{
    try{
        console.log(req.body);
        let data=await Student.create(req.body);
        console.log(data);
        res.send("something went wrong")
    }catch(error){
        res.send("something went wrong")
    }
})
app.listen(3000,()=>{
    console.log("server is running at 3000")
})