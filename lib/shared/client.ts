import axios from "axios";
import { cookies } from "next/headers";

export const clientV1 = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api/v1`,
    withCredentials: true,
});

export function clientError(error: any): string {
    if (error.response) {
        return error.response.data?.error ?? "Validation or server error";
    } else if (error.request) {
        return "No response from server";
    }

    return "Unexpected error occurred";

}

export async function getAccessToken() {
     const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    return token?? process.env.NEXT_ACCESS_TOKEN;
}