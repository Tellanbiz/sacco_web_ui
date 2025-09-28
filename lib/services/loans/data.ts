export interface CreateLoan {
    loan_type_id: number;
    amount_requested: number;
    purpose: string;
    member_id: number;
    account_id: number;
}


export interface ApproveLoanParams {
    loan_application_id: number;
}

export interface DisburseLoanParams {
    loan_application_id: number;
}

export interface LoanType {
    id: number;
    name: string;
    description: string;
    default_interest_rate: number;
    max_term_months: number;
    created_at: string;

}