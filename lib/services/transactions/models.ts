// API Response structure
export interface TransactionApiResponse {
  id: number;
  transaction_type: string;
  amount: number;
  initiator: string;
  member: {
    id: number;
    full_name: string;
  };
  account: {
    id: number;
  };
}

// UI Display structure
export interface Transaction {
  id: string;
  date: string;
  time: string;
  member: string;
  memberId: string;
  type: string;
  amount: number;
  reference: string;
}