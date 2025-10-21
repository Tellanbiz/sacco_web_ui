"use server"
import { clientV1, getAccessToken } from "@/lib/shared/client";
import { LoanApplication, LoanApplicationInfo, LoanPayment, LoanType } from "./data";
import { Transaction } from "../transactions/models";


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

export async function getTransactionByLoanID(loanApplicationID: number): Promise<Transaction[]> {
    const url = `/loans/applications/transactions/${loanApplicationID}`;
    const res = await clientV1.get<Transaction[]>(url, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

