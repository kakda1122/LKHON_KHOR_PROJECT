import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderItem } from './order.entity';
import { CartItem } from '../cart/cart.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    @InjectRepository(CartItem)
    private cartRepository: Repository<CartItem>,
  ) {}

  async createOrder(userId: number, shippingAddress: string, phone: string, paymentMethod: string): Promise<Order> {
    const cartItems = await this.cartRepository.find({
      where: { userId },
      relations: { product: true },
    });

    if (cartItems.length === 0) {
      throw new NotFoundException('Cart is empty');
    }

    let total = 0;
    const orderItems: Partial<OrderItem>[] = cartItems.map((cartItem) => {
      const price = Number(cartItem.product.price);
      total += price * cartItem.qty;
      return {
        productId: cartItem.productId,
        productName: cartItem.product.name,
        price,
        qty: cartItem.qty,
      };
    });

    const order = this.orderRepository.create({
      userId,
      total,
      status: 'pending',
      shippingAddress,
      phone,
      paymentMethod,
      items: orderItems as OrderItem[],
    });

    const saved = await this.orderRepository.save(order);
    await this.cartRepository.delete({ userId });
    return this.orderRepository.findOne({ where: { id: saved.id }, relations: { items: true } }) as Promise<Order>;
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    return this.orderRepository.find({
      where: { userId },
      relations: { items: true },
      order: { created_at: 'DESC' },
    });
  }

  async getAllOrders(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: { items: true, user: true },
      order: { created_at: 'DESC' },
    });
  }

  async getOrder(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({ where: { id }, relations: { items: true, user: true } });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async updateStatus(id: number, status: string): Promise<Order> {
    const order = await this.getOrder(id);
    order.status = status;
    return this.orderRepository.save(order);
  }
}