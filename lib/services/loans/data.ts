export interface CreateLoan {
    loan_type_id: number;
    amount_requested: number;
    purpose: string;
    member_id: number;
    account_id: number;
    members: {
        id: number;
        amount: number;
    }[];
    no_of_approvals_required: number;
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
    interest_cycle: "monthly" | "yearly";
    penalty_interest_rate: number;
    grace_period_days: number;
    penalty_compounding_frequency: string;
}

export interface CreateLoanType {
    id: number | 0;
    name: string;
    description: string | null;
    default_interest_rate: number;
    max_term_months: number;
    interest_cycle: "monthly" | "yearly";
    penalty_interest_rate: number;
    grace_period_days: number;
    penalty_compounding_frequency: string;
}

export interface LoanApplication {
    id: number;
    amount_requested: number;
    amount: number;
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
    applied_at: string;
}

export interface LoanPayment {
    id: number;
    due_date: string;
    amount_due: number;
    amount_paid: number;
    status: "pending" | "paid" | "overdue";
    member: {
        id: number;
        full_name: string;
    };
    loan_application: {
        id: number;
        purpose: string;
    };
}

export interface RepayLoanParams {
    loan_application_id: number;
    source_account_id: number;
    amount: number;
}
export interface LoanApplicationInfo {
    id: number;
    amount: number;
    amount_requested: number;
    purpose: string | null;
    status: string;
    requested_by: string;
    applied_at: string;
    disbursed_at: string | null;
    created_at: string;
    updated_at: string;
    no_of_approvals_required: number;
    member: {
        id: number;
        full_name: string;
        phone_number: string | null;
        email: string | null;
        national_id: string | null;
        amount: number;
    };
    loan_type: {
        id: number;
        name: string;
        description: string | null;
        default_interest_rate: number | null;
        max_term_months: number | null;
        interest_cycle: "monthly" | "yearly";
    };
    account: {
        id: number;
        account_type_id: number;
        status: string;
    };
    account_type: {
        id: number;
        name: string;
        label: string;
        description: string | null;
    };
    staff: {
        id: number;
        full_name: string;
        email: string | null;
        phone_number: string | null;
    } | null;
    disbursed_by: {
        id: number;
        full_name: string;
        email: string | null;
        phone_number: string | null;
    } | null;
    created_by: string;
    guarantors: Array<{
        id: number;
        member_id: number;
        full_name: string;
        phone_number: string | null;
        email: string | null;
        national_id: string | null;
        amount: number;
    }> | null;
    approvals: Array<{
        id: number;
        status: string;
        noted: string | null;
        created_at: string;
        user: {
            id: string;
            full_name: string;
            email: string | null;
            phone_number: string | null;
            picture: string;
        };
    }> | null;
    loan_repayment: {
        id: number;
        due_date: string;
        amount_due: number;
        amount_paid: number | null;
        status: string;
        created_at: string;
        updated_at: string;
    } | null;
}
