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
