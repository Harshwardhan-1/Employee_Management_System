import {Router} from 'express';
const addUserRoutes=Router();
import { addUser,oldUser,checkRole } from '../Controllers/userControllers';
import verifyToken from '../middleware/verifyToken';


addUserRoutes.post('/addUser',addUser);
addUserRoutes.post('/oldUser',oldUser);
addUserRoutes.get('/checkRole',verifyToken,checkRole);
export default addUserRoutes;