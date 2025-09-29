export interface CreateLoan {
    loan_type_id: number;
    amount_requested: number;
    purpose: string;
    member_id: number;
    account_id: number;
    guarantor_id: number[];
}


export interface LoanApplicationUpdateParams {
    loan_application_id: number;
    reason_of_rejection: string;
}



export interface LoanType {
    id: number;
    name: string;
    description: string | null;
    default_interest_rate: number;
    max_term_months: number;
    created_at: string;

}



export interface LoanApplication {
    id: number;
    amount_requested: number;
    purpose: string;
    status: string;
    member: {
        id: number;
        full_name: string;
    };
    loan_type: {
        id: number;
        name: string;
    };
    applied_at: string; // ISO datetime string
}
