import type { Customer } from './customers.types.js';

const customers: Customer[] = [
  { id: 'cust-1', name: 'Alice Example', segment: 'premium' },
  { id: 'cust-2', name: 'Bob Example', segment: 'standard' }
];

export class CustomersService {
  async listCustomers(): Promise<Customer[]> {
    return customers;
  }

  async getCustomerById(id: string): Promise<Customer | undefined> {
    return customers.find((c) => c.id === id);
  }
}
