"use server";

import { createClient } from "@/lib/supabase/server";
import {
    ChangePasswordValues,
    ProfileValues,
    SigninValues,
    SignupValues,
    changePasswordSchema,
    profileSchema,
    signinSchema,
    signupSchema,
} from "@/lib/validation/auth";
import { getUser } from "@/services/auth";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAdminClient } from "../supabase/admin";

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

export const updateProfile = async (formData: ProfileValues) => {
    const parsed = profileSchema.safeParse(formData);
    if (!parsed.success) return { error: "Invalid input" };

    const { email, phone, name } = parsed.data;

    const user = await getUser();
    if (!user) return { error: "لطفاً دوباره وارد شوید." };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = await supabase
        .from("profiles")
        .update({ name, phone: phone || null })
        .eq("id", user.id);

    if (error) {
        console.error("[updateProfile]", error);
        return { error: "ذخیره اطلاعات انجام نشد." };
    }

    if (email !== user.email) {
        const { error: emailError } = await supabase.auth.updateUser({ email });
        if (emailError) return { error: "تغییر ایمیل انجام نشد." };
    }

    revalidatePath("/dashboard", "layout");
    return { success: true };
};

export const changePassword = async (formData: ChangePasswordValues) => {
    const parsed = changePasswordSchema.safeParse(formData);
    if (!parsed.success) return { error: "Invalid input" };

    const { currentPassword, newPassword } = parsed.data;

    const user = await getUser();
    if (!user?.email) return { error: "لطفاً دوباره وارد شوید." };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
    });

    if (verifyError) {
        return {
            error:
                verifyError.code === "invalid_credentials"
                    ? "رمز عبور فعلی اشتباه است."
                    : "بررسی رمز عبور انجام نشد. دوباره تلاش کنید.",
        };
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword });

    if (error) {
        console.error("[changePassword]", error);
        return { error: "تغییر رمز عبور انجام نشد." };
    }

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

export const deleteAccount = async () => {
    const user = await getUser();
    if (!user) return { error: "لطفاً دوباره وارد شوید." };

    const { error } = await createAdminClient().auth.admin.deleteUser(user.id);
    if (error) {
        console.error("[deleteAccount]", error);
        return { error: "حذف حساب انجام نشد." };
    }

    const supabase = createClient(await cookies());
    await supabase.auth.signOut({ scope: "local" });
    redirect("/");
};
