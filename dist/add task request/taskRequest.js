"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskRequestModel = void 0;
const mongoose_1 = require("mongoose");
const TaskRequestSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, required: true, ref: 'user', },
    type: { type: String, required: true },
    category: { type: String, required: true },
    title: { type: String, required: true },
    href: { type: String, required: true },
    isComplete: { type: Boolean, default: false },
}, {
    timestamps: true
});
exports.TaskRequestModel = (0, mongoose_1.model)("task_request", TaskRequestSchema);
