import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './cart.entity';
import { Product } from '../product/product.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private cartRepository: Repository<CartItem>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async getCart(userId: number): Promise<CartItem[]> {
    return this.cartRepository.find({
      where: { userId },
      relations: { product: true },
    });
  }

  async addItem(userId: number, productId: number, qty: number = 1): Promise<CartItem> {
    const product = await this.productRepository.findOne({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    let cartItem = await this.cartRepository.findOne({ where: { userId, productId } });
    if (cartItem) {
      cartItem.qty += qty;
    } else {
      cartItem = this.cartRepository.create({ userId, productId, qty });
    }
    return this.cartRepository.save(cartItem);
  }

  async updateQty(userId: number, productId: number, qty: number): Promise<CartItem> {
    const cartItem = await this.cartRepository.findOne({ where: { userId, productId } });
    if (!cartItem) throw new NotFoundException('Cart item not found');
    cartItem.qty = qty;
    return this.cartRepository.save(cartItem);
  }

  async removeItem(userId: number, productId: number): Promise<void> {
    const cartItem = await this.cartRepository.findOne({ where: { userId, productId } });
    if (!cartItem) throw new NotFoundException('Cart item not found');
    await this.cartRepository.remove(cartItem);
  }

  async clearCart(userId: number): Promise<void> {
    await this.cartRepository.delete({ userId });
  }
}