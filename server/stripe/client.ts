/**
 * Stripe Client Configuration
 * Initializes Stripe with the secret key from environment
 * Handles missing key gracefully for development
 */
import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  console.warn('[Stripe] STRIPE_SECRET_KEY not found in environment - Stripe features will be disabled');
}

// Create a mock or real Stripe client based on key availability
let stripe: Stripe | null = null;

if (stripeSecretKey) {
  stripe = new Stripe(stripeSecretKey, {
    // @ts-ignore - Using latest Stripe API version
    typescript: true,
  });
}

export { stripe };
export default stripe;
