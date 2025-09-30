import express from "express"
import { reqCountMiddleware } from "./middleware";
import client from "prom-client"

const app = express();
app.use(reqCountMiddleware);

app.get("/",async(req,res)=>{
    await new Promise((resolve)=>setTimeout(resolve,1000));
    res.send({
        message:"hello users on the / end point"
    })
})
app.get("/users",(req,res)=>{
    const userid = Math.random();
    res.send({
        userid:userid
    })
})
app.get("/cpu",(req,res)=>{
    res.send({
        message:"cpu task is initiated"
    })
})
app.get("/metrics",async(req,res)=>{
    const metrics = await client.register.metrics();
    res.set('Content-type',client.register.contentType);
    res.end(metrics)
})
app.listen(3000);