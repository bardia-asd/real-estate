"use server";

import { createClient } from "@/lib/supabase/server";
import {
    apointmentSchema,
    AppointmentFormValues,
    RescheduleFormValues,
    rescheduleSchema,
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

export const rescheduleAppointment = async (formData: RescheduleFormValues) => {
    const parsed = rescheduleSchema.safeParse(formData);
    if (!parsed.success) return { error: "اطلاعات واردشده معتبر نیست." };

    const user = await getUser();
    if (!user) return { error: "unauthenticated" };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { appointmentId, date, time } = parsed.data;

    const { data: appointment, error: fetchError } = await supabase
        .from("viewing_requests")
        .select("id, user_id, property_id, status, scheduled_at")
        .eq("id", appointmentId)
        .eq("user_id", user.id)
        .single();

    if (fetchError || !appointment) {
        return { error: "درخواست بازدید پیدا نشد" };
    }

    if (
        appointment.status === "cancelled" ||
        appointment.status === "completed"
    ) {
        return { error: "این درخواست قابل تغییر نیست" };
    }

    const scheduledAt = new Date(`${date}T${time}`).toISOString();

    if (scheduledAt === new Date(appointment.scheduled_at).toISOString()) {
        return { error: "زمان جدید با زمان فعلی یکسان است" };
    }

    const { error: updateError } = await supabase
        .from("viewing_requests")
        .update({ scheduled_at: scheduledAt })
        .eq("id", appointmentId)
        .eq("user_id", user.id)
        .select("id");

    if (updateError) return { error: "تغییر زمان انجام نشد. دوباره تلاش کنید" };

    revalidatePath("/dashboard/appointments");
    return { success: true };
};

export const cancelAppointment = async (appointmentId: string) => {
    if (!appointmentId) return { error: "اطلاعات واردشده معتبر نیست." };

    const user = await getUser();
    if (!user) return { error: "unauthenticated" };

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: appointment, error: fetchError } = await supabase
        .from("viewing_requests")
        .select("id, status")
        .eq("id", appointmentId)
        .eq("user_id", user.id)
        .single();

    if (fetchError || !appointment) {
        return { error: "درخواست بازدید پیدا نشد" };
    }

    if (appointment.status === "cancelled") {
        return { error: "این درخواست قبلاً لغو شده است" };
    }

    if (appointment.status === "completed") {
        return { error: "بازدید انجام شده و قابل لغو نیست" };
    }

    const { error: updateError } = await supabase
        .from("viewing_requests")
        .update({ status: "cancelled" })
        .eq("id", appointmentId)
        .eq("user_id", user.id);

    if (updateError)
        return { error: "لغو درخواست انجام نشد. دوباره تلاش کنید" };

    revalidatePath("/dashboard/appointments");
    return { success: true };
};
