import { calculateOrderTotal } from '../../../../../packages/domain/src/orders/calculate-order-total.js';
import { OrdersRepository } from './orders.repository.js';
import type { Order } from './orders.types.js';

export class OrdersService {
  constructor(private readonly repository = new OrdersRepository()) {}

  async listOrders(): Promise<Array<Order & { total: number }>> {
    const orders = await this.repository.findAll();
    return orders.map((order) => ({
      ...order,
      total: calculateOrderTotal(order.items)
    }));
  }

  async getOrder(id: string): Promise<(Order & { total: number }) | undefined> {
    const order = await this.repository.findById(id);
    if (!order) return undefined;

    return {
      ...order,
      total: calculateOrderTotal(order.items)
    };
  }

  async cancelOrder(id: string): Promise<Order> {
    const order = await this.repository.findById(id);

    if (!order) {
      throw new Error('Order not found');
    }

    if (order.status === 'SHIPPED') {
      throw new Error('Cannot cancel a shipped order');
    }

    const updated: Order = { ...order, status: 'CANCELLED' };
    await this.repository.save(updated);
    return updated;
  }
}
