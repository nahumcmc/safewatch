import {
  Controller,
  Post,
  Req,
  Res,
  Headers,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { StripeService } from './stripe.service';
import { BillingService } from './billing.service';

@ApiTags('webhooks')
@Controller('webhooks')
export class WebhooksController {
  private readonly logger = new Logger(WebhooksController.name);

  constructor(
    private readonly stripeService: StripeService,
    private readonly billingService: BillingService,
  ) {}

  @Post('stripe')
  @ApiOperation({ summary: 'Stripe webhook (invoice, cancel, etc.)' })
  @ApiResponse({ status: 200, description: 'Webhook processed' })
  async handleStripeWebhook(
    @Req() req: Request,
    @Res() res: Response,
    @Headers('stripe-signature') signature: string,
  ) {
    let event;

    try {
      event = this.stripeService.verifyWebhookSignature(
        req.body as Buffer,
        signature,
      );
    } catch (err) {
      this.logger.error(`Webhook signature verification failed: ${err}`);
      return res.status(HttpStatus.BAD_REQUEST).send('Webhook Error');
    }

    // Handle event types
    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as { customer: string; items: { data: Array<{ price: { lookup_key: string } }> }; id: string };
        const customerId = subscription.customer as string;
        const priceKey = subscription.items.data[0]?.price?.lookup_key;

        // Map Stripe price key to plan ID
        const planId = this.mapPriceToPlan(priceKey);
        if (planId) {
          await this.billingService.handleSubscriptionUpdate(
            customerId,
            planId,
            subscription.id,
          );
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as { customer: string };
        const customerId = subscription.customer as string;
        await this.billingService.handleSubscriptionCancelled(customerId);
        break;
      }

      case 'invoice.payment_failed': {
        this.logger.warn(`Payment failed for event: ${event.id}`);
        // TODO: Send notification to user about failed payment
        break;
      }

      default:
        this.logger.log(`Unhandled Stripe event type: ${event.type}`);
    }

    return res.status(HttpStatus.OK).json({ received: true });
  }

  private mapPriceToPlan(priceKey: string): string | null {
    const mapping: Record<string, string> = {
      standard_monthly: 'standard',
      standard_yearly: 'standard',
      pro_monthly: 'pro',
      pro_yearly: 'pro',
    };
    return mapping[priceKey] || null;
  }
}
