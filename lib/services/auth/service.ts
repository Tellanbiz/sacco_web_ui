import { clientV1 } from "@/lib/shared/client";
import { User } from "./data";

export async function signInWithEmail(formData: FormData) {
    const res = await clientV1.post("/auth/email", {
        email: formData.get("email"),
        password: formData.get("password"),
    });
    return res;
}

export async function getAccount(token: string): Promise<User> {
    const res = await clientV1.get<User>("/account/my", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.data;
}
