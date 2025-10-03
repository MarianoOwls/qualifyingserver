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
const mongoose_1 = __importDefault(require("mongoose"));
const http_status_codes_1 = require("http-status-codes");
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const admin_model_1 = __importDefault(require("./admin.model"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const LoginAdmin = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const session = yield mongoose_1.default.startSession();
    try {
        const body = req === null || req === void 0 ? void 0 : req.body;
        const admin = yield admin_model_1.default.findOne({ email: body === null || body === void 0 ? void 0 : body.email }).session(session);
        if (!(admin === null || admin === void 0 ? void 0 : admin._id)) {
            throw new Error("You seem like a ghost.");
        }
        const token = yield jsonwebtoken_1.default.sign(JSON.stringify(admin), process.env.JWT_SECRECT);
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'Logged', token));
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(http_status_codes_1.OK).send((0, FormatedResponse_1.default)(http_status_codes_1.BAD_REQUEST, error.message, []));
        }
        else {
            next(error);
        }
    }
    finally {
        session.endSession();
    }
});
exports.default = LoginAdmin;
