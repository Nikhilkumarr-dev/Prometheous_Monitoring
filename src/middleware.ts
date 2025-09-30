import { NextFunction,Response,Request } from "express";
import { requestCounter } from "./Counter";
import { activeRequestsGauge } from "./activeRequest";
import { http_request_microduration } from "./Histogram";
export const reqCountMiddleware=(req:Request,res:Response,next:NextFunction)=>{
    const startTime = Date.now();
    activeRequestsGauge.inc();
    res.on('finish',()=>{
        const endTime = Date.now();
        console.log(`request time taken ${endTime-startTime}`)

        //increment request if any 
        requestCounter.inc({
            method:req.method,
            route:req.route ? req.route.path:req.path,
            status_code:res.statusCode
        })
        http_request_microduration.observe({
            method:req.method,
            route:req.route ? req.route.path:req.path,
            code:res.statusCode
        },endTime-startTime)
        activeRequestsGauge.dec();

    })
    next();
}