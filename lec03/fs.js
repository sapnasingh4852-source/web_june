const fs=require('fs');
console.log("hello1bduydevig");

// let result =fs.readFileSync("file.txt","utf8");
// console.log(result);
// console.log("hello2");




fs.readFile("file.txt","utf8",(error,data)=>{
    if(error){
        throw error;
    }
    else{
        console.log(data);
    }
})

console.log("hello 3");
