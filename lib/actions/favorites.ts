"use server";

import { cookies } from "next/headers";
import { getUser } from "@/services/auth";
import { createClient } from "../supabase/server";
import { revalidatePath } from "next/cache";

export const setFavorite = async (
    propertyId: string,
    shouldFavorite: boolean,
) => {
    const user = await getUser();
    if (!user) return { error: "unauthenticated" };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { error } = shouldFavorite
        ? await supabase.from("favorites").upsert(
              {
                  property_id: propertyId,
                  user_id: user.id,
              },
              {
                  onConflict: "property_id, user_id",
                  ignoreDuplicates: true,
              },
          )
        : await supabase
              .from("favorites")
              .delete()
              .eq("property_id", propertyId)
              .eq("user_id", user.id);

    if (error)
        return {
            error: shouldFavorite
                ? "ذخیره ملک با خطا مواجه شد. لطفاً دوباره تلاش کنید."
                : "حذف ملک از ذخیره‌شده‌ها با خطا مواجه شد. لطفاً دوباره تلاش کنید.",
        };

    revalidatePath("/");
    revalidatePath("/properties", "layout");
    revalidatePath("/dashboard", "layout");
    return { success: true };
};
