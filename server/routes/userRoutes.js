import {Router}  from "express" ; 
import { getSession, login, logout, signup } from "../contollers/UserControllers.js";
import { AdminUserGuard } from "../middleware/gaurd.middleware.js";

const UserRouter = Router()  ; 


UserRouter.get('/session',AdminUserGuard,getSession)  ;
UserRouter.post("/signup" , signup);
UserRouter.post("/login",login) ; 
UserRouter.post("/logout",logout); 
export default UserRouter ; 