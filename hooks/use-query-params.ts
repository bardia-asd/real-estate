"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const useQueryParams = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    // Get the first value associated with a query parameter
    const get = (key: string) => searchParams.get(key);

    // Get all values associated with a query parameter
    const getAll = (key: string) => searchParams.getAll(key);

    const setMany = (
        values: Record<string, string | string[] | undefined>,
        options?: { path?: string; reset?: boolean },
    ) => {
        // Start with existing parameters, or an empty query string when resetting
        const params = new URLSearchParams(
            options?.reset ? undefined : searchParams.toString(),
        );

        // Update each provided parameter while preserving multiple values
        Object.entries(values).forEach(([key, value]) => {
            params.delete(key);

            if (Array.isArray(value)) {
                value.forEach((item) => params.append(key, item));
            } else if (value) {
                params.set(key, value);
            }
        });

        // Reset pagination whenever filters change
        params.delete("page");

        // Navigate to the updated URL
        router.push(`${options?.path ?? pathname}?${params.toString()}`);
    };

    // Update a single query parameter
    const set = (key: string, value?: string) => setMany({ [key]: value });

    return { set, get, setMany, getAll, searchParams };
};
