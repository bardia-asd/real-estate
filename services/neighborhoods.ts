import { Neighborhood } from "@/context/sell-data-context";
import { createPublicClient } from "@/lib/supabase/public";
import { cacheLife, cacheTag } from "next/cache";

export const getNeighborhoods = async (): Promise<Neighborhood[]> => {
    "use cache";
    cacheLife("days");
    cacheTag("neighborhoods");

    const supabase = createPublicClient();

    const { data, error } = await supabase
        .from("neighborhoods")
        .select("id, name_fa")
        .order("name_fa");

    if (error) {
        console.error("[getNeighborhoods]", error);
        throw new Error("Failed to fetch neighborhoods", {
            cause: error,
        });
    }

    return data ?? [];
};
