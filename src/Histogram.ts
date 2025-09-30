import client from 'prom-client'
export const http_request_microduration = new client.Histogram({
    name:"http_req_duration_microseconds",
    help:"duration of http_req in ms",
    labelNames:['method','route','code'],
    buckets:[0.1,5,15,100,300,500,1000,3000]
})