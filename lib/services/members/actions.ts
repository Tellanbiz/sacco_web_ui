"use server"

import { getMembers } from "./get";
import { Member, MemberGetParams, CreateMemberParams } from "./data";
import { createMember, updateMember } from "./post";

export async function getMembersAction(params: MemberGetParams = {}): Promise<Member[]> {
    return await getMembers( params);
}

export async function createMemberAction(member: CreateMemberParams): Promise<boolean> {
    return await createMember(member);
}

export async function updateMemberAction(memberId: number, member: CreateMemberParams): Promise<boolean> {
    return await updateMember(memberId, member);
}