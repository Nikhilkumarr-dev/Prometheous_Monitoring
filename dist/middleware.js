"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reqCountMiddleware = void 0;
const Counter_1 = require("./Counter");
const activeRequest_1 = require("./activeRequest");
const Histogram_1 = require("./Histogram");
const reqCountMiddleware = (req, res, next) => {
    const startTime = Date.now();
    activeRequest_1.activeRequestsGauge.inc();
    res.on('finish', () => {
        const endTime = Date.now();
        console.log(`request time taken ${endTime - startTime}`);
        //increment request if any 
        Counter_1.requestCounter.inc({
            method: req.method,
            route: req.route ? req.route.path : req.path,
            status_code: res.statusCode
        });
        Histogram_1.http_request_microduration.observe({
            method: req.method,
            route: req.route ? req.route.path : req.path,
            code: res.statusCode
        }, endTime - startTime);
        activeRequest_1.activeRequestsGauge.dec();
    });
    next();
};
exports.reqCountMiddleware = reqCountMiddleware;
