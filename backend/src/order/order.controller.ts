import { Controller, Get, Post, Patch, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { OrderService } from './order.service';
import { RolesGuard, Roles } from '../auth/roles.guard';

@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  createOrder(
    @Request() req: any,
    @Body() body: { shippingAddress: string; phone: string; paymentMethod: string },
  ) {
    return this.orderService.createOrder(req.user.id, body.shippingAddress, body.phone, body.paymentMethod);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('my')
  getUserOrders(@Request() req: any) {
    return this.orderService.getUserOrders(req.user.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get(':id')
  getOrder(@Param('id') id: string) {
    return this.orderService.getOrder(+id);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'superadmin')
  @Get()
  getAllOrders() {
    return this.orderService.getAllOrders();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('admin', 'superadmin')
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: string }) {
    return this.orderService.updateStatus(+id, body.status);
  }
}