import { Router } from 'express';
import sqliRouter from './sqli.demo';
import xssRouter from './xss.demo';

const router = Router();

router.use('/sqli', sqliRouter);
router.use('/xss', xssRouter);

export default router;
