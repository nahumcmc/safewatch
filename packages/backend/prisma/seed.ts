import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding SafeWatch database...');

  // ─── Seed Billing Plans ─────────────────────────────────────────
  const plans = [
    {
      id: 'free',
      name: 'Free',
      priceMonthly: 0,
      priceYearly: 0,
      escortQuota: 3,
      stripePriceIdMonthly: null,
      stripePriceIdYearly: null,
    },
    {
      id: 'standard',
      name: 'Standard',
      priceMonthly: 799,   // $7.99
      priceYearly: 7999,   // $79.99
      escortQuota: 15,
      stripePriceIdMonthly: process.env.STRIPE_PRICE_STANDARD_MONTHLY || 'price_standard_monthly',
      stripePriceIdYearly: process.env.STRIPE_PRICE_STANDARD_YEARLY || 'price_standard_yearly',
    },
    {
      id: 'pro',
      name: 'Pro',
      priceMonthly: 1999,  // $19.99
      priceYearly: 19999,  // $199.99
      escortQuota: null,    // unlimited
      stripePriceIdMonthly: process.env.STRIPE_PRICE_PRO_MONTHLY || 'price_pro_monthly',
      stripePriceIdYearly: process.env.STRIPE_PRICE_PRO_YEARLY || 'price_pro_yearly',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      priceMonthly: null,   // custom
      priceYearly: null,    // custom
      escortQuota: null,    // unlimited
      stripePriceIdMonthly: null,
      stripePriceIdYearly: null,
    },
  ];

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { id: plan.id },
      update: plan,
      create: plan,
    });
    console.log(`  Seeded plan: ${plan.name}`);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
