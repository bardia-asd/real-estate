import { PAGE_SIZE } from "@/services/properties";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "../ui/pagination";
import { toPersianNumber } from "@/lib/format";
import { cn } from "cn";
import { ParamValue } from "@/hooks/use-query-params";

// Build a pagination URL while preserving the current search filters
const buildHref = (params: ParamValue, page: number) => {
    const sp = new URLSearchParams();

    // Preserve existing query parameters except the current page
    Object.entries(params).forEach(([key, value]) => {
        if (key === "page" || value == null) return;

        // Support both single values and arrays (e.g. multiple amenities)
        [value].flat().forEach((v) => sp.append(key, v));
    });

    // Only include the page parameter when navigating beyond the first page
    if (page > 1) sp.set("page", String(page));

    // Return the properties URL with its query string, if any
    const q = sp.toString();
    return q ? `/properties?${q}` : "/properties";
};

const PropertyPagination = ({
    total,
    page,
    params,
}: {
    total: number;
    page: number;
    params: ParamValue;
}) => {
    // Calculate the total number of pages based on the page size
    const totalPages = Math.ceil(total / PAGE_SIZE);

    return (
        <Pagination className="mt-10 pt-6 border-t">
            <PaginationContent>
                {/* Previous page navigation */}
                <PaginationItem>
                    <PaginationPrevious
                        href={buildHref(params, page - 1)}
                        size="lg"
                        aria-disabled={page === 1}
                        className={
                            page === 1 ? "pointer-events-none opacity-50" : ""
                        }
                    />
                </PaginationItem>

                {/* Render a link for each available page */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (p) => (
                        <PaginationItem key={p}>
                            <PaginationLink
                                href={buildHref(params, p)}
                                size="icon-lg"
                                isActive={p === page}
                                aria-label={`صفحه ${toPersianNumber(p)}`}
                                className={cn(
                                    p === page &&
                                        "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground",
                                )}>
                                {toPersianNumber(p)}
                            </PaginationLink>
                        </PaginationItem>
                    ),
                )}

                {/* Next page navigation */}
                <PaginationItem>
                    <PaginationNext
                        href={buildHref(params, page + 1)}
                        size="lg"
                        aria-disabled={page === totalPages}
                        className={
                            page === totalPages
                                ? "pointer-events-none opacity-50"
                                : ""
                        }
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
};

export default PropertyPagination;
