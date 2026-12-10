import "server-only";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { cache } from "react";
import { Inquiry } from "@/types/inquiries";

export const getMyInquiries = cache(
    async (limit?: number): Promise<Inquiry[]> => {
        const cookieStore = await cookies();
        const supabase = createClient(cookieStore);

        let query = supabase
            .from("inquiries")
            .select(
                ` id, status, name, message, updated_at, property:properties ( title, slug, neighborhoods (name_fa), property_images ( storage_path, alt_text, is_cover ) ), agent:profiles!inquiries_agent_id_fkey ( name, avatar_url )`,
            )
            .order("created_at", { ascending: false });

        if (limit != undefined) query = query.limit(limit);

        const { data, error } = await query.returns<Inquiry[]>();

        if (error) {
            console.error("[getMyInquiries]", error);
            throw new Error("Failed to fetch inquiries", {
                cause: error,
            });
        }

        return data ?? [];
    },
);
