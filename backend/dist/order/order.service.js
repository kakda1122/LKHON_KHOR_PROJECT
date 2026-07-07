"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./order.entity");
const cart_entity_1 = require("../cart/cart.entity");
let OrderService = class OrderService {
    orderRepository;
    orderItemRepository;
    cartRepository;
    constructor(orderRepository, orderItemRepository, cartRepository) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.cartRepository = cartRepository;
    }
    async createOrder(userId, shippingAddress, phone, paymentMethod) {
        const cartItems = await this.cartRepository.find({
            where: { userId },
            relations: { product: true },
        });
        if (cartItems.length === 0) {
            throw new common_1.NotFoundException('Cart is empty');
        }
        let total = 0;
        const orderItems = cartItems.map((cartItem) => {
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
            items: orderItems,
        });
        const saved = await this.orderRepository.save(order);
        await this.cartRepository.delete({ userId });
        return this.orderRepository.findOne({ where: { id: saved.id }, relations: { items: true } });
    }
    async getUserOrders(userId) {
        return this.orderRepository.find({
            where: { userId },
            relations: { items: true },
            order: { created_at: 'DESC' },
        });
    }
    async getAllOrders() {
        return this.orderRepository.find({
            relations: { items: true, user: true },
            order: { created_at: 'DESC' },
        });
    }
    async getOrder(id) {
        const order = await this.orderRepository.findOne({ where: { id }, relations: { items: true, user: true } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        return order;
    }
    async updateStatus(id, status) {
        const order = await this.getOrder(id);
        order.status = status;
        return this.orderRepository.save(order);
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(order_entity_1.OrderItem)),
    __param(2, (0, typeorm_1.InjectRepository)(cart_entity_1.CartItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrderService);
//# sourceMappingURL=order.service.js.map