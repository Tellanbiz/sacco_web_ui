"use server";

import { getMemberTransactions, getLoanApplications, getMemberAccounts } from "./get";
import { Transaction } from "../transactions/models";
import { LoanApplication } from "../loans/data";
import { Account } from "../accounting/data";

export async function getMemberTransactionsAction(
  memberID: number
): Promise<Transaction[]> {
  try {
    const transactions = await getMemberTransactions(memberID);
    return transactions;
  } catch (error) {
    console.error("Failed to fetch member transactions:", error);
    return [];
  }
}

export async function getLoanApplicationsAction(
  memberID: number
): Promise<LoanApplication[]> {
  try {
    const applications = await getLoanApplications(memberID);
    return applications;
  } catch (error) {
    console.error("Failed to fetch loan applications:", error);
    return [];
  }
}

export async function getMemberAccountsAction(
  memberID: number
): Promise<Account[]> {
  try {
    const accounts = await getMemberAccounts(memberID);
    return accounts;
  } catch (error) {
    console.error("Failed to fetch member accounts:", error);
    return [];
  }
}
