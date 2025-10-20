"use server"

import { getLoanTypes, createLoan, getLoanApplications, approveLoan, rejectLoan, disburseLoan, getLoanApplicationInfo } from "./service";
import { LoanType, CreateLoan, LoanApplication, LoanApplicationUpdateParams, LoanApplicationInfo } from "./data";

export async function getLoanTypesAction(): Promise<LoanType[]> {
    return await getLoanTypes();
}

export async function createLoanAction(loan: CreateLoan): Promise<boolean> {
    return await createLoan(loan);
}

export async function getLoanApplicationsAction(status: 'none' | 'pending' | 'approved' | 'rejected' | 'cancelled' | 'disbursed' = 'none'): Promise<LoanApplication[]> {
    return await getLoanApplications(status);
}

export async function approveLoanAction(loanApplicationId: number): Promise<boolean> {
    const params: LoanApplicationUpdateParams = {
        loan_application_id: loanApplicationId,
        reason_of_rejection: "", // Not needed for approval
    };
    return await approveLoan(params);
}

export async function rejectLoanAction(loanApplicationId: number, reason: string): Promise<boolean> {
    const params: LoanApplicationUpdateParams = {
        loan_application_id: loanApplicationId,
        reason_of_rejection: reason,
    };
    return await rejectLoan(params);
}

export async function disburseLoanAction(loanApplicationId: number): Promise<boolean> {
    const params: LoanApplicationUpdateParams = {
        loan_application_id: loanApplicationId,
        reason_of_rejection: "", // Not needed for disbursement
    };
    return await disburseLoan(params);
}

export async function getLoanApplicationInfoAction(id: number): Promise<LoanApplicationInfo> {
    return await getLoanApplicationInfo(id);
}
