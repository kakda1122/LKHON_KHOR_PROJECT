import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '../auth/auth.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  userId!: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total!: number;

  @Column({ default: 'pending' })
  status!: string; // pending, confirmed, shipped, delivered, cancelled

  @Column({ nullable: true })
  shippingAddress!: string;

  @Column({ nullable: true })
  phone!: string;

  @Column({ nullable: true })
  paymentMethod!: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items!: OrderItem[];

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user!: User;

  @CreateDateColumn()
  created_at!: Date;
}

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  orderId!: number;

  @Column()
  productId!: number;

  @Column()
  productName!: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price!: number;

  @Column()
  qty!: number;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'orderId' })
  order!: Order;
}