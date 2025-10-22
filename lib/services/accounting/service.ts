"use server"
import { clientV1, getAccessToken } from "@/lib/shared/client";
import { Account, AccountType, SubmitAccountTypeRequest } from "./data";
import { LoanApplication } from "../loans/data";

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
export async function getLoanApplicationsByAccountID(account_id: number, status: 'none' | 'pending' | 'approved' | 'rejected' | 'cancelled' | 'disbursed'): Promise<LoanApplication[]> {
    const res = await clientV1.get<LoanApplication[]>(`/loans/applications/accounts/${account_id}?status=${status}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function submitAccountType(accountType: SubmitAccountTypeRequest): Promise<boolean> {
    console.log(accountType);
      const res = await clientV1.post(`/members/account-types`, accountType, {
          headers: {
              Authorization: `Bearer ${await getAccessToken()}`,
          },
      });
      return res.status == 200;
  }