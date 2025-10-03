"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UpdateSettingInfo_1 = __importDefault(require("../settings/admin/UpdateSettingInfo"));
const GetSettings_1 = __importDefault(require("../settings/GetSettings"));
const CheckUserChannelJoinedStatus_1 = __importDefault(require("../utils/CheckUserChannelJoinedStatus"));
const DecodeAuth_1 = __importDefault(require("../utils/DecodeAuth"));
const DashboardStats_1 = __importDefault(require("../settings/admin/DashboardStats"));
const AuthenticationAdmin_1 = __importDefault(require("../utils/AuthenticationAdmin"));
const SettingRoutes = (0, express_1.Router)();
SettingRoutes.patch('/patch', UpdateSettingInfo_1.default);
SettingRoutes.get('/info', GetSettings_1.default);
SettingRoutes.get('/channel-status', DecodeAuth_1.default, CheckUserChannelJoinedStatus_1.default);
SettingRoutes.get('/stats', AuthenticationAdmin_1.default, DashboardStats_1.default);
exports.default = SettingRoutes;
