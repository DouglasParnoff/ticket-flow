import { Customer } from './customer.dto';

export class Ticket {
  id: number;
  spotNumber: number;
  customer: Customer;

  constructor(id: number, spotNumber: number, customer: Customer) {
    this.id = id;
    this.spotNumber = spotNumber;
    this.customer = customer;
  }
}
