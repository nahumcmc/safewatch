import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '@safewatch/database';
import { StripeService } from './stripe.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';

@Injectable()
export class BillingService {
  private readonly logger = new Logger(BillingService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly stripeService: StripeService,
  ) {}

  /**
   * Get all billing plans with features and pricing.
   */
  async getPlans() {
    return this.prisma.plan.findMany({
      orderBy: { priceMonthly: 'asc' },
    });
  }

  /**
   * Create a Stripe checkout session for subscription.
   */
  async createCheckoutSession(
    userId: string,
    email: string,
    dto: CreateCheckoutDto,
  ) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Get or create Stripe customer
    let customerId = user.stripeCustomerId;
    if (!customerId) {
      customerId = await this.stripeService.createCustomer(email, userId);
      await this.prisma.user.update({
        where: { id: userId },
        data: { stripeCustomerId: customerId },
      });
    }

    // Get plan price ID
    const plan = await this.prisma.plan.findUnique({
      where: { id: dto.planId },
    });

    if (!plan) {
      throw new NotFoundException('Plan not found');
    }

    const priceId = dto.interval === 'yearly'
      ? plan.stripePriceIdYearly
      : plan.stripePriceIdMonthly;

    if (!priceId) {
      throw new NotFoundException('Price not available for this plan and interval');
    }

    // Create checkout session
    const sessionUrl = await this.stripeService.createCheckoutSession(
      customerId,
      priceId,
    );

    this.logger.log(`Checkout session created for user ${userId}, plan ${dto.planId}`);

    return { url: sessionUrl };
  }

  /**
   * Create a Stripe customer portal session.
   */
  async createPortalSession(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { stripeCustomerId: true },
    });

    if (!user?.stripeCustomerId) {
      throw new NotFoundException('No billing account found');
    }

    const url = await this.stripeService.createPortalSession(user.stripeCustomerId);

    return { url };
  }

  /**
   * Get current subscription status.
   */
  async getSubscription(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        planId: true,
        stripeSubscriptionId: true,
        plan: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      planId: user.planId,
      plan: user.plan,
      subscriptionId: user.stripeSubscriptionId,
      status: user.stripeSubscriptionId ? 'active' : 'free',
    };
  }

  /**
   * Handle Stripe webhook: update user plan on subscription change.
   */
  async handleSubscriptionUpdate(
    stripeCustomerId: string,
    newPlanId: string,
    subscriptionId: string,
  ) {
    await this.prisma.user.update({
      where: { stripeCustomerId },
      data: {
        planId: newPlanId,
        stripeSubscriptionId: subscriptionId,
      },
    });

    this.logger.log(
      `Subscription updated: customer ${stripeCustomerId} -> plan ${newPlanId}`,
    );
  }

  /**
   * Handle Stripe webhook: cancel subscription.
   */
  async handleSubscriptionCancelled(stripeCustomerId: string) {
    await this.prisma.user.update({
      where: { stripeCustomerId },
      data: {
        planId: 'free',
        stripeSubscriptionId: null,
      },
    });

    this.logger.log(`Subscription cancelled: customer ${stripeCustomerId} -> free`);
  }
}
