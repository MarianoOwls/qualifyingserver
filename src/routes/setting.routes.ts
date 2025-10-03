import { Router } from "express";
import UpdateSettingInfo from "../settings/admin/UpdateSettingInfo";
import GetSettings from "../settings/GetSettings";
import CheckUserChannelJoinedStatus from "../utils/CheckUserChannelJoinedStatus";
import DecodeAuth from "../utils/DecodeAuth";
import DashboardStats from "../settings/admin/DashboardStats";
import AuthenticationAdmin from "../utils/AuthenticationAdmin";

const SettingRoutes = Router();
SettingRoutes.patch('/patch', UpdateSettingInfo);
SettingRoutes.get('/info', GetSettings);
SettingRoutes.get('/channel-status', DecodeAuth, CheckUserChannelJoinedStatus);
SettingRoutes.get('/stats', AuthenticationAdmin, DashboardStats);


export default SettingRoutes;