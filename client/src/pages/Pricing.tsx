import { useState } from 'react';
import { Check, Zap, Crown, Building2, Rocket, Star, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

interface PricingTier {
  name: string;
  price: string;
  yearlyPrice?: string;
  period: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  popular?: boolean;
  enterprise?: boolean;
  color: string;
  glowColor: string;
  tierId: string;
  monthlyPriceCents: number;
  yearlyPriceCents: number;
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    price: '$0',
    yearlyPrice: '$0',
    period: '/forever',
    description: 'Get started with AI-powered intelligence',
    icon: <Sparkles className="w-8 h-8" />,
    color: '#C0C0C0',
    glowColor: 'rgba(192, 192, 192, 0.3)',
    tierId: 'free',
    monthlyPriceCents: 0,
    yearlyPriceCents: 0,
    features: [
      '5 AI predictions/month',
      '1 Custom agent',
      'Basic Lead Sniper access',
      'Community support',
    ],
  },
  {
    name: 'Starter',
    price: '$29',
    yearlyPrice: '$290',
    period: '/month',
    description: 'Perfect for individuals getting started',
    icon: <Zap className="w-8 h-8" />,
    color: '#00FFFF',
    glowColor: 'rgba(0, 255, 255, 0.3)',
    tierId: 'starter',
    monthlyPriceCents: 2900,
    yearlyPriceCents: 29000,
    features: [
      '50 AI predictions/month',
      '3 Custom agents',
      'Full Lead Sniper access',
      'Email support',
      'Basic analytics',
    ],
  },
  {
    name: 'Plus',
    price: '$79',
    yearlyPrice: '$790',
    period: '/month',
    description: 'For growing businesses and power users',
    icon: <Star className="w-8 h-8" />,
    color: '#39FF14',
    glowColor: 'rgba(57, 255, 20, 0.3)',
    popular: true,
    tierId: 'plus',
    monthlyPriceCents: 7900,
    yearlyPriceCents: 79000,
    features: [
      '200 AI predictions/month',
      '10 Custom agents',
      'Full Lead Sniper access',
      'Priority email support',
      'Advanced analytics',
      'Vision Cortex access',
    ],
  },
  {
    name: 'Pro',
    price: '$149',
    yearlyPrice: '$1,490',
    period: '/month',
    description: 'Professional-grade AI automation',
    icon: <Rocket className="w-8 h-8" />,
    color: '#9D00FF',
    glowColor: 'rgba(157, 0, 255, 0.3)',
    tierId: 'pro',
    monthlyPriceCents: 14900,
    yearlyPriceCents: 149000,
    features: [
      'Unlimited AI predictions',
      '25 Custom agents',
      'Full Lead Sniper access',
      'Priority support (24h response)',
      'Full analytics suite',
      'Vision Cortex access',
      'API access',
    ],
  },
  {
    name: 'Enterprise',
    price: '$499',
    yearlyPrice: '$4,990',
    period: '/month',
    description: 'Custom solutions for large organizations',
    icon: <Building2 className="w-8 h-8" />,
    color: '#FFD700',
    glowColor: 'rgba(255, 215, 0, 0.3)',
    enterprise: true,
    tierId: 'enterprise',
    monthlyPriceCents: 49900,
    yearlyPriceCents: 499000,
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'Custom integrations',
      'Unlimited agents',
      'White-label options',
      'SLA guarantee',
      'On-premise deployment option',
    ],
  },
];

export default function Pricing() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState<{ valid: boolean; discountValue?: number; discountType?: string; description?: string } | null>(null);

  const createCheckout = trpc.subscription.createCheckoutSession.useMutation();
  const validatePromo = trpc.promo.validate.useQuery(
    { code: promoCode },
    { enabled: promoCode.length >= 4 }
  );

  const handleApplyPromo = () => {
    if (validatePromo.data?.valid) {
      setPromoApplied(validatePromo.data as any);
      toast.success(`Promo code applied! ${validatePromo.data.discountType === 'percentage' ? `${validatePromo.data.discountValue}% off` : validatePromo.data.discountType === 'trial' ? `${validatePromo.data.trialDays} day free trial` : `$${((validatePromo.data.discountValue || 0) / 100).toFixed(0)} off`}`);
    } else {
      toast.error(validatePromo.data?.error || 'Invalid promo code');
    }
  };

  const handleSelectPlan = async (tier: PricingTier) => {
    if (tier.tierId === 'free') {
      toast.success("You're on the Free tier! Upgrade anytime to unlock more features.");
      return;
    }

    if (!user) {
      toast.info('Please sign in to subscribe');
      window.location.href = getLoginUrl();
      return;
    }

    setSelectedTier(tier.name);

    try {
      const result = await createCheckout.mutateAsync({
        tierId: tier.tierId,
        billingCycle,
        promoCode: promoApplied?.valid ? promoCode : undefined,
      });

      if (result.checkoutUrl) {
        toast.info('Redirecting to secure checkout...');
        window.open(result.checkoutUrl, '_blank');
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to create checkout session');
    } finally {
      setSelectedTier(null);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0066FF] rounded-full filter blur-[150px] opacity-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#39FF14] rounded-full filter blur-[150px] opacity-5" />

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#39FF14]/10 border border-[#39FF14]/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-pulse" />
            <span className="text-sm text-[#39FF14]">Choose Your Power Level</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="text-white">PRICING</span>
            <span className="text-[#39FF14] ml-4">PLANS</span>
          </h1>
          
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Unlock the full potential of AI-powered intelligence. 
            Scale from individual to enterprise with our flexible plans.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-4 p-1.5 rounded-full bg-white/5 border border-white/10">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-[#39FF14] text-black'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                billingCycle === 'yearly'
                  ? 'bg-[#39FF14] text-black'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Yearly
              <span className="text-xs bg-black/20 px-2 py-0.5 rounded-full">Save 17%</span>
            </button>
          </div>
        </motion.div>

        {/* Promo Code */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex justify-center items-center gap-3 mb-12"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => {
                setPromoCode(e.target.value.toUpperCase());
                setPromoApplied(null);
              }}
              className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#39FF14]/50 w-48"
            />
            {promoApplied?.valid && (
              <button
                onClick={() => {
                  setPromoCode('');
                  setPromoApplied(null);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            onClick={handleApplyPromo}
            disabled={promoCode.length < 4 || validatePromo.isLoading}
            className="px-4 py-2.5 rounded-lg bg-white/10 border border-white/10 text-white hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Apply
          </button>
          {promoApplied?.valid && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-[#39FF14] text-sm"
            >
              <Check className="w-4 h-4" />
              Code applied!
            </motion.div>
          )}
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className={`relative rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 ${
                tier.popular
                  ? 'bg-gradient-to-b from-[#39FF14]/20 to-[#39FF14]/5 border-2 border-[#39FF14]/50 scale-105 z-10'
                  : 'bg-white/5 border border-white/10 hover:border-white/20'
              }`}
              style={{
                boxShadow: tier.popular ? `0 0 40px ${tier.glowColor}` : undefined,
              }}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#39FF14] text-black text-sm font-bold">
                  MOST POPULAR
                </div>
              )}

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `linear-gradient(135deg, ${tier.color}20 0%, transparent 100%)`,
                  border: `1px solid ${tier.color}40`,
                  color: tier.color,
                }}
              >
                {tier.icon}
              </div>

              {/* Tier Name */}
              <h3 className="text-xl font-orbitron font-bold text-white mb-2">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-2">
                <span
                  className="text-3xl font-bold"
                  style={{ color: tier.color }}
                >
                  {billingCycle === 'yearly' ? tier.yearlyPrice : tier.price}
                </span>
                <span className="text-white/50 text-sm">
                  {tier.monthlyPriceCents > 0 ? `/${billingCycle === 'yearly' ? 'year' : 'mo'}` : tier.period}
                </span>
              </div>

              {/* Yearly Savings */}
              {billingCycle === 'yearly' && tier.monthlyPriceCents > 0 && (
                <p className="text-xs text-[#39FF14] mb-2">
                  Save ${((tier.monthlyPriceCents * 12 - tier.yearlyPriceCents) / 100).toFixed(0)}/year
                </p>
              )}

              {/* Description */}
              <p className="text-white/50 text-sm mb-4">{tier.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: tier.color }}
                    />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={() => handleSelectPlan(tier)}
                disabled={selectedTier === tier.name || createCheckout.isPending}
                className={`w-full py-5 rounded-xl font-semibold transition-all duration-300 ${
                  tier.popular
                    ? 'bg-[#39FF14] text-black hover:shadow-[0_0_30px_rgba(57,255,20,0.5)]'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                {selectedTier === tier.name ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : tier.enterprise ? (
                  'Contact Sales'
                ) : tier.tierId === 'free' ? (
                  'Get Started Free'
                ) : (
                  'Subscribe Now'
                )}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block px-8 py-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <p className="text-white/60 mb-4">
              All plans include 14-day free trial • Use code <span className="text-[#39FF14] font-mono">TRIAL14</span> for any plan
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#39FF14]" />
                <span className="text-white/70">Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#39FF14]" />
                <span className="text-white/70">Secure payments via Stripe</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#39FF14]" />
                <span className="text-white/70">24/7 support</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Test Card Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 text-center"
        >
          <p className="text-white/40 text-sm">
            Test mode: Use card <span className="font-mono text-white/60">4242 4242 4242 4242</span> with any future date and CVC
          </p>
        </motion.div>
      </div>
    </div>
  );
}
