"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.ObjectId,
        required: true,
        ref: "user"
    },
    balance: {
        type: Number,
        required: true
    },
    duration: {
        type: String,
        enum: ["1_week", "3_week", "3_month"],
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "cancel", "claimed"],
        required: true,
        default: "pending"
    },
    stake_startAt: {
        type: Date,
        required: true,
    },
    stake_endAt: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true
});
const stake_model = (0, mongoose_1.model)("stake", schema);
exports.default = stake_model;
