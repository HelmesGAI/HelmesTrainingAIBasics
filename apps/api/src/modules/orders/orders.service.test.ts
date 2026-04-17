import { describe, expect, it } from 'vitest';
import { OrdersService } from './orders.service.js';

describe('OrdersService.cancelOrder', () => {
  it('cancels an existing non-shipped order', async () => {
    const service = new OrdersService();
    const result = await service.cancelOrder('ord-101');
    expect(result.status).toBe('CANCELLED');
  });

  it('throws when the order does not exist', async () => {
    const service = new OrdersService();
    await expect(service.cancelOrder('missing')).rejects.toThrow('Order not found');
  });
});
