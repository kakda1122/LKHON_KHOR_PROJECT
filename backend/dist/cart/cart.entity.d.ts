import { User } from '../auth/auth.entity';
import { Product } from '../product/product.entity';
export declare class CartItem {
    id: number;
    userId: number;
    productId: number;
    qty: number;
    created_at: Date;
    user: User;
    product: Product;
}
