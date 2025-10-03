"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const FormatedError_1 = __importDefault(require("./FormatedError"));
const http_status_codes_1 = require("http-status-codes");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const DecodeAuth = (Req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const token = (_b = (_a = String(Req.headers.authorization)) === null || _a === void 0 ? void 0 : _a.split('Bearer')[1]) === null || _b === void 0 ? void 0 : _b.trim();
        jsonwebtoken_1.default.verify(token, process.env.JWT_SECRECT, (error, decode) => {
            // if (error) {
            //     throw new Error(error.message);
            // }
            Req.body.user = decode;
            next();
        });
    }
    catch (error) {
        if (error instanceof Error) {
            res.send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, error.message));
        }
    }
});
exports.default = DecodeAuth;
