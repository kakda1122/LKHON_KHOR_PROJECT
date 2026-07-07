import { OrderService } from './order.service';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    createOrder(req: any, body: {
        shippingAddress: string;
        phone: string;
        paymentMethod: string;
    }): Promise<import("./order.entity").Order>;
    getUserOrders(req: any): Promise<import("./order.entity").Order[]>;
    getOrder(id: string): Promise<import("./order.entity").Order>;
    getAllOrders(): Promise<import("./order.entity").Order[]>;
    updateStatus(id: string, body: {
        status: string;
    }): Promise<import("./order.entity").Order>;
}
