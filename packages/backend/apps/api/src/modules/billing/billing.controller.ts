import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/guards/roles.guard';
import { BillingService } from './billing.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';
import { Request } from 'express';

@ApiTags('billing')
@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('plans')
  @Public()
  @ApiOperation({ summary: 'List all 4 plans with features + pricing' })
  @ApiResponse({ status: 200, description: 'Plans list returned' })
  async getPlans() {
    return this.billingService.getPlans();
  }

  @Post('subscribe')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Create Stripe checkout session' })
  @ApiResponse({ status: 200, description: 'Checkout session URL returned' })
  async subscribe(@Req() req: Request, @Body() dto: CreateCheckoutDto) {
    const user = req.user as { userId: string; email: string };
    return this.billingService.createCheckoutSession(user.userId, user.email, dto);
  }

  @Get('portal')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Stripe customer portal URL' })
  @ApiResponse({ status: 200, description: 'Portal URL returned' })
  async getPortal(@Req() req: Request) {
    const user = req.user as { userId: string };
    return this.billingService.createPortalSession(user.userId);
  }

  @Get('subscription')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Current subscription status' })
  @ApiResponse({ status: 200, description: 'Subscription info returned' })
  async getSubscription(@Req() req: Request) {
    const user = req.user as { userId: string };
    return this.billingService.getSubscription(user.userId);
  }
}
