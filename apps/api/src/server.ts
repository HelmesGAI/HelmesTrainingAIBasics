import express from 'express';
import { ordersRouter } from './modules/orders/orders.router.js';
import { paymentsRouter } from './modules/payments/payments.router.js';
import { customersRouter } from './modules/customers/customers.router.js';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/orders', ordersRouter);
app.use('/payments', paymentsRouter);
app.use('/customers', customersRouter);

app.listen(3000, () => {
  console.log('API listening on http://localhost:3000');
});
