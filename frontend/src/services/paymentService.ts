// src/services/paymentService.ts

import { supabase } from '../lib/supabase';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export interface PaymentRequest {
  plan: 'pro' | 'premium';
  amount: number;
  currency?: string;
  user_email: string;
  return_url: string;
}

export interface AddonPaymentRequest {
  addon_type: 'goaml' | 'aml_policy' | 'aml_inspection';
  user_plan: 'free' | 'pro' | 'premium';
  user_email: string;
  return_url: string;
}

export interface PaymentResponse {
  payment_url: string;
  payment_link_id: string;
  amount: number;
}

class PaymentService {
  private async getAuthToken(): Promise<string> {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session?.access_token) {
      throw new Error('Not authenticated');
    }
    
    return session.access_token;
  }

  async createSubscriptionPayment(
    plan: 'pro' | 'premium',
    userEmail: string
  ): Promise<PaymentResponse> {
    try {
      const token = await this.getAuthToken();
      
      const planPrices = {
        pro: 599,
        premium: 999
      };

      const amount = planPrices[plan];
      const returnUrl = `${window.location.origin}/payment-success`;

      const paymentRequest: PaymentRequest = {
        plan,
        amount,
        currency: 'AED',
        user_email: userEmail,
        return_url: returnUrl
      };

      const response = await fetch(`${API_BASE_URL}/api/payments/create-subscription`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(paymentRequest)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Payment creation failed');
      }

      const data: PaymentResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Subscription payment creation error:', error);
      throw error;
    }
  }

  async createAddonPayment(
    addonType: 'goaml' | 'aml_policy' | 'aml_inspection',
    userPlan: 'free' | 'pro' | 'premium',
    userEmail: string
  ): Promise<PaymentResponse> {
    try {
      const token = await this.getAuthToken();
      
      const returnUrl = `${window.location.origin}/payment-success`;

      const addonRequest: AddonPaymentRequest = {
        addon_type: addonType,
        user_plan: userPlan,
        user_email: userEmail,
        return_url: returnUrl
      };

      const response = await fetch(`${API_BASE_URL}/api/payments/create-addon`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(addonRequest)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Payment creation failed');
      }

      const data: PaymentResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Addon payment creation error:', error);
      throw error;
    }
  }

  async getUserSubscription() {
    try {
      const token = await this.getAuthToken();

      const response = await fetch(`${API_BASE_URL}/api/user/subscription`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch subscription');
      }

      return await response.json();
    } catch (error) {
      console.error('Fetch subscription error:', error);
      throw error;
    }
  }

  async getPricingPlans() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/pricing/plans`);

      if (!response.ok) {
        throw new Error('Failed to fetch pricing plans');
      }

      return await response.json();
    } catch (error) {
      console.error('Fetch pricing error:', error);
      throw error;
    }
  }

  // Handle payment success redirect
  handlePaymentCallback(): { success: boolean; details: any } | null {
    const params = new URLSearchParams(window.location.search);
    
    const status = params.get('status');
    const transactionId = params.get('transactionId');
    const paymentLinkId = params.get('paymentLinkId');
    const createdAt = params.get('createdAt');

    if (status && transactionId) {
      return {
        success: status === 'captured',
        details: {
          status,
          transactionId,
          paymentLinkId,
          createdAt
        }
      };
    }

    return null;
  }

  // Open payment in inline iframe
  openInlinePayment(paymentUrl: string, containerId: string = 'mamo-checkout-element') {
    // Ensure MamoPay script is loaded
    if (typeof (window as any).MamoPay === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://assets.mamopay.com/stable/checkout-inline-2.0.0.min.js';
      script.onload = () => {
        this.renderInlineCheckout(paymentUrl, containerId);
      };
      document.head.appendChild(script);
    } else {
      this.renderInlineCheckout(paymentUrl, containerId);
    }
  }

  private renderInlineCheckout(paymentUrl: string, containerId: string) {
    const mamoPay = new (window as any).MamoPay();
    mamoPay.addIframeToWebsite(containerId, paymentUrl);
  }

  // Open payment in new window/tab
  openPaymentWindow(paymentUrl: string) {
    const width = 500;
    const height = 700;
    const left = (window.screen.width - width) / 2;
    const top = (window.screen.height - height) / 2;

    window.open(
      paymentUrl,
      'MamoPayPayment',
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  }

  // Redirect to payment page
  redirectToPayment(paymentUrl: string) {
    window.location.href = paymentUrl;
  }
}

export const paymentService = new PaymentService();
export default paymentService;