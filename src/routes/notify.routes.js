import { Router } from 'express';
import { handlePushNotification } from '../controllers/notify.controller.js';
import { validateInternalApiKey } from '../middleware/auth.middleware.js';

const router = Router();

/**
 * @route   POST /push
 * @desc    Recibe una solicitud (del Backend API) para enviar un push
 * @access  Privado (solo service-to-service)
 */
router.post(
  '/push',
  validateInternalApiKey, 
  handlePushNotification    
);

export default router;