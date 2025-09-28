"use server"

import { getLoanTypes } from "./service";
import { LoanType } from "./data";

export async function getLoanTypesAction(): Promise<LoanType[]> {
    return await getLoanTypes();
}
