"use server"

import { getTransactions } from "./service";

export async function getTransactionsAction() {
    return await getTransactions();
}