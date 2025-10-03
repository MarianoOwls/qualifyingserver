"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Collaboration_Task_Model = void 0;
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    icon: {
        type: String,
        required: true,
    },
    point: {
        type: Number,
        required: true
    },
    href: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    recuring: {
        type: String,
        required: true,
        enum: ['one_time', 'multiple']
    },
    identity: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'Collaboration_Identity'
    }
}, {
    timestamps: true
});
exports.Collaboration_Task_Model = (0, mongoose_1.model)('Collaboration_Task', schema);
