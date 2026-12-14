import "server-only";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { cache } from "react";
import { connection } from "next/server";
import { PROPERTY_SUMMARY_SELECT } from "./properties";
import { PropertySummary } from "@/types/properties";

export const getFavoriteIds = cache(async (): Promise<Set<string>> => {
    await connection();

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data } = await supabase.from("favorites").select("property_id");

    return new Set(data?.map((f) => f.property_id));
});

export const getFavoriteProperties = cache(
    async (limit?: number): Promise<PropertySummary[]> => {
        await connection();

        const cookieStore = await cookies();
        const supabase = createClient(cookieStore);

        let query = supabase
            .from("favorites")
            .select(`property:properties ( ${PROPERTY_SUMMARY_SELECT} )`)
            .order("created_at", { ascending: false });

        if (limit != undefined) query = query.limit(limit);

        query = query.order("created_at", { ascending: false });

        const { data, error } = await query;

        if (error) {
            console.error("[getFavoriteProperties]", error);
            throw new Error("Failed to fetch favorite properties", {
                cause: error,
            });
        }

        return (data ?? []).flatMap((row) =>
            row.property ? row.property : [],
        );
    },
);
