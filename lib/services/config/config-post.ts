"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { UserRoleParams } from "./models";
import { ResultShared } from "@/lib/shared/models";

export async function assignRole(params: UserRoleParams): Promise<ResultShared> {
    const res = await clientV1.post<ResultShared>(`/config/role`, params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}
