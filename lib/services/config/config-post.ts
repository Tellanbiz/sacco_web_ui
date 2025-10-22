"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { SubmitAdministratorRequest, SubmitUserRoleRequest, UserRoleParams } from "./models";
import { ResultShared } from "@/lib/shared/models";

export async function assignRole(params: UserRoleParams): Promise<ResultShared> {
    const res = await clientV1.post<ResultShared>(`/config/assign`, params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}`,
        },
    });
    return res.data;
}

export async function submitRole(params: SubmitUserRoleRequest): Promise<ResultShared> {
    const res = await clientV1.post<ResultShared>(`/config/role` , params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}` ,
        },
    });
    return res.data;
}

export async function submitAdministrator(params: SubmitAdministratorRequest): Promise<ResultShared> {
    const res = await clientV1.post<ResultShared>(`/config/admin` , params, {
        headers: {
            Authorization: `Bearer ${await getAccessToken()}` ,
        },
    });
    return res.data;
}