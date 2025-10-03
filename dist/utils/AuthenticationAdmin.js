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
const http_status_codes_1 = require("http-status-codes");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const admin_model_1 = __importDefault(require("../admin/admin.model"));
const FormatedResponse_1 = __importDefault(require("./FormatedResponse"));
const AuthenticationAdmin = (Req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const token = (_b = (_a = String(Req.headers.authorization)) === null || _a === void 0 ? void 0 : _a.split('Bearer')[1]) === null || _b === void 0 ? void 0 : _b.trim();
        if (token === 'null') {
            res.send((0, FormatedResponse_1.default)(http_status_codes_1.FORBIDDEN, "Token not found!", []));
            return;
        }
        jsonwebtoken_1.default.verify(token, process.env.JWT_SECRECT, (error, decode) => __awaiter(void 0, void 0, void 0, function* () {
            if (error) {
                res.send((0, FormatedResponse_1.default)(http_status_codes_1.FORBIDDEN, error === null || error === void 0 ? void 0 : error.message, []));
                return;
            }
            const admin = yield admin_model_1.default.findOne({ email: decode === null || decode === void 0 ? void 0 : decode.email });
            if (admin === null || admin === void 0 ? void 0 : admin._id) {
                next();
            }
            else {
                res.send((0, FormatedResponse_1.default)(http_status_codes_1.FORBIDDEN, 'Admin not found!', []));
                return;
            }
        }));
    }
    catch (error) {
        if (error instanceof Error) {
            res.send((0, FormatedResponse_1.default)(http_status_codes_1.FORBIDDEN, error.message, []));
            return;
        }
    }
});
exports.default = AuthenticationAdmin;
