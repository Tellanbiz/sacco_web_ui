"use server"

import { DailyPattern, MonthlyVolume, SummaryMetrics, Transaction, TransactionAnalyticsParams, TypeDistribution } from "./models";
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


export async function getMonthlyTransactionVolume(params: TransactionAnalyticsParams): Promise<MonthlyVolume[]> {
    const res = await clientV1.post<MonthlyVolume[]>('/transactions/analytics/monthly-volume', params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function getTransactionTypeDistribution(params: TransactionAnalyticsParams): Promise<TypeDistribution[]> {
    const res = await clientV1.post<TypeDistribution[]>('/transactions/analytics/type-distribution', params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function getDailyTransactionPatterns(params: TransactionAnalyticsParams): Promise<DailyPattern[]> {
    const res = await clientV1.post<DailyPattern[]>('/transactions/analytics/daily-patterns', params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function getTransactionSummaryMetrics(params: TransactionAnalyticsParams): Promise<SummaryMetrics> {
    const res = await clientV1.post<SummaryMetrics>('/transactions/analytics/summary-metrics', params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}