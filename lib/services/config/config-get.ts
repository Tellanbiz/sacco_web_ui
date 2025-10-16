"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { AuditLog, UserRole } from "./models";
import { User } from "../auth/data";

export async function getAuditLogs(): Promise<AuditLog[]> {
    const res = await clientV1.get<AuditLog[]>(`/config/audit`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function getUserRoles(): Promise<UserRole[]> {
    const res = await clientV1.get<UserRole[]>(`/config/roles`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function getMyRole(): Promise<UserRole> {
    const res = await clientV1.get<UserRole>(`/config/role`, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}


export async function getAccounts(): Promise<User[]> {
    const res = await clientV1.get<User[]>("/accounts", {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}