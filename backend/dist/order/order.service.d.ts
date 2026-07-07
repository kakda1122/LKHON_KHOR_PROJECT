import { Repository } from 'typeorm';
import { Order, OrderItem } from './order.entity';
import { CartItem } from '../cart/cart.entity';
export declare class OrderService {
    private orderRepository;
    private orderItemRepository;
    private cartRepository;
    constructor(orderRepository: Repository<Order>, orderItemRepository: Repository<OrderItem>, cartRepository: Repository<CartItem>);
    createOrder(userId: number, shippingAddress: string, phone: string, paymentMethod: string): Promise<Order>;
    getUserOrders(userId: number): Promise<Order[]>;
    getAllOrders(): Promise<Order[]>;
    getOrder(id: number): Promise<Order>;
    updateStatus(id: number, status: string): Promise<Order>;
}
