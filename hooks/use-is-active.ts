"use client";

import { usePathname, useSearchParams } from "next/navigation";

export const useIsActive = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    return (href: string, { exact = false }: { exact?: boolean } = {}) => {
        const [path, query] = href.split("?");

        const pathMatches =
            exact || path === "/"
                ? pathname === path
                : pathname === path || pathname.startsWith(`${path}/`);

        if (!pathMatches) return false;

        const required = new URLSearchParams(query ?? "");

        return [...required].every(
            ([key, value]) => searchParams.get(key) === value,
        );
    };
};
