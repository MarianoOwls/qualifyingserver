"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    category: {
        enum: ['telegram', 'facebook', 'youtube', 'x', 'visit'],
        type: String,
        required: true
    },
    type: {
        enum: ['social', 'special', 'friend'],
        type: String,
        required: true
    },
    href: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    point: {
        type: Number,
        required: true
    },
    recuring: {
        type: String,
        enum: ['one_time', "multiple"],
        required: true
    }
}, {
    timestamps: true
});
const TaskModel = (0, mongoose_1.model)('task', schema);
exports.default = TaskModel;
