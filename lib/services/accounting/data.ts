export interface Account {
    account_id: number;
    balance: number;
    status: "active" | "inactive" | "closed" | "suspended";
    account_type: {
        id: number;
        label: string;
        interest_rate: number;
    };
    member: {
        id: number;
        full_name: string;
    };
    opened_at: string; // ISO date string
}
export interface AccountType {
    id: number;
    label: string;
    name: string;
    description: string;
    active: boolean;
    interest_rate: number;
    can_withdraw: boolean;
    can_deposit: boolean;
    min_balance: number;
    max_withdrawal_per_day: number | null;
    is_fixed_term: boolean;
    fixed_term_months: number;
    created_at: string; // ISO date string
}




export interface SubmitAccountTypeRequest {
    id?: number;
    label: string;
    name: string;
    description: string;
    active?: boolean;
    interest_rate?: number;
    can_withdraw?: boolean;
    can_deposit?: boolean;
    min_balance?: number;
    max_withdrawal_per_day?: number;
    is_fixed_term?: boolean;
    fixed_term_months?: number;
    shares_account?: boolean;
  }