"use server";

import { createClient } from "@/lib/supabase/server";
import { InquiryFormValues, inquirySchema } from "@/lib/validation/inquery";
import { getUser } from "@/services/auth";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export const sendInquiry = async (formData: InquiryFormValues) => {
    const parsed = inquirySchema.safeParse(formData);
    if (!parsed.success) return { error: "اطلاعات واردشده معتبر نیست." };

    const user = await getUser();
    if (!user) return { error: "unauthenticated" };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { name, phone, message, email, propertyId } = parsed.data;

    const { data: property } = await supabase
        .from("properties")
        .select("id, agent_id")
        .eq("id", propertyId)
        .maybeSingle();

    if (!property) return { error: "این ملک پیدا نشد." };
    if (property.agent_id === user.id) {
        return { error: "نمی‌توانید برای ملک خودتان وقت بگیرید." };
    }

    const { data: existing } = await supabase
        .from("inquiries")
        .select("id")
        .eq("property_id", propertyId)
        .eq("user_id", user.id)
        .gte(
            "created_at",
            new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        )
        .limit(1)
        .maybeSingle();

    if (existing)
        return { error: "شما اخیراً برای این ملک درخواست ثبت کرده‌اید." };

    const { error } = await supabase.from("inquiries").insert({
        property_id: property.id,
        agent_id: property.agent_id,
        user_id: user.id,
        name,
        phone,
        email,
        message,
    });

    if (error) {
        console.error("[sendInquiry]", error);
        return { error: "ارسال پیام انجام نشد. دوباره تلاش کنید." };
    }

    revalidatePath("/dashboard/inquiries");
    return { success: true };
};
