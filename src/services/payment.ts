export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'cod';

export interface PaymentInitiationPayload {
  amount: number;
  currency: string;
  orderId: string;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  method: PaymentMethodType;
  metadata?: Record<string, string>;
}

export interface PaymentResult {
  success: boolean;
  transactionId: string;
  gatewayRef?: string;
  method: PaymentMethodType;
  message: string;
  paidAt: string;
}

export interface PaymentGatewayProvider {
  name: string;
  isLive: boolean;
  processPayment: (payload: PaymentInitiationPayload) => Promise<PaymentResult>;
}

/**
 * Pluggable Payment Service Abstraction
 * Allows dropping in Razorpay, Cashfree, PayU, or Stripe SDKs without changing checkout UI
 */
class PaymentService {
  private activeProvider: PaymentGatewayProvider;

  constructor() {
    // Default simulated gateway for demo/staging
    this.activeProvider = {
      name: 'IndusPay Industrial Gateway (Demo Mock)',
      isLive: false,
      processPayment: async (payload: PaymentInitiationPayload): Promise<PaymentResult> => {
        // Simulate network latency of payment processing
        await new Promise((resolve) => setTimeout(resolve, 1200));

        const isSuccess = true;
        const fakeTxnId = 'TXN_' + Math.random().toString(36).substring(2, 11).toUpperCase();

        if (payload.method === 'cod') {
          return {
            success: true,
            transactionId: 'COD_' + fakeTxnId,
            method: 'cod',
            message: 'Cash on Delivery verified. Pay upon delivery.',
            paidAt: new Date().toISOString(),
          };
        }

        return {
          success: isSuccess,
          transactionId: fakeTxnId,
          gatewayRef: 'RZP_DEMO_' + Date.now(),
          method: payload.method,
          message: 'Payment completed successfully via ' + payload.method.toUpperCase(),
          paidAt: new Date().toISOString(),
        };
      },
    };
  }

  public setProvider(provider: PaymentGatewayProvider) {
    this.activeProvider = provider;
  }

  public async processPayment(payload: PaymentInitiationPayload): Promise<PaymentResult> {
    return this.activeProvider.processPayment(payload);
  }
}

export const paymentService = new PaymentService();
