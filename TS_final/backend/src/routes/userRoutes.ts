import { Router } from 'express';
import { UserController } from '../controllers/userController';

const router = Router();

router.post('/sign', UserController.sign);
router.get('/check', UserController.check);
router.post('/create', UserController.create);
router.post('/pet', UserController.addPet);
router.post('/colors', UserController.addColors);

export default router;