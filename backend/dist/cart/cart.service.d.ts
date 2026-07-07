import { Repository } from 'typeorm';
import { CartItem } from './cart.entity';
import { Product } from '../product/product.entity';
export declare class CartService {
    private cartRepository;
    private productRepository;
    constructor(cartRepository: Repository<CartItem>, productRepository: Repository<Product>);
    getCart(userId: number): Promise<CartItem[]>;
    addItem(userId: number, productId: number, qty?: number): Promise<CartItem>;
    updateQty(userId: number, productId: number, qty: number): Promise<CartItem>;
    removeItem(userId: number, productId: number): Promise<void>;
    clearCart(userId: number): Promise<void>;
}
