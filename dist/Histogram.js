"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.http_request_microduration = void 0;
const prom_client_1 = __importDefault(require("prom-client"));
exports.http_request_microduration = new prom_client_1.default.Histogram({
    name: "http_req_duration_microseconds",
    help: "duration of http_req in ms",
    labelNames: ['method', 'route', 'code'],
    buckets: [0.1, 5, 15, 100, 300, 500, 1000, 3000]
});
