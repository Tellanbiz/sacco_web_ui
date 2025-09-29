"use server"

import { getMembers, createMember } from "./member_service";
import { Member, MemberGetParams, CreateMemberParams } from "./data";

export async function getMembersAction(params: MemberGetParams = {}): Promise<Member[]> {
    return await getMembers( params);
}

export async function createMemberAction(member: CreateMemberParams): Promise<boolean> {
    return await createMember(member);
}