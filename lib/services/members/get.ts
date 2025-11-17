"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { Member, MemberGetParams } from "./data";
import { Account } from "../accounting/data";
import { Transaction } from "../transactions/models";
import { LoanApplication } from "../loans/data";

export async function getMembers(params: MemberGetParams): Promise<Member[]> {    
    const res = await clientV1.get<Member[]>(`/members`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
        params: params,
    });
    return res.data;
}


export async function getMemberTransactions(memberID: number): Promise<Transaction[]> {
    const res = await clientV1.get<Transaction[]>(`/transactions/${memberID}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function getLoanApplications(memberID: number): Promise<LoanApplication[]> {
    const res = await clientV1.get<LoanApplication[]>(`/loans/applications/${memberID}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function getMemberAccounts(memberID: number): Promise<Account[]> {
    const res = await clientV1.get<Account[]>(`/members/accounts/${memberID}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}