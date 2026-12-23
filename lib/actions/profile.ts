"use server";

import { getUser } from "@/services/auth";
import { profileSchema, ProfileValues } from "../validation/auth";
import { createClient } from "../supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

const EXTENSIONS: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

const MAX_SIZE = 2 * 1024 * 1024;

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

export const setAvatar = async (file: File | null) => {
    const user = await getUser();
    if (!user) return { error: "لطفاً دوباره وارد شوید." };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: profile } = await supabase
        .from("profiles")
        .select("avatar_url")
        .eq("id", user.id)
        .single();

    const bucket = supabase.storage.from("avatars");
    let path: string | null = null;
    let url: string | null = null;

    if (file) {
        path = `${user.id}/${crypto.randomUUID()}.${EXTENSIONS[file.type]}`;
        const { error } = await bucket.update(path, file);
        if (error) return { error: "آپلود تصویر ناموفق بود." };
        url = bucket.getPublicUrl(path).data.publicUrl;
    }

    const { error } = await supabase
        .from("profiles")
        .update({ avatar_url: url })
        .eq("id", user.id);

    if (error) {
        if (path) await bucket.remove([path]);
        return { error: "ذخیره تغییرات ناموفق بود." };
    }

    const oldPath = profile?.avatar_url?.split("/avatars/")[1];
    if (oldPath) await bucket.remove([oldPath]);

    revalidatePath("/", "layout");
    return { error: null };
};

export const uploadAvatar = async (formData: FormData) => {
    const file = formData.get("avatar");

    if (
        !(file instanceof File) ||
        !EXTENSIONS[file.type] ||
        file.size > MAX_SIZE
    ) {
        return { error: "فایل انتخاب‌شده معتبر نیست." };
    }
    return setAvatar(file);
};

export const deleteAvatar = async () => setAvatar(null);
