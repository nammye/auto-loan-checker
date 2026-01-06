import { DealInput, DealAnalysis, AddOnAnalysis, AddOnReferencePrice, StateRegulation, InterestRateBenchmark } from '../types';

export function analyzeDeal(
  input: DealInput,
  referencePrices: AddOnReferencePrice[],
  stateReg: StateRegulation | null,
  rateBenchmarks: InterestRateBenchmark[]
): DealAnalysis {
  const addOnAnalyses: AddOnAnalysis[] = [];
  let totalOverpayment = 0;

  for (const addOn of input.addOns) {
    const refPrice = referencePrices.find(
      ref => ref.add_on_name.toLowerCase() === addOn.name.toLowerCase()
    );

    if (refPrice) {
      const typicalCost = (refPrice.typical_low + refPrice.typical_high) / 2;
      const overpayment = Math.max(0, addOn.paidAmount - typicalCost);
      const markupPercent = typicalCost > 0
        ? ((addOn.paidAmount - typicalCost) / typicalCost) * 100
        : 0;

      let severity: 'fair' | 'high' | 'predatory' = 'fair';
      if (addOn.paidAmount >= refPrice.predatory_threshold) {
        severity = 'predatory';
      } else if (markupPercent > 40) {
        severity = 'high';
      }

      addOnAnalyses.push({
        name: addOn.name,
        paidAmount: addOn.paidAmount,
        typicalCost,
        overpayment,
        markupPercent,
        severity,
        description: refPrice.description,
        consumerTip: refPrice.consumer_tip
      });

      totalOverpayment += overpayment;
    } else {
      addOnAnalyses.push({
        name: addOn.name,
        paidAmount: addOn.paidAmount,
        typicalCost: 0,
        overpayment: 0,
        markupPercent: 0,
        severity: 'fair',
        description: 'Unable to verify pricing for this item',
        consumerTip: 'Research this item independently to ensure fair pricing'
      });
    }
  }

  const totalAddOnsPaid = input.addOns.reduce((sum, addOn) => sum + addOn.paidAmount, 0);
  const totalAddOnsFair = addOnAnalyses.reduce((sum, analysis) => sum + analysis.typicalCost, 0);
  const totalDealerProfit = totalAddOnsPaid - totalAddOnsFair;

  const overallMarkupPercent = totalAddOnsFair > 0
    ? (totalDealerProfit / totalAddOnsFair) * 100
    : 0;

  let overallSeverity: 'fair' | 'high' | 'predatory' = 'fair';
  if (overallMarkupPercent >= 50) {
    overallSeverity = 'predatory';
  } else if (overallMarkupPercent >= 20) {
    overallSeverity = 'high';
  }

  let overallGrade: 'A' | 'B' | 'C' | 'D' | 'F' = 'A';
  if (overallMarkupPercent < 10) {
    overallGrade = 'A';
  } else if (overallMarkupPercent < 20) {
    overallGrade = 'B';
  } else if (overallMarkupPercent < 40) {
    overallGrade = 'C';
  } else if (overallMarkupPercent < 60) {
    overallGrade = 'D';
  } else {
    overallGrade = 'F';
  }

  const interestRateAnalysis = analyzeInterestRate(input.vehicle.interestRate, rateBenchmarks);

  const docFeeAnalysis = input.docFee && stateReg ? {
    paidAmount: input.docFee,
    stateLimit: stateReg.max_doc_fee,
    isExcessive: stateReg.max_doc_fee ? input.docFee > stateReg.max_doc_fee : input.docFee > 500
  } : undefined;

  const needsLegalWarning =
    overallMarkupPercent > 50 ||
    input.vehicle.interestRate > 18 ||
    input.vehicle.loanTermMonths >= 84 ||
    (interestRateAnalysis?.isExcessive ?? false);

  const fairTotalCost = input.vehicle.purchasePrice + totalAddOnsFair + (input.docFee || 0);

  return {
    totalDealerProfit,
    overallMarkupPercent,
    overallGrade,
    severity: overallSeverity,
    addOnAnalyses,
    fairTotalCost,
    totalOverpayment,
    needsLegalWarning,
    interestRateAnalysis,
    docFeeAnalysis
  };
}

function analyzeInterestRate(
  userRate: number,
  benchmarks: InterestRateBenchmark[]
): { userRate: number; typicalRangeLow: number; typicalRangeHigh: number; isExcessive: boolean } | undefined {
  for (const benchmark of benchmarks) {
    if (userRate <= benchmark.predatory_threshold) {
      return {
        userRate,
        typicalRangeLow: benchmark.typical_apr_low,
        typicalRangeHigh: benchmark.typical_apr_high,
        isExcessive: userRate > benchmark.typical_apr_high
      };
    }
  }

  const highestBenchmark = benchmarks[benchmarks.length - 1];
  return {
    userRate,
    typicalRangeLow: highestBenchmark.typical_apr_low,
    typicalRangeHigh: highestBenchmark.predatory_threshold,
    isExcessive: true
  };
}

export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  termMonths: number
): number {
  if (annualRate === 0) {
    return principal / termMonths;
  }

  const monthlyRate = annualRate / 100 / 12;
  const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) /
                  (Math.pow(1 + monthlyRate, termMonths) - 1);

  return Math.round(payment * 100) / 100;
}
