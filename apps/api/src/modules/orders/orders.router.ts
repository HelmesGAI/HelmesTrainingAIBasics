import { Router } from 'express';
import { OrdersService } from './orders.service.js';

export const ordersRouter = Router();
const service = new OrdersService();

ordersRouter.get('/', async (_req, res) => {
  const orders = await service.listOrders();
  res.json(orders);
});

ordersRouter.get('/:id', async (req, res) => {
  const order = await service.getOrder(req.params.id);
  if (!order) {
    res.status(404).json({ message: 'Order not found' });
    return;
  }
  res.json(order);
});

ordersRouter.post('/:id/cancel', async (req, res) => {
  try {
    const order = await service.cancelOrder(req.params.id);
    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Unknown error' });
  }
});
