import { useState, useEffect } from "react";

interface LoanType {
  id: number;
  name: string;
  description: string | null;
  default_interest_rate: number;
  interest_cycle: "monthly" | "yearly";
  max_term_months: number;
  created_at: string;
}

interface CalculationResult {
  monthlyPayment: number | null;
  totalAmount: number | null;
  totalInterest: number | null;
}

export function useLoanCalculations(
  requestedAmount: string,
  repaymentPeriod: string,
  selectedLoanType: LoanType | null
): CalculationResult {
  const [result, setResult] = useState<CalculationResult>({
    monthlyPayment: null,
    totalAmount: null,
    totalInterest: null,
  });

  useEffect(() => {
    if (!requestedAmount || !repaymentPeriod || !selectedLoanType) {
      setResult({ monthlyPayment: null, totalAmount: null, totalInterest: null });
      return;
    }

    const principal = Number.parseFloat(requestedAmount);
    const months = Number.parseInt(repaymentPeriod);

    if (!principal || !months) {
      setResult({ monthlyPayment: null, totalAmount: null, totalInterest: null });
      return;
    }

    const rate = selectedLoanType.default_interest_rate / 100;
    const interest = selectedLoanType.interest_cycle === "monthly"
      ? principal * rate * months
      : principal * rate * (months / 12);
    
    const totalAmountToPay = principal + interest;
    const monthlyPayment = totalAmountToPay / months;

    setResult({
      monthlyPayment,
      totalAmount: totalAmountToPay,
      totalInterest: interest,
    });
  }, [requestedAmount, repaymentPeriod, selectedLoanType]);

  return result;
}
