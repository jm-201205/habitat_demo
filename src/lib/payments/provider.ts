export type PaymentCurrency = "ZMW" | "USD";
export type PaymentFrequency = "one-time" | "monthly";
export type PaymentMethodType =
  | "simulated-card"
  | "simulated-airtel-money"
  | "simulated-mtn-momo"
  | "simulated-bank-transfer";

export interface CheckoutSessionRequest {
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: PaymentCurrency;
  frequency: PaymentFrequency;
  purpose: string;
  method: PaymentMethodType;
  consentAccepted: boolean;
}

export interface CheckoutSessionResult {
  success: boolean;
  isSimulation: true;
  reference: string;
  status: "Simulated-Completed" | "Failed";
  timestamp: string;
  message: string;
  receiptSummary: {
    donorName: string;
    amount: number;
    currency: PaymentCurrency;
    frequency: PaymentFrequency;
    purpose: string;
    methodLabel: string;
  };
}

export interface PaymentProvider {
  readonly providerName: string;
  readonly isLiveProduction: boolean;
  processCheckout(request: CheckoutSessionRequest): Promise<CheckoutSessionResult>;
}

const METHOD_LABELS: Record<PaymentMethodType, string> = {
  "simulated-card": "International Card (Simulated)",
  "simulated-airtel-money": "Airtel Money Zambia (Simulated)",
  "simulated-mtn-momo": "MTN Mobile Money Zambia (Simulated)",
  "simulated-bank-transfer": "Bank EFT / Direct Transfer (Simulated)",
};

/**
 * Simulated payment provider for static GitHub Pages demonstration.
 * Never collects real card numbers, never transmits financial secrets, and clearly marks all receipts as simulated.
 */
export class SimulatedDemoPaymentProvider implements PaymentProvider {
  readonly providerName = "HFHZ Simulated Payment Abstraction (Demo)";
  readonly isLiveProduction = false;

  async processCheckout(request: CheckoutSessionRequest): Promise<CheckoutSessionResult> {
    await new Promise((resolve) => setTimeout(resolve, 450));

    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const reference = `DEMO-HFHZ-${new Date().getFullYear()}-${randomSuffix}`;

    return {
      success: true,
      isSimulation: true,
      reference,
      status: "Simulated-Completed",
      timestamp: new Date().toISOString(),
      message:
        "This is a simulated demonstration transaction. No real payment was processed and no card or mobile money details were collected.",
      receiptSummary: {
        donorName: request.donorName,
        amount: request.amount,
        currency: request.currency,
        frequency: request.frequency,
        purpose: request.purpose,
        methodLabel: METHOD_LABELS[request.method],
      },
    };
  }
}

export const activePaymentProvider: PaymentProvider = new SimulatedDemoPaymentProvider();
