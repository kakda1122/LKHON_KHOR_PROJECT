import { CartService } from './cart.service';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(req: any): Promise<import("./cart.entity").CartItem[]>;
    addItem(req: any, body: {
        productId: number;
        qty?: number;
    }): Promise<import("./cart.entity").CartItem>;
    updateQty(req: any, body: {
        productId: number;
        qty: number;
    }): Promise<import("./cart.entity").CartItem>;
    removeItem(req: any, productId: string): Promise<void>;
    clearCart(req: any): Promise<void>;
}
