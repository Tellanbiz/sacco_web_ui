"use server"

import { getMemberAccounts, getAccountTypes } from "./service";
import { Account, AccountType } from "./data";

export async function getMemberAccountsAction(): Promise<Account[]> {
    return await getMemberAccounts();
}

export async function getAccountTypesAction(): Promise<AccountType[]> {
    return await getAccountTypes();
}
