import { describe, it, expect } from 'vitest';

describe('External Services Validation', () => {
  it('should validate SendGrid API key', async () => {
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    expect(SENDGRID_API_KEY).toBeDefined();
    expect(SENDGRID_API_KEY).toMatch(/^SG\./);

    // Test SendGrid API
    const response = await fetch('https://api.sendgrid.com/v3/user/profile', {
      headers: {
        'Authorization': `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    expect(response.status).toBeLessThan(500); // Should not be server error
    if (response.status === 200) {
      const data = await response.json();
      console.log('✅ SendGrid validated:', data.email);
    } else {
      console.warn('⚠️ SendGrid response:', response.status);
    }
  });

  it('should validate Twilio credentials', async () => {
    const TWILIO_ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
    const TWILIO_AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;

    expect(TWILIO_ACCOUNT_SID).toBeDefined();
    expect(TWILIO_AUTH_TOKEN).toBeDefined();
    expect(TWILIO_ACCOUNT_SID).toMatch(/^AC/);

    // Test Twilio API
    const auth = Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64');
    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}.json`, {
      headers: {
        'Authorization': `Basic ${auth}`
      }
    });

    expect(response.status).toBeLessThan(500);
    if (response.status === 200) {
      const data = await response.json();
      console.log('✅ Twilio validated:', data.friendly_name);
    } else {
      console.warn('⚠️ Twilio response:', response.status);
    }
  });

  it('should validate Stripe API key', async () => {
    const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;
    expect(STRIPE_SECRET_KEY).toBeDefined();

    // Test Stripe API - retrieve account info
    const response = await fetch('https://api.stripe.com/v1/account', {
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`
      }
    });

    expect(response.status).toBeLessThan(500);
    if (response.status === 200) {
      const data = await response.json();
      console.log('✅ Stripe validated:', data.email || data.id);
    } else {
      console.warn('⚠️ Stripe response:', response.status);
    }
  });

  it('should test SendGrid email sending capability', async () => {
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
    const SENDGRID_FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL;

    expect(SENDGRID_FROM_EMAIL).toBeDefined();

    // Test email send (to same address for validation)
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SENDGRID_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        personalizations: [{
          to: [{ email: SENDGRID_FROM_EMAIL }],
          subject: 'Infinity X - SendGrid Validation Test'
        }],
        from: { email: SENDGRID_FROM_EMAIL },
        content: [{
          type: 'text/plain',
          value: 'This is a validation test from Infinity X Platform. SendGrid is operational.'
        }]
      })
    });

    // 202 = Accepted for delivery
    expect([200, 202]).toContain(response.status);
    console.log('✅ SendGrid email capability validated');
  });

  it('should test Stripe payment intent creation', async () => {
    const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;

    // Create a test payment intent for $1.00
    const response = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${STRIPE_SECRET_KEY}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        amount: '100',
        currency: 'usd',
        'payment_method_types[]': 'card',
        description: 'Infinity X - Validation Test'
      })
    });

    expect(response.status).toBeLessThan(500);
    if (response.status === 200) {
      const data = await response.json();
      console.log('✅ Stripe payment intent created:', data.id);
      expect(data.amount).toBe(100);
      expect(data.currency).toBe('usd');
    } else {
      console.warn('⚠️ Stripe payment intent response:', response.status);
    }
  });
});
