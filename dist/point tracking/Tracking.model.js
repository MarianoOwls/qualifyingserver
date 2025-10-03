"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.ObjectId,
        required: true,
        ref: 'user'
    },
    taskId: {
        type: mongoose_1.Schema.ObjectId,
        required: true,
        ref: 'task'
    },
    category: {
        type: String,
        required: true,
    },
    point: {
        type: Number,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
});
const TrackingModel = (0, mongoose_1.model)('tracking', schema);
exports.default = TrackingModel;
