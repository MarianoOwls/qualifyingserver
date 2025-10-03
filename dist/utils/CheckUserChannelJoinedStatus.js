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
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const http_status_codes_1 = require("http-status-codes");
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
const setting_model_1 = __importDefault(require("../settings/setting.model"));
const CheckUserChannelJoinedStatus = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    const session = yield mongoose_1.default.startSession();
    try {
        const setting = yield setting_model_1.default.findOne({}).session(session);
        const info = yield fetch(`https://api.telegram.org/bot${setting === null || setting === void 0 ? void 0 : setting.botToken}/getChatMember?chat_id=@${(_a = setting === null || setting === void 0 ? void 0 : setting.channelLink) === null || _a === void 0 ? void 0 : _a.split("https://t.me/")[1]}&user_id=${(_c = (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.user) === null || _c === void 0 ? void 0 : _c.TgId}`);
        const response = yield info.json();
        res.send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'channel joining informission retrived!', response));
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, error.message));
        }
        else {
            next(error);
        }
    }
    finally {
        session.endSession();
    }
});
exports.default = CheckUserChannelJoinedStatus;
