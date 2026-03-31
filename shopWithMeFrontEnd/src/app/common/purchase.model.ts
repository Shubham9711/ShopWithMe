import { address } from './address.model';
import { customer } from './customer.model';
import { OrderItem } from './order-item.model';
import { Order } from './order.model';

export class purchase {
  customer: customer;
  shippingAddress: address;
  billingAddress: address;
  order: Order;
  orderItems: OrderItem[];
}
