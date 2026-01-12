/**
 * Stripe Products and Pricing Configuration
 * Defines all subscription tiers and their Stripe price IDs
 */

export interface PricingTier {
  id: string;
  name: string;
  displayName: string;
  description: string;
  monthlyPrice: number; // in cents
  yearlyPrice: number; // in cents
  features: string[];
  limits: {
    predictions: number; // -1 = unlimited
    agents: number; // -1 = unlimited
    leadSniper: boolean;
    visionCortex: boolean;
    prioritySupport: boolean;
  };
  popular?: boolean;
  stripePriceIdMonthly?: string;
  stripePriceIdYearly?: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'free',
    displayName: 'Free',
    description: 'Get started with basic features',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      '5 AI predictions per month',
      'Basic Lead Sniper access',
      'Community support',
      '1 custom agent',
    ],
    limits: {
      predictions: 5,
      agents: 1,
      leadSniper: true,
      visionCortex: false,
      prioritySupport: false,
    },
  },
  {
    id: 'starter',
    name: 'starter',
    displayName: 'Starter',
    description: 'Perfect for individuals getting started',
    monthlyPrice: 2900, // $29
    yearlyPrice: 29000, // $290 (2 months free)
    features: [
      '50 AI predictions per month',
      'Full Lead Sniper access',
      'Email support',
      '3 custom agents',
      'Basic analytics',
    ],
    limits: {
      predictions: 50,
      agents: 3,
      leadSniper: true,
      visionCortex: false,
      prioritySupport: false,
    },
  },
  {
    id: 'plus',
    name: 'plus',
    displayName: 'Plus',
    description: 'For growing businesses and power users',
    monthlyPrice: 7900, // $79
    yearlyPrice: 79000, // $790 (2 months free)
    features: [
      '200 AI predictions per month',
      'Full Lead Sniper access',
      'Priority email support',
      '10 custom agents',
      'Advanced analytics',
      'Vision Cortex access',
    ],
    limits: {
      predictions: 200,
      agents: 10,
      leadSniper: true,
      visionCortex: true,
      prioritySupport: false,
    },
    popular: true,
  },
  {
    id: 'pro',
    name: 'pro',
    displayName: 'Pro',
    description: 'For professionals who need the best',
    monthlyPrice: 14900, // $149
    yearlyPrice: 149000, // $1490 (2 months free)
    features: [
      'Unlimited AI predictions',
      'Full Lead Sniper access',
      'Priority support with 24h response',
      '25 custom agents',
      'Full analytics suite',
      'Vision Cortex access',
      'API access',
    ],
    limits: {
      predictions: -1,
      agents: 25,
      leadSniper: true,
      visionCortex: true,
      prioritySupport: true,
    },
  },
  {
    id: 'enterprise',
    name: 'enterprise',
    displayName: 'Enterprise',
    description: 'Custom solutions for large organizations',
    monthlyPrice: 49900, // $499
    yearlyPrice: 499000, // $4990 (2 months free)
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      'Unlimited agents',
      'White-label options',
      'SLA guarantee',
      'On-premise deployment option',
    ],
    limits: {
      predictions: -1,
      agents: -1,
      leadSniper: true,
      visionCortex: true,
      prioritySupport: true,
    },
  },
];

export function getTierById(id: string): PricingTier | undefined {
  return PRICING_TIERS.find((tier) => tier.id === id);
}

export function formatPrice(cents: number): string {
  if (cents === 0) return 'Free';
  return `$${(cents / 100).toFixed(0)}`;
}
