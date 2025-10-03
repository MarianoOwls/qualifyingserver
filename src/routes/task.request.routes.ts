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
import TaskRequest from "../add task request/task.services";

const TaskRequestRoutes = Router();
TaskRequestRoutes.post('/', DecodeAuth, TaskRequest.new_request);
TaskRequestRoutes.get('/', AuthenticationAdmin, TaskRequest.getRequest);
// TaskRequestRoutes.post('/', DecodeAuth, CompeleteATask);

export default TaskRequestRoutes;