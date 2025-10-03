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
const init_data_node_1 = require("@telegram-apps/init-data-node");
const users_model_1 = __importDefault(require("./users.model"));
const mongoose_1 = __importDefault(require("mongoose"));
const FormatedError_1 = __importDefault(require("../utils/FormatedError"));
const http_status_codes_1 = require("http-status-codes");
const uuid_1 = require("uuid");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const FormatedResponse_1 = __importDefault(require("../utils/FormatedResponse"));
require("dotenv/config");
const setting_model_1 = __importDefault(require("../settings/setting.model"));
const Tracking_model_1 = __importDefault(require("../point tracking/Tracking.model"));
const Login = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
    const session = yield mongoose_1.default.startSession();
    try {
        if (!(0, init_data_node_1.isValid)((_a = req === null || req === void 0 ? void 0 : req.body) === null || _a === void 0 ? void 0 : _a.init, (_b = process === null || process === void 0 ? void 0 : process.env) === null || _b === void 0 ? void 0 : _b.BOT_TOKEN)) {
            const user = yield users_model_1.default.findOne({ TgId: (_c = req === null || req === void 0 ? void 0 : req.body) === null || _c === void 0 ? void 0 : _c.TgId }).session(session);
            const setting = yield setting_model_1.default.findOne({}).session(session);
            if (user === null || user === void 0 ? void 0 : user.TgId) {
                const jwts = jsonwebtoken_1.default.sign(JSON.stringify(user), process.env.JWT_SECRECT);
                res.status(http_status_codes_1.OK).send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'logged', { token: jwts, user }));
            }
            else {
                const referer = yield users_model_1.default.findOne({ refer_code: (_d = req === null || req === void 0 ? void 0 : req.body) === null || _d === void 0 ? void 0 : _d.referBy }).session(session);
                if (referer === null || referer === void 0 ? void 0 : referer._id) {
                    const bonus = ((_e = req === null || req === void 0 ? void 0 : req.body) === null || _e === void 0 ? void 0 : _e.premium)
                        ? setting === null || setting === void 0 ? void 0 : setting.premiumReferringBonus
                        : setting === null || setting === void 0 ? void 0 : setting.genarelReferringBonus;
                    referer.point += Number(bonus) || 0;
                    yield referer.save({ session });
                    yield Tracking_model_1.default.create([{
                            userId: referer === null || referer === void 0 ? void 0 : referer._id,
                            taskId: referer === null || referer === void 0 ? void 0 : referer._id,
                            category: 'referering',
                            type: 'refer',
                            point: bonus
                        }], { session });
                }
                let bonus;
                if ((_f = req === null || req === void 0 ? void 0 : req.body) === null || _f === void 0 ? void 0 : _f.referBy) {
                    bonus = ((_g = req === null || req === void 0 ? void 0 : req.body) === null || _g === void 0 ? void 0 : _g.premium)
                        ? setting === null || setting === void 0 ? void 0 : setting.newcomerPremiumReferrelBonus
                        : setting === null || setting === void 0 ? void 0 : setting.newcomerReferrelBonus;
                }
                else {
                    bonus = setting === null || setting === void 0 ? void 0 : setting.newcomerBonus;
                }
                const registering = yield users_model_1.default.create([{
                        username: (_h = req === null || req === void 0 ? void 0 : req.body) === null || _h === void 0 ? void 0 : _h.Username,
                        name: (_j = req === null || req === void 0 ? void 0 : req.body) === null || _j === void 0 ? void 0 : _j.Name,
                        TgId: (_k = req === null || req === void 0 ? void 0 : req.body) === null || _k === void 0 ? void 0 : _k.TgId,
                        refer_by: (_l = req === null || req === void 0 ? void 0 : req.body) === null || _l === void 0 ? void 0 : _l.referBy,
                        is_newcomer: true,
                        is_Verify: false,
                        point: bonus,
                        refer_code: (0, uuid_1.v4)(),
                        wallet: ''
                    }], { session });
                yield Tracking_model_1.default.create([{
                        taskId: (_m = registering[0]) === null || _m === void 0 ? void 0 : _m._id,
                        category: 'joining_bonus',
                        point: bonus,
                        type: 'extra',
                        userId: (_o = registering[0]) === null || _o === void 0 ? void 0 : _o._id
                    }], { session });
                const jwts = jsonwebtoken_1.default.sign(JSON.stringify(registering), process.env.JWT_SECRECT);
                res.status(http_status_codes_1.OK).send((0, FormatedResponse_1.default)(http_status_codes_1.OK, 'registered', { token: jwts, user }));
                return;
            }
        }
        else {
            res.status(http_status_codes_1.BAD_REQUEST).send((0, FormatedError_1.default)(http_status_codes_1.BAD_REQUEST, "Invalid token"));
        }
    }
    catch (error) {
        console.log(error);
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
exports.default = Login;
