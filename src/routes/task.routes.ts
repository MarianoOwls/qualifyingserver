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
import TONTransaction from "../tasks/TONTransaction";
import TONTransaction2 from "../tasks/TONTransaction2";

const TaskRoutes = Router();
TaskRoutes.post('/create-task', AuthenticationAdmin, CreateTask);
TaskRoutes.post('/complete-task', DecodeAuth, CompeleteATask);
TaskRoutes.post('/identity/complete-task', DecodeAuth, CompeleteIdentityTask);
TaskRoutes.get('/get-task',AuthenticationAdmin, GetAllTask);
TaskRoutes.patch('/update-task',AuthenticationAdmin, UpdateTask);
TaskRoutes.delete('/delete-task',AuthenticationAdmin, DeleteTask);
TaskRoutes.get(`/info`, DecodeAuth, GetAllTaskForUser)
TaskRoutes.post(`/daily-checkin`, DecodeAuth, ClaimCheckIn);
TaskRoutes.post('/ton-task',DecodeAuth, TONTransaction);
TaskRoutes.post('/ton-tasks',DecodeAuth, TONTransaction2);

export default TaskRoutes;