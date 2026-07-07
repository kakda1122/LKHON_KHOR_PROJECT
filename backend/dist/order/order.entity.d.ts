import { User } from '../auth/auth.entity';
export declare class Order {
    id: number;
    userId: number;
    total: number;
    status: string;
    shippingAddress: string;
    phone: string;
    paymentMethod: string;
    items: OrderItem[];
    user: User;
    created_at: Date;
}
export declare class OrderItem {
    id: number;
    orderId: number;
    productId: number;
    productName: string;
    price: number;
    qty: number;
    order: Order;
}
