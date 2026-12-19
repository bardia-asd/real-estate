import "server-only";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { cache } from "react";
import { InquiriesStats, Inquiry, InquiryStatus } from "@/types/inquiries";
import { connection } from "next/server";

export const getMyInquiries = cache(
    async ({
        limit,
        status,
    }: {
        limit?: number;
        status?: InquiryStatus;
    } = {}): Promise<Inquiry[]> => {
        await connection();

        const cookieStore = await cookies();
        const supabase = createClient(cookieStore);

        let query = supabase
            .from("inquiries")
            .select(
                `id, status, name, message, updated_at, property:properties (title, slug, neighborhoods (name_fa), property_images (storage_path, alt_text, is_cover)), agent:profiles!inquiries_agent_id_fkey (name, avatar_url)`,
            )
            .order("created_at", { ascending: false });

        if (status) query = query.eq("status", status);
        if (limit !== undefined) query = query.limit(limit);

        const { data, error } = await query.overrideTypes<
            Inquiry[],
            { merge: false }
        >();

        if (error) {
            console.error("[getMyInquiries]", error);
            throw new Error("Failed to fetch inquiries", {
                cause: error,
            });
        }

        return data ?? [];
    },
);

export const getMyInquiriesStats = cache(async (): Promise<InquiriesStats> => {
    await connection();

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const statuses = ["new", "contacted", "closed"];

    const [total, ...counts] = await Promise.all([
        supabase.from("inquiries").select("*", { count: "exact", head: true }),

        ...statuses.map((status) =>
            supabase
                .from("inquiries")
                .select("*", { count: "exact", head: true })
                .eq("status", status),
        ),
    ]);

    if (total.error || counts.some(({ error }) => error)) {
        console.error("[getMyInquiriesStats]", {
            total: total.error,
            counts: counts.map(({ error }) => error),
        });

        throw new Error("Failed to fetch inquiry statistics");
    }

    return {
        total: total.count ?? 0,
        newCount: counts[0].count ?? 0,
        contactedCount: counts[1].count ?? 0,
        closedCount: counts[2].count ?? 0,
    };
});
