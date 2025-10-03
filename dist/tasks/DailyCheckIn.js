"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyCheckInModel = void 0;
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: "user"
    },
    reward: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});
exports.DailyCheckInModel = (0, mongoose_1.model)("dailycheckin", schema);
