"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiningHistoryModel = void 0;
const mongoose_1 = require("mongoose");
const mining_schema = new mongoose_1.Schema({
    infoId: { type: Object, required: true },
    userId: { type: Object, required: true },
    startedAt: { type: Number, required: true, default: new Date().getTime() },
    endedAt: { type: Number, required: true },
    isClaimed: { type: Boolean, required: true, default: false }
}, {
    timestamps: true
});
exports.MiningHistoryModel = (0, mongoose_1.model)("mining_history", mining_schema);
