import type { Order } from './orders.types.js';

const orders: Order[] = [
  {
    id: 'ord-100',
    customerId: 'cust-1',
    status: 'PAID',
    createdAt: '2026-03-01T10:00:00Z',
    items: [
      { sku: 'keyboard', quantity: 1, unitPrice: 120 },
      { sku: 'mouse', quantity: 2, unitPrice: 30 }
    ]
  },
  {
    id: 'ord-101',
    customerId: 'cust-2',
    status: 'NEW',
    createdAt: '2026-03-02T11:00:00Z',
    items: [{ sku: 'monitor', quantity: 1, unitPrice: 300 }]
  }
];

export class OrdersRepository {
  async findAll(): Promise<Order[]> {
    return orders;
  }

  async findById(id: string): Promise<Order | undefined> {
    return orders.find((order) => order.id === id);
  }

  async save(order: Order): Promise<Order> {
    const index = orders.findIndex((item) => item.id === order.id);
    if (index >= 0) {
      orders[index] = order;
    } else {
      orders.push(order);
    }
    return order;
  }
}
