"use server"

import { getMemberAccounts, getAccountTypes, getMemberAccountsById } from "./service";
import { Account, AccountType } from "./data";

export async function getMemberAccountsAction(): Promise<Account[]> {
    return await getMemberAccounts();
}

export async function getAccountTypesAction(): Promise<AccountType[]> {
    return await getAccountTypes();
}

export async function getMemberAccountsByIdAction(id: number): Promise<Account[]> {
    return await getMemberAccountsById(id);
}
