import { createClient } from "@/lib/supabase/server";
import { UserProfile } from "@/types/auth";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";

export const getUser = cache(async () => {
    await connection();

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {
        data: { user },
    } = await supabase.auth.getUser();

    return user;
});

export const getProfile = cache(async (): Promise<UserProfile | null> => {
    const user = await getUser();

    if (!user) return null;

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase
        .from("profiles")
        .select("id, name, avatar_url, email, phone")
        .eq("id", user.id)
        .maybeSingle();

    if (error) {
        console.error("[getProfile]", error);
        throw new Error("Failed to fetch user profile.");
    }

    return data;
});
