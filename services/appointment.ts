import { createClient } from "@/lib/supabase/server";
import { Appointment, AppointmentStatus } from "@/types/appointment";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { cache } from "react";

export const getMyAppointments = cache(
    async (status?: AppointmentStatus): Promise<Appointment[]> => {
        await connection();

        const cookieStore = await cookies();
        const supabase = createClient(cookieStore);

        let query = supabase
            .from("viewing_requests")
            .select(
                `id, name, phone, email, scheduled_at, status, property:properties ( title, address, price, listing_type, slug, property_images ( storage_path, alt_text, is_cover ) ), agent:profiles!viewing_requests_agent_id_fkey (name, email, phone, avatar_url,agent_profiles ( agency_name ))`,
            )
            .order("created_at", { ascending: false });

        if (status) query = query.eq("status", status);

        const { data, error } = await query.overrideTypes<
            Appointment[],
            { merge: false }
        >();

        if (error) {
            console.error("[getMyAppointment]", error);
            throw new Error("Failed to fetch appointment", {
                cause: error,
            });
        }

        return data ?? [];
    },
);
