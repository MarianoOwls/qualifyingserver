"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const FormatedError = (status_code, msg) => {
    return {
        status_code, msg
    };
};
exports.default = FormatedError;
