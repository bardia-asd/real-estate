import { PropertyQuery } from "@/lib/properties/parse-query";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import { Amenity, Property, PropertySummary } from "@/types/properties";
import { cacheLife } from "next/cache";
import { cookies } from "next/headers";
import { cache } from "react";

const PROPERTY_SUMMARY_SELECT = `id, title, price, slug, listing_type, is_featured, address, bedrooms, bathrooms, area_sqm, property_type,property_images(storage_path, alt_text, is_cover)`;
const PROPERTY_SELECT = `
  *,
  neighborhoods (name_fa),
  property_images (id, storage_path, alt_text, is_cover),
  property_nearby_places (id, category, place_count, nearest_distance_m),
  property_features (
    feature:features (id, name_fa)
  ),
  agent:profiles!properties_agent_id_fkey (
    id,
    full_name,
    agent_profiles (
      agency_name,
      photo_url,
      contact_phone,
      contact_email,
      is_verified
    )
  )
`;
export const PAGE_SIZE = 6;

type GetPropertiesResult = {
    items: PropertySummary[];
    total: number;
};

const sanitizeSearch = (s: string) => s.replace(/[%_\\,()"*]/g, " ").trim();

export const getFeaturedProperties = async (): Promise<PropertySummary[]> => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_SUMMARY_SELECT)
        .eq("is_featured", true)
        .order("created_at", { ascending: false })
        .limit(4);

    if (error) {
        console.error("[getFeaturedProperties]", error);

        throw new Error("Failed to fetch featured properties", {
            cause: error,
        });
    }

    return data ?? [];
};

export const getAmenities = async (): Promise<Amenity[]> => {
    "use cache";
    cacheLife("hours");

    const supabase = createPublicClient();

    const { data, error } = await supabase
        .from("features")
        .select("id, slug, name_fa")
        .order("name_fa");

    if (error) {
        console.error("[getAmenities]", error);

        throw new Error("Failed to fetch amenities", {
            cause: error,
        });
    }

    return data ?? [];
};

export const getProperties = async (
    q: PropertyQuery,
): Promise<GetPropertiesResult> => {
    "use cache";
    cacheLife("hours");

    const supabase = createPublicClient();

    const term = q.location ? sanitizeSearch(q.location) : "";

    const select = term
        ? `${PROPERTY_SUMMARY_SELECT}, neighborhoods!inner(name_fa)`
        : `${PROPERTY_SUMMARY_SELECT}, neighborhoods(name_fa)`;

    let query = supabase.from("properties").select(select, { count: "exact" });

    if (term)
        query = query.or(`name_fa.ilike.*${term}*`, {
            referencedTable: "neighborhoods",
        });
    if (q.types) query = query.eq("property_type", q.types);
    if (q.listing) query = query.eq("listing_type", q.listing);
    if (q.minPrice) query = query.gte("price", q.minPrice);
    if (q.maxPrice) query = query.lte("price", q.maxPrice);
    if (q.beds) query = query.gte("bedrooms", q.beds);
    if (q.baths) query = query.gte("bathrooms", q.baths);
    if (q.minArea) query = query.gte("area_sqm", q.minArea);
    if (q.maxArea) query = query.lte("area_sqm", q.maxArea);

    switch (q.sort) {
        case "price_asc":
            query = query.order("price", { ascending: true });
            break;
        case "price_desc":
            query = query.order("price", { ascending: false });
            break;
        case "area_asc":
            query = query.order("area_sqm", { ascending: true });
            break;
        case "area_desc":
            query = query.order("area_sqm", { ascending: false });
            break;
        case "oldest":
            query = query.order("created_at", { ascending: true });
            break;
        default:
            query = query.order("created_at", { ascending: false });
    }

    query = query.order("id", { ascending: true });

    const from = (q.page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query = query.range(from, to);

    const { data, count, error } = await query;

    if (error?.code === "PGRST103") return { items: [], total: 0 };

    if (error) {
        const info = `${error.code} | ${error.message} | ${error.details} | ${error.hint}`;
        console.error(`[getProperties] ${info}`);

        throw new Error(`Failed to fetch properties: ${info}`, {
            cause: error,
        });
    }

    return {
        items: data ?? [],
        total: count ?? 0,
    };
};

export const getPropertyBySlug = cache(
    async (slug: string): Promise<Property | null> => {
        const cookieStore = await cookies();
        const supabase = createClient(cookieStore);

        const { data, error } = await supabase
            .from("properties")
            .select(PROPERTY_SELECT)
            .eq("slug", slug)
            .maybeSingle();

        if (error) throw new Error(error.message);
        return data;
    },
);

export const getSimilarProperties = async (
    property: Property,
): Promise<PropertySummary[]> => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data, error } = await supabase
        .from("properties")
        .select(PROPERTY_SUMMARY_SELECT)
        .eq("listing_type", property.listing_type)
        .eq("property_type", property.property_type)
        .neq("id", property.id)
        .order("created_at", { ascending: false })
        .limit(4);

    if (error) {
        console.error("[getSimilarProperties]", error);

        throw new Error("Failed to fetch similar properties", {
            cause: error,
        });
    }

    return data ?? [];
};
