"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const UserSchema = new mongoose_1.Schema({
    TgId: {
        required: true,
        type: Number,
        unique: true
    },
    username: {
        type: String,
    },
    name: {
        required: true,
        type: String,
    },
    point: {
        required: true,
        type: Number,
    },
    wallet: {
        required: false,
        type: String,
    },
    refer_code: {
        required: true,
        type: String,
    },
    refer_by: {
        required: false,
        type: String,
    },
    is_newcomer: {
        required: true,
        type: Boolean,
    },
    is_Verify: {
        required: true,
        type: Boolean,
    },
}, {
    timestamps: true
});
const UserModel = (0, mongoose_1.model)("user", UserSchema);
exports.default = UserModel;
