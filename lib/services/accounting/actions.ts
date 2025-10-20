"use server"

import { getMemberAccounts, getAccountTypes, getMemberAccountsById, getLoanApplicationsByAccountID } from "./service";
import { Account, AccountType } from "./data";
import { LoanApplication } from "../loans/data";

export async function getMemberAccountsAction(): Promise<Account[]> {
    return await getMemberAccounts();
}

export async function getAccountTypesAction(): Promise<AccountType[]> {
    return await getAccountTypes();
}

export async function getMemberAccountsByIdAction(id: number): Promise<Account[]> {
    return await getMemberAccountsById(id);
}

export async function getLoanApplicationsByAccountIDAction(
    account_id: number, 
    status: 'none' | 'pending' | 'approved' | 'rejected' | 'cancelled' | 'disbursed'
): Promise<LoanApplication[]> {
    return await getLoanApplicationsByAccountID(account_id, status);
}
