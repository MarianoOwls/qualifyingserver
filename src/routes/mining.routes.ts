import { Router } from "express";
import CreateTask from "../tasks/admin/CreateTask";
import GetAllTask from "../tasks/admin/GetAllTask";
import UpdateTask from "../tasks/admin/UpdateTask";
import DeleteTask from "../tasks/admin/DeleteTask";
import DecodeAuth from "../utils/DecodeAuth";
import GetAllTaskForUser from "../tasks/GetAllTaskForUser";
import CompeleteATask from "../tasks/CompeleteATask";
import AuthenticationAdmin from "../utils/AuthenticationAdmin";
import CompeleteIdentityTask from "../tasks/CompeleteIdentityTask";
import ClaimCheckIn from "../tasks/ClaimCheckIn";
import mining_info from "../mining/mining_info.services";
import mining_history from "../mining/mining_history.services";

const MiningRoutes = Router();

MiningRoutes.post('/info', AuthenticationAdmin, mining_info.create);
MiningRoutes.get('/info', DecodeAuth, mining_info.get);
MiningRoutes.delete('/info', AuthenticationAdmin, mining_info.deleteInfo);
MiningRoutes.post('/start', DecodeAuth, mining_history.startMining);
MiningRoutes.patch('/claim', DecodeAuth, mining_history.claimMining);


export default MiningRoutes;