"use server"

import { clientV1, getAccessToken } from "@/lib/shared/client";
import { User } from "./data";
import { cache } from "react";

export async function signInWithEmail(formData: FormData) {
    const res = await clientV1.post("/auth/email", {
        email: formData.get("email"),
        password: formData.get("password"),
    });
    return res;
}

export const getAccount = cache(async (): Promise<User | null> => {
    try {
        const res = await clientV1.get<User>("/account/my", {
            headers: {
                Authorization: `Bearer ${await getAccessToken()}`,
            },
        });

        if (res.status === 200) {
            return res.data;
        }

        return null;
    } catch (error) {
        return null;
    }
});
