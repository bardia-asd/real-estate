"use server";

import { createClient } from "@/lib/supabase/server";
import {
    apointmentSchema,
    AppointmentFormValues,
} from "@/lib/validation/appointment";
import { getUser } from "@/services/auth";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export const bookAppointment = async (formData: AppointmentFormValues) => {
    const parsed = apointmentSchema.safeParse(formData);
    if (!parsed.success) return { error: "اطلاعات واردشده معتبر نیست." };

    const user = await getUser();
    if (!user) return { error: "unauthenticated" };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { propertyId, date, time, name, phone, email } = parsed.data;
    const scheduledAt = new Date(`${date}T${time}`).toISOString();

    const { data: property } = await supabase
        .from("properties")
        .select("id, agent_id")
        .eq("id", propertyId)
        .maybeSingle();

    if (!property) return { error: "این ملک پیدا نشد." };
    if (property.agent_id === user.id)
        return { error: "نمی‌توانید برای ملک خودتان وقت بگیرید." };

    const { data: existing } = await supabase
        .from("viewing_requests")
        .select("id")
        .eq("property_id", property.id)
        .eq("user_id", user.id)
        .in("status", ["pending", "confirmed"])
        .limit(1)
        .maybeSingle();

    if (existing) return { error: "شما برای این ملک وقت بازدید فعال دارید." };

    const { error } = await supabase.from("viewing_requests").insert({
        property_id: property.id,
        agent_id: property.agent_id,
        user_id: user.id,
        name,
        phone,
        email,
        scheduled_at: scheduledAt,
    });

    if (error) {
        console.error("[bookAppointment]", error);
        return { error: "ثبت وقت انجام نشد. دوباره تلاش کنید." };
    }

    revalidatePath("/dashboard/appointments");
    return { success: true };
};
