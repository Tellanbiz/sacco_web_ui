"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { CreateMemberParams } from "./data";

export async function createMember(member: CreateMemberParams): Promise<boolean> {
    const res = await clientV1.post(`/members/register`, member,
        {
            headers: {
                Authorization: `Bearer ${await getAccessToken()}`,
            },
        }

    );
    return res.status == 200;
}


export async function updateMember(memberID: number,member: CreateMemberParams): Promise<boolean> {
    const res = await clientV1.put(`/members/${memberID}`, member,
        {
            headers: {
                Authorization: `Bearer ${await getAccessToken()}`,
            },
        }

    );
    return res.status == 200;
}
