import { Router } from 'express';
import { ChallengeController } from '../controllers/ChallengeController';

const router = Router();
const challengeController = new ChallengeController();

router.get('/hello', challengeController.hello);
router.get('/status', challengeController.status);

export { router as challengeRoutes };