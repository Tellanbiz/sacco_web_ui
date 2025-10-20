"use server"

import { Transaction } from "./models";
import { clientV1, getAccessToken } from "@/lib/shared/client";

export async function getTransactions(): Promise<Transaction[]> {
    const res = await clientV1.get<Transaction[]>(`/transactions`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function getTransactionsByAccountID(accountID: number): Promise<Transaction[]> {
    const res = await clientV1.get<Transaction[]>(`/transactions/accounts/${accountID}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}
