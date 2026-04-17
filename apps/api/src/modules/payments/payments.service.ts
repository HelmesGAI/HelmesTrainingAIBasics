import type { Payment } from './payments.types.js';

const payments: Payment[] = [
  { id: 'pay-1', orderId: 'ord-100', provider: 'stripe', amount: 180, status: 'CAPTURED' }
];

export class PaymentsService {
  async listPayments(): Promise<Payment[]> {
    return payments;
  }

  async getPaymentByOrderId(orderId: string): Promise<Payment | undefined> {
    return payments.find((p) => p.orderId === orderId);
  }
}
