"use server"

import { TransactionPostParams } from "./models";
import { clientV1, getAccessToken } from "@/lib/shared/client";

export async function transfer(params: TransactionPostParams): Promise<boolean> {
    const res = await clientV1.post('/transactions/transfer', params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.status == 200;
}