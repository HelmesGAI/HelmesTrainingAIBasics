export interface Payment {
  id: string;
  orderId: string;
  provider: string;
  amount: number;
  status: 'PENDING' | 'CAPTURED' | 'REFUNDED';
}
