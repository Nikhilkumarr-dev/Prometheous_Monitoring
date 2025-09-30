import client from "prom-client"
export const activeRequestsGauge = new client.Gauge({
    name:'active_request',
    help:'Number of active requests'
})