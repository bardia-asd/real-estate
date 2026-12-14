import { PROPERTY_SORT_OPTIONS, PROPERTY_TYPES } from "@/constants/properties";
import { ParamValue } from "@/hooks/use-query-params";
import z from "zod";

export const SORT_VALUE = PROPERTY_SORT_OPTIONS.map((opt) => opt.value);
export const TYPE_VALUE = PROPERTY_TYPES.map((type) => type.value);

const num = z.coerce.number().positive().optional().catch(undefined);

const querySchema = z.object({
    listing: z.enum(["rent", "sale"]).optional().catch(undefined),
    location: z.string().trim().optional().catch(undefined),
    types: z.enum(TYPE_VALUE).optional().catch(undefined),
    minPrice: num,
    maxPrice: num,
    beds: num,
    baths: num,
    minArea: num,
    maxArea: num,
    amenities: z
        .union([z.string(), z.array(z.string())])
        .transform((v) => [v].flat().filter(Boolean).slice(0, 20))
        .catch([]),

    sort: z.enum(SORT_VALUE).catch("newest"),
    view: z.enum(["grid", "list"]).catch("grid"),
    page: z.coerce.number().min(1).max(1000).catch(1),
});

export type PropertyQuery = z.infer<typeof querySchema>;

export const parsePropertyQuery = (params: ParamValue): PropertyQuery =>
    querySchema.parse(params);
