"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export type ParamValue = Record<string, string | string[] | undefined | null>;

interface SetOptions {
    path?: string;
    reset?: boolean;
    resetPage?: boolean;
    history?: "push" | "replace";
    scroll?: boolean;
}

export const useQueryParams = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    // Get the first value associated with a query parameter
    const get = (key: string) => searchParams.get(key);

    // Get all values associated with a query parameter
    const getAll = (key: string) => searchParams.getAll(key);

    const setMany = (values: ParamValue, options: SetOptions = {}) => {
        // Resolve navigation options with their default values
        const {
            path = pathname,
            reset = false,
            resetPage = true,
            history = "push",
            scroll = false,
        } = options;

        // Start with existing parameters or an empty query string when resetting
        const params = new URLSearchParams(
            reset ? undefined : searchParams.toString(),
        );

        // Update the provided parameters, supporting multiple values for the same key
        Object.entries(values).forEach(([key, value]) => {
            params.delete(key);

            if (Array.isArray(value)) {
                value.forEach((item) => params.append(key, item));
            } else if (value) {
                params.set(key, value);
            }
        });

        // Reset pagination when filters change unless page is explicitly provided
        if (resetPage && !("page" in values)) params.delete("page");

        // Build the URL without a trailing question mark when no parameters remain
        const qs = params.toString();

        // Navigate using the selected history method and scroll behavior
        router[history](qs ? `${path}?${qs}` : path, { scroll });
    };

    // Update a single query parameter
    const set = (key: string, value?: string | null, options?: SetOptions) =>
        setMany({ [key]: value }, options);

    return { set, get, setMany, getAll, searchParams };
};
