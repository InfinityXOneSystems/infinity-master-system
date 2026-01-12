/**
 * Stripe Webhook Handler
 * Handles Stripe events for subscription management
 */

import { Request, Response } from 'express';
import Stripe from 'stripe';
import { stripe } from './client';
import * as db from '../db';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function handleStripeWebhook(req: Request, res: Response) {
  // If Stripe is not configured, return early
  if (!stripe) {
    console.warn('[Stripe Webhook] Stripe not configured - webhook disabled');
    return res.status(200).json({ message: 'Stripe not configured' });
  }

  const sig = req.headers['stripe-signature'] as string;
  
  let event: Stripe.Event;
  
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err: any) {
    console.error('[Stripe Webhook] Signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle test events
  if (event.id.startsWith('evt_test_')) {
    console.log('[Stripe Webhook] Test event detected, returning verification response');
    return res.json({ verified: true });
  }

  console.log(`[Stripe Webhook] Received event: ${event.type}`);

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutComplete(session);
        break;
      }

      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdate(subscription);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionCanceled(subscription);
        break;
      }

      case 'invoice.paid': {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaid(invoice);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        await handlePaymentFailed(invoice);
        break;
      }

      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error('[Stripe Webhook] Error processing event:', error);
    res.status(500).json({ error: 'Webhook handler failed' });
  }
}

async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const userId = session.metadata?.user_id;
  const tierId = session.metadata?.tier_id;
  const billingCycle = session.metadata?.billing_cycle as 'monthly' | 'yearly';

  if (!userId || !tierId) {
    console.error('[Stripe Webhook] Missing user_id or tier_id in session metadata');
    return;
  }

  console.log(`[Stripe Webhook] Checkout completed for user ${userId}, tier ${tierId}`);

  // Get tier ID from database
  const tierMap: Record<string, number> = {
    'free': 1,
    'starter': 2,
    'plus': 3,
    'pro': 4,
    'enterprise': 5,
  };

  const dbTierId = tierMap[tierId] || 1;

  // Create or update user subscription
  const existingSubscription = await db.getUserSubscription(parseInt(userId));
  
  if (existingSubscription) {
    await db.updateUserSubscription(parseInt(userId), {
      tierId: dbTierId,
      stripeCustomerId: session.customer as string,
      stripeSubscriptionId: session.subscription as string,
      status: 'active',
      billingCycle,
      cancelAtPeriodEnd: 0,
    });
  } else {
    await db.createUserSubscription({
      userId: parseInt(userId),
      tierId: dbTierId,
      stripeCustomerId: session.customer as string,
      stripeSubscriptionId: session.subscription as string,
      status: 'active',
      billingCycle,
    });
  }
}

async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  
  // Find user by stripe customer ID
  // For now, we'll log this - in production, you'd look up the user
  console.log(`[Stripe Webhook] Subscription updated for customer ${customerId}`);
  console.log(`[Stripe Webhook] Status: ${subscription.status}`);
}

async function handleSubscriptionCanceled(subscription: Stripe.Subscription) {
  const customerId = subscription.customer as string;
  console.log(`[Stripe Webhook] Subscription canceled for customer ${customerId}`);
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  const customerId = invoice.customer as string;
  // @ts-ignore - payment_intent exists on Invoice
  const paymentIntentId = (invoice as any).payment_intent as string;
  
  console.log(`[Stripe Webhook] Invoice paid for customer ${customerId}`);
  
  // Record payment in history
  // In production, you'd look up the user by stripe customer ID
  if (invoice.metadata?.user_id) {
    await db.createPaymentRecord({
      userId: parseInt(invoice.metadata.user_id),
      stripePaymentIntentId: paymentIntentId || 'unknown',
      stripeInvoiceId: invoice.id,
      amount: invoice.amount_paid,
      currency: invoice.currency,
      status: 'succeeded',
      description: `Subscription payment - ${invoice.lines.data[0]?.description || 'Infinity X AI'}`,
    });
  }
}

async function handlePaymentFailed(invoice: Stripe.Invoice) {
  const customerId = invoice.customer as string;
  console.log(`[Stripe Webhook] Payment failed for customer ${customerId}`);
  
  // In production, you'd update the subscription status and notify the user
}
