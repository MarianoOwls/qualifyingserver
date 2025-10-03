"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiningInfoModel = void 0;
const mongoose_1 = require("mongoose");
const mining_schema = new mongoose_1.Schema({
    title: { type: String, required: true },
    logo: { type: String, required: true },
    miningTimeInMin: { type: Number, required: true },
    reward: { type: Number, required: true }
}, {
    timestamps: true
});
exports.MiningInfoModel = (0, mongoose_1.model)("mining_info", mining_schema);
