"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Login_1 = __importDefault(require("../users/Login"));
const DecodeAuth_1 = __importDefault(require("../utils/DecodeAuth"));
const GetMe_1 = __importStar(require("../users/GetMe"));
const ConvertToAOldUser_1 = __importDefault(require("../users/ConvertToAOldUser"));
const Leaderboards_1 = __importDefault(require("../users/Leaderboards"));
const GetUserForAdmin_1 = __importDefault(require("../users/GetUserForAdmin"));
const AuthenticationAdmin_1 = __importDefault(require("../utils/AuthenticationAdmin"));
const Tracking_1 = __importDefault(require("../point tracking/Tracking"));
const GetWalletAdmin_1 = __importDefault(require("../users/GetWalletAdmin"));
const UserRoutes = (0, express_1.Router)();
UserRoutes.post('/login', Login_1.default);
UserRoutes.get('/me', DecodeAuth_1.default, GetMe_1.default);
UserRoutes.get('/leaderboard', DecodeAuth_1.default, Leaderboards_1.default);
UserRoutes.patch('/mark-as-old', DecodeAuth_1.default, ConvertToAOldUser_1.default);
UserRoutes.get('/latest', AuthenticationAdmin_1.default, GetUserForAdmin_1.default);
UserRoutes.get('/wallet', AuthenticationAdmin_1.default, GetWalletAdmin_1.default);
UserRoutes.get('/tracking', DecodeAuth_1.default, Tracking_1.default);
UserRoutes.get('/frens', DecodeAuth_1.default, GetMe_1.Friends);
exports.default = UserRoutes;
