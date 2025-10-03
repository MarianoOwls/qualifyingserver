import { Router } from "express";
import DecodeAuth from "../utils/DecodeAuth";
import AuthenticationAdmin from "../utils/AuthenticationAdmin";
import NewIdentity from "../collaboration identity/NewIdentity";
import GetIdentity from "../collaboration identity/GetIdentity";
import GetTask from "../collaboration task/GetTask";
import GetAllIdentity from "../collaboration identity/admin/GetAllIdentity";
import DeleteIdentity from "../collaboration identity/admin/DeleteIdentity";
import NewTask from "../collaboration task/admin/NewTask";
import GetAllCollaborationTask from "../collaboration task/admin/GetAllTask";
import GetAllIdentityId from "../collaboration task/admin/GetAllIdentity";
import DeleteIdentityTask from "../collaboration task/admin/DeleteIdentityTask";

const CollaborationRoutes = Router();
CollaborationRoutes.post('/identity',AuthenticationAdmin, NewIdentity);
CollaborationRoutes.get('/admin/identity',AuthenticationAdmin, GetAllIdentity);
CollaborationRoutes.delete('/identity',AuthenticationAdmin, DeleteIdentity);

CollaborationRoutes.post('/task', AuthenticationAdmin, NewTask);
CollaborationRoutes.get('/admin/task', AuthenticationAdmin, GetAllCollaborationTask);
CollaborationRoutes.get('/admin/identity/id', AuthenticationAdmin, GetAllIdentityId);
CollaborationRoutes.delete('/task', AuthenticationAdmin, DeleteIdentityTask);

CollaborationRoutes.get('/identity', DecodeAuth, GetIdentity);
CollaborationRoutes.get('/task', DecodeAuth, GetTask);
// IdentityRoutes.get('/leaderboard', DecodeAuth, Leaderboards);
// IdentityRoutes.patch('/mark-as-old', DecodeAuth, ConvertToAOldIdentity);
// IdentityRoutes.get('/latest', AuthenticationAdmin, GetIdentityForAdmin);
// IdentityRoutes.get('/tracking', DecodeAuth, Tracking);
export default CollaborationRoutes;