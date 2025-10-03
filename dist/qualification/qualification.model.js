"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QualificationModal = void 0;
const mongoose_1 = require("mongoose");
const schema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.ObjectId,
        required: true,
        ref: "user"
    },
    name: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: false
    },
    tgId: {
        type: String,
        required: true
    },
    wallet: {
        type: String,
        required: true
    }
}, {
    timestamps: true
});
exports.QualificationModal = (0, mongoose_1.model)("qualification", schema);
