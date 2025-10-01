import { Transaction, TransactionApiResponse } from "./models";
import { clientV1, getAccessToken } from "@/lib/shared/client";

function transformTransaction(apiTransaction: TransactionApiResponse): Transaction {
    return {
        id: apiTransaction.id.toString(),
        date: new Date().toISOString().split('T')[0], // You may need to add a date field to the API response
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        member: apiTransaction.member.full_name,
        memberId: apiTransaction.member.id.toString(),
        type: apiTransaction.transaction_type,
        amount: apiTransaction.amount,
        reference: `TXN${apiTransaction.id.toString().padStart(3, '0')}`,
    };
}

export async function getTransactions(): Promise<Transaction[]> {
    const res = await clientV1.get(`/transactions`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    const apiTransactions = res.data as TransactionApiResponse[];
    return apiTransactions.map(transformTransaction);
}
