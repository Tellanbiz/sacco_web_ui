import { clientV1, getToken } from "@/lib/shared/client";
import { LoanType } from "./data";

export async function getLoanTypes(): Promise<LoanType[]> {
    const res = await clientV1.get(`/loans/types`, {
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });
    return res.data as LoanType[];
}
