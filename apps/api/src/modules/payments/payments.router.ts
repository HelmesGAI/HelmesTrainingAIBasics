import { Router } from 'express';
import { PaymentsService } from './payments.service.js';

export const paymentsRouter = Router();
const service = new PaymentsService();

paymentsRouter.get('/', async (_req, res) => {
  const payments = await service.listPayments();
  res.json(payments);
});
