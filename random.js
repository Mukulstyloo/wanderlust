const express = require("express");
const app = express();

app.listen(3000, ()=>{
    console.log("server is listening");
})



app.use((req,res,next)=>{
    console.log("middle 1");
    next();
})


app.use((req,res,next)=>{
    console.log("middle 2");
    next();
})

app.get("/",(req,res)=>{
    abcd=abcd;
})




app.use((err,req,res,next)=>{
    console.log("error 1");
    next(err);
})

app.use((req,res,next)=>{
    console.log("middle 3");
    next();
})

app.use((err,req,res,next)=>{
    console.log("error 2");
    res.send("khatam");
})

app.use("/api",(req,res,next)=>{
    console.log("specific");
    next();
})

app.get("/api",(req,res)=>{
    res.send("helloo i am api");
})
