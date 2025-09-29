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

