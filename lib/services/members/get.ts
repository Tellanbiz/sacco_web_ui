"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { CreateMemberParams, Member, MemberGetParams } from "./data";

export async function getMembers(params: MemberGetParams): Promise<Member[]> {
    const res = await clientV1.get(`/members`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
        params: params,
    });
    return res.data as Member[];
}


export async function getMemberTransactions(memberID: number){
    const res = await clientV1.get(`/transactions/${memberID}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data as Member[];
}


export async function getLoanApplicatopms(memberID: number){
    const res = await clientV1.get(`/loans/applications/${memberID}`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data as Member[];
}

