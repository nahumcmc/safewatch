import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

@Injectable()
export class StripeService {
  private readonly logger = new Logger(StripeService.name);
  private readonly stripe: Stripe;

  constructor(private readonly configService: ConfigService) {
    this.stripe = new Stripe(
      this.configService.get<string>('STRIPE_SECRET_KEY', ''),
      { apiVersion: '2024-06-20' },
    );
  }

  /**
   * Create a new Stripe customer.
   */
  async createCustomer(email: string, userId: string): Promise<string> {
    const customer = await this.stripe.customers.create({
      email,
      metadata: { userId },
    });

    this.logger.log(`Stripe customer created: ${customer.id} for ${email}`);
    return customer.id;
  }

  /**
   * Create a Stripe Checkout Session for subscription.
   */
  async createCheckoutSession(
    customerId: string,
    priceId: string,
  ): Promise<string> {
    const apiBaseUrl = this.configService.get<string>('API_BASE_URL', 'http://localhost:3000');

    const session = await this.stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${apiBaseUrl}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${apiBaseUrl}/billing/cancel`,
    });

    return session.url || '';
  }

  /**
   * Create a Stripe Customer Portal session.
   */
  async createPortalSession(customerId: string): Promise<string> {
    const apiBaseUrl = this.configService.get<string>('API_BASE_URL', 'http://localhost:3000');

    const session = await this.stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${apiBaseUrl}/billing`,
    });

    return session.url;
  }

  /**
   * Verify a Stripe webhook signature.
   */
  verifyWebhookSignature(
    payload: Buffer,
    signature: string,
  ): Stripe.Event {
    const webhookSecret = this.configService.get<string>('STRIPE_WEBHOOK_SECRET', '');
    return this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  }
}
