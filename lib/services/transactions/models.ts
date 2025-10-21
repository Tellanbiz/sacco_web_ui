export interface Transaction {
  id: number;
  transaction_type: 'deposit' | 'withdrawal' | 'interest' | 'fee' | 'loan_disbursement' | 'loan_repayment' | 'transfer_out' | 'transfer_in' | 'dividend' | 'adjustment';
  amount: number;
  initiator: string;
  created_at: string; // ISO datetime string
  member: {
    id: number;
    full_name: string;
  };
  account: {
    id: number;
    name?: string;
  };
}


export interface TransactionAnalyticsParams {
  start_date: string;
  end_date: string;
  transaction_type?: string;
}

export interface MonthlyVolume {
  month: string;
  transaction_type: string;
  transaction_count: number;
  total_volume: string;
}

export interface TypeDistribution {
  transaction_type: string;
  transaction_count: number;
  total_volume: string;
}

export interface DailyPattern {
  day_of_week: number;
  transaction_count: number;
  total_volume: string;
}

export interface SummaryMetrics {
  total_transactions: number;
  completed_transactions: number;
  total_volume: string;
  average_amount: string;
  success_rate: number;
}


export interface TransactionPostParams {
  from_account_id: number;
  to_account_id: number;
  amount: number;
}