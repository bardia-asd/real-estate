import { Suspense } from "react";

import PropertyFiltersSidebar from "@/components/property/property-filters/property-filters-sidebar";
import PropertyResults from "@/components/property/property-results";
import PropertySearchForm from "@/components/property/property-search-form";
import PropertyToolbar from "@/components/property/property-toolbar";
import SectionHeader from "@/components/section-header";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Shell from "@/components/ui/shell";
import PropertySearchFormSkeleton from "@/components/skeletons/property-search-form-skeleton";
import { PropertyGridSkeleton } from "@/components/skeletons/property-card-skeleton";

import { ParamValue } from "@/hooks/use-query-params";
import { getAmenities } from "@/services/properties";

const PropertiesPage = async ({
    searchParams,
}: {
    searchParams: Promise<ParamValue>;
}) => {
    // Fetch available amenities for the property filters
    const amenities = await getAmenities();

    return (
        <>
            {/* Page heading and breadcrumbs */}
            <div className="border-b bg-muted">
                <Shell className="py-8 lg:py-10">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/">خانه</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>املاک</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    {/* Main page title and description */}
                    <SectionHeader
                        as="h1"
                        title="ملک مناسب خودتان را پیدا کنید"
                        description="از میان هزاران آگهی معتبر، خانه، آپارتمان و ویلای مناسب خودتان را پیدا کنید. با فیلتر قیمت، متراژ و موقعیت، سریع‌تر به ملک دلخواه برسید"
                        className="mt-3"
                    />
                </Shell>
            </div>

            {/* Property search, filters, and results */}
            <section className="py-8 lg:py-10">
                <Shell>
                    {/* Show a skeleton while the search form is loading */}
                    <Suspense fallback={<PropertySearchFormSkeleton />}>
                        <PropertySearchForm />
                    </Suspense>

                    {/* Sidebar filters and main results area */}
                    <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
                        {/* Property filters sidebar */}
                        <Suspense fallback={null}>
                            <PropertyFiltersSidebar amenities={amenities} />
                        </Suspense>

                        <div className="min-w-0">
                            {/* Sorting and display mode controls */}
                            <Suspense fallback={null}>
                                <PropertyToolbar amenities={amenities} />
                            </Suspense>

                            {/* Fetch and display properties based on URL parameters */}
                            <Suspense
                                fallback={
                                    <PropertyGridSkeleton
                                        count={6}
                                        columns={3}
                                        className="mt-10 lg:mt-12"
                                    />
                                }>
                                <PropertyResults searchParams={searchParams} />
                            </Suspense>
                        </div>
                    </div>
                </Shell>
            </section>
        </>
    );
};

export default PropertiesPage;
