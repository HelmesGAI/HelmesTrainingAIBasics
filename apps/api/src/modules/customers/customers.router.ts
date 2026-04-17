import { Router } from 'express';
import { CustomersService } from './customers.service.js';

export const customersRouter = Router();
const service = new CustomersService();

customersRouter.get('/', async (_req, res) => {
  const customers = await service.listCustomers();
  res.json(customers);
});
