import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CartService } from './cart.service';

@Controller('cart')
@UseGuards(AuthGuard('jwt'))
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Request() req: any) {
    return this.cartService.getCart(req.user.id);
  }

  @Post('add')
  addItem(@Request() req: any, @Body() body: { productId: number; qty?: number }) {
    return this.cartService.addItem(req.user.id, body.productId, body.qty);
  }

  @Patch('update')
  updateQty(@Request() req: any, @Body() body: { productId: number; qty: number }) {
    return this.cartService.updateQty(req.user.id, body.productId, body.qty);
  }

  @Delete('remove/:productId')
  removeItem(@Request() req: any, @Param('productId') productId: string) {
    return this.cartService.removeItem(req.user.id, +productId);
  }

  @Delete('clear')
  clearCart(@Request() req: any) {
    return this.cartService.clearCart(req.user.id);
  }
}