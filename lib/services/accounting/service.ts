import { clientV1, getAccessToken } from "@/lib/shared/client";
import { Account, AccountType } from "./data";

export async function getMemberAccounts(): Promise<Account[]> {
    const res = await clientV1.get(`/members/accounts`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data as Account[];
}

export async function getMemberAccountsById(id: number): Promise<Account[]> {
    const res = await clientV1.get(`/members/accounts/${id}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data as Account[];
}

export async function getAccountTypes(): Promise<AccountType[]> {
    const res = await clientV1.get(`/members/account-types`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data as AccountType[];
}
