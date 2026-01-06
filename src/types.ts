export interface VehicleDetails {
  year: number;
  make: string;
  model: string;
  purchasePrice: number;
  downPayment: number;
  tradeInValue: number;
  amountFinanced: number;
  interestRate: number;
  loanTermMonths: number;
  monthlyPayment: number;
  biweeklyPayment?: number;
}

export interface AddOn {
  name: string;
  paidAmount: number;
  category: string;
}

export interface DealInput {
  vehicle: VehicleDetails;
  addOns: AddOn[];
  state: string;
  docFee?: number;
  advertisingFee?: number;
}

export interface AddOnReferencePrice {
  id: string;
  add_on_name: string;
  category: string;
  typical_low: number;
  typical_high: number;
  predatory_threshold: number;
  description: string;
  consumer_tip: string;
}

export interface StateRegulation {
  id: string;
  state_code: string;
  state_name: string;
  max_doc_fee: number | null;
  allows_advertising_fee: boolean;
  notes: string;
}

export interface InterestRateBenchmark {
  id: string;
  credit_tier: string;
  min_score: number;
  max_score: number;
  typical_apr_low: number;
  typical_apr_high: number;
  predatory_threshold: number;
}

export interface AddOnAnalysis {
  name: string;
  paidAmount: number;
  typicalCost: number;
  overpayment: number;
  markupPercent: number;
  severity: 'fair' | 'high' | 'predatory';
  description: string;
  consumerTip: string;
}

export interface DealAnalysis {
  totalDealerProfit: number;
  overallMarkupPercent: number;
  overallGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  severity: 'fair' | 'high' | 'predatory';
  addOnAnalyses: AddOnAnalysis[];
  fairTotalCost: number;
  totalOverpayment: number;
  needsLegalWarning: boolean;
  interestRateAnalysis?: {
    userRate: number;
    typicalRangeLow: number;
    typicalRangeHigh: number;
    isExcessive: boolean;
  };
  docFeeAnalysis?: {
    paidAmount: number;
    stateLimit: number | null;
    isExcessive: boolean;
  };
}
