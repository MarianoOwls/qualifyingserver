"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const FormatedResponse = (status_code, msg, data) => {
    return {
        status_code, msg, data
    };
};
exports.default = FormatedResponse;
