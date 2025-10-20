"use server"
import { clientV1, getAccessToken } from "@/lib/shared/client";
import { CreateLoan, CreateLoanType, LoanApplication, LoanApplicationInfo, LoanApplicationUpdateParams, LoanPayment, LoanType } from "./data";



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


export async function getLoanTypes(): Promise<LoanType[]> {
    const res = await clientV1.get(`/loans/types`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data as LoanType[];
}

export async function getLoanApplications(status: 'none' | 'pending' | 'approved' | 'rejected' | 'cancelled' | 'disbursed'): Promise<LoanApplication[]> {
    const res = await clientV1.get<LoanApplication[]>(`/loans/applications?status=${status}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function getLoanApplicationById(id: number): Promise<LoanApplication> {
    const res = await clientV1.get<LoanApplication>(`/loans/applications/${id}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function getActiveLoans(status: "pending" | "paid" | "overdue"): Promise<LoanPayment[]> {
    const url = status ? `/loans/active?status=${status}` : `/loans/active`;
    const res = await clientV1.get<LoanPayment[]>(url, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function getLoanApplicationInfo(id: number): Promise<LoanApplicationInfo> {
    const url = `/loans/applications/info/${id}`;
    const res = await clientV1.get<LoanApplicationInfo>(url, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


