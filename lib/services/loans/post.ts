"use server"
import { clientV1, getAccessToken } from "@/lib/shared/client";
import { CreateLoan, CreateLoanType, LoanApplicationUpdateParams, RepayLoanParams } from "./data";


export async function createLoan(loan: CreateLoan): Promise<boolean> {
    const res = await clientV1.post(`/loans/create`, loan, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });

    return res.status === 200;
}

export async function submitLoanType(params: CreateLoanType): Promise<boolean> {
    const isUpdate = params.id !== 0;
    const endpoint = isUpdate ? `/loans/types/${params.id}` : `/loans/types`;

    const res = await clientV1.post(endpoint, params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });

    return res.status === 200;
}

export async function approveLoan(loan: LoanApplicationUpdateParams): Promise<boolean> {
    const res = await clientV1.post(`/loans/approved`, loan, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },

    });
    return res.status == 200;
}

export async function rejectLoan(loan: LoanApplicationUpdateParams): Promise<boolean> {
    const res = await clientV1.post(`/loans/rejected`, loan, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },

    });
    return res.status == 200;
}

export async function disburseLoan(loan: LoanApplicationUpdateParams): Promise<boolean> {
    const res = await clientV1.post(`/loans/disbursed`, loan, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },

    });
    return res.status == 200;
}

export async function repayLoan(loan: RepayLoanParams): Promise<boolean> {
    console.log(loan);

    const res = await clientV1.post(`/loans/repay`, loan, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },

    });
    return res.status == 200;
}
