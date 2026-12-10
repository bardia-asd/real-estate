"use server";

import { createClient } from "@/lib/supabase/server";
import {
    SigninValues,
    SignupValues,
    signinSchema,
    signupSchema,
} from "@/lib/validation/auth";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const signin = async (formData: SigninValues) => {
    const parsed = signinSchema.safeParse(formData);
    if (!parsed.success) return { error: "Invalid input" };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
    });

    if (error) {
        if (error.code === "invalid_credentials") {
            return { error: "ایمیل یا رمز عبور اشتباه است." };
        }

        return { error: "ورود انجام نشد. دوباره تلاش کنید." };
    }

    revalidatePath("/", "layout");
    return { success: true };
};

export const signup = async (formData: SignupValues) => {
    const parsed = signupSchema.safeParse(formData);
    if (!parsed.success) return { error: "Invalid input" };

    const { email, password, name } = parsed.data;

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: { name },
        },
    });

    if (error) {
        if (error.code === "user_already_exists") {
            return { error: "این ایمیل قبلاً ثبت شده است." };
        }
        return { error: "ثبت‌نام انجام نشد. دوباره تلاش کنید." };
    }

    revalidatePath("/", "layout");
    return { success: true };
};

export const logout = async () => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error("[logout]", error);

        throw new Error("Failed to sign out", {
            cause: error,
        });
    }

    revalidatePath("/", "layout");
    redirect("/");
};
