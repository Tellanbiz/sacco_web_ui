import { clientV1, getToken } from "@/lib/shared/client";
import { CreateMemberParams, Member, MemberGetParams } from "./data";

export async function getMembers(token: string, params: MemberGetParams): Promise<Member[]> {
    const res = await clientV1.get(`/members`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        params: params,
    });
    return res.data as Member[];
}

export async function createMember(member: CreateMemberParams): Promise<boolean> {
    const res = await clientV1.post(`/members/register`, member,
        {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        }

    );
    return res.status == 200;
}

