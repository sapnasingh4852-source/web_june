const http = require("http");
// console.log(http);

let server=http.createServer((req,res)=>{
    console.log("hii inside server..computer");

    res.sendDate("facebook page sent");

});

server.listen(3000);
