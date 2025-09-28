"use server"

import { getMembers, createMember } from "./member_service";
import { Member, MemberGetParams, CreateMemberParams } from "./data";

export async function getMembersAction(params: MemberGetParams = {}): Promise<Member[]> {
    const token = process.env.NEXT_ACCESS_TOKEN;
    if (!token) {
        throw new Error("Access token not found");
    }

    return await getMembers(token, params);
}

export async function createMemberAction(member: CreateMemberParams): Promise<boolean> {
    return await createMember(member);
}