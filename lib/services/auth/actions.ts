"use server"

import { redirect, RedirectType } from "next/navigation";
import { cookies } from "next/headers";
import { signInWithEmail as signInService, getAccount } from "./service";
import { AuthResult, User } from "./data";

export async function signInWithEmailAction(formData: FormData) {
    try {
        console.log("Attempting to sign in with:", formData.get("email"));
        const res = await signInService(formData);
        console.log("API Response status:", res.status);
        console.log("API Response data:", res.data);

        if (res.status === 200) {
            const authResult: AuthResult = res.data as AuthResult;
            console.log("Auth result:", authResult);

            const cookieStore = await cookies();
            cookieStore.set("access_token", authResult.access_token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 60 * 60 * 24 * 7, // 7 days
                path: "/",
            });

            redirect(`/`, RedirectType.push);
        } else {
            console.log("Authentication failed with status:", res.status);
            const errorMessage = res.data?.error || "unable to authenticate";
            redirect(`/?error=${encodeURIComponent(errorMessage)}`, RedirectType.replace);
        }
    } catch (error: any) {
        console.error("Sign in error:", error);
        let errorMessage = "authentication failed";

        if (error.response?.data?.error) {
            errorMessage = error.response.data.error;
        } else if (error.message) {
            errorMessage = error.message;
        }

        redirect(`/?error=${encodeURIComponent(errorMessage)}`, RedirectType.replace);
    }
}

export async function signInWithEmailActionNoRedirect(formData: FormData): Promise<{ success: boolean; error?: string }> {
    try {
        console.log("Attempting to sign in with:", formData.get("email"));
        const res = await signInService(formData);
        console.log("API Response status:", res.status);
        console.log("API Response data:", res.data);

        if (res.status === 200) {
            const authResult: AuthResult = res.data as AuthResult;
            console.log("Auth result:", authResult);

            const cookieStore = await cookies();
            cookieStore.set("access_token", authResult.access_token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 60 * 60 * 24 * 7, // 7 days
                path: "/",
            });

            return { success: true };
        } else {
            console.log("Authentication failed with status:", res.status);
            const errorMessage = res.data?.error || "unable to authenticate";
            return { success: false, error: errorMessage };
        }
    } catch (error: any) {
        console.error("Sign in error:", error);
        let errorMessage = "authentication failed";

        if (error.response?.data?.error) {
            errorMessage = error.response.data.error;
        } else if (error.message) {
            errorMessage = error.message;
        }

        return { success: false, error: errorMessage };
    }
}

export async function signOutAction() {
    try {
        const cookieStore = await cookies();
        cookieStore.delete("access_token");
        redirect(`/login`, RedirectType.push);
    } catch (error) {
        console.error("Sign out error:", error);
        redirect(`/login`, RedirectType.push);
    }
}

export async function getCurrentUserAction(): Promise<User | null> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;

        if (!token) {
            return null;
        }

        const user = await getAccount(token);
        return user as User;
    } catch (error) {
        console.error("Get current user error:", error);
        return null;
    }
}

export async function checkAuthStatusAction(): Promise<boolean> {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("access_token")?.value;
        return !!token;
    } catch (error) {
        console.error("Check auth status error:", error);
        return false;
    }
}