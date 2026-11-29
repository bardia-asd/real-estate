import { Suspense } from "react";
import PropertySearchForm from "@/components/property/property-search-form";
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
import PropertyFiltersSidebar from "@/components/property/property-filters/property-filters-sidebar";
import { getAmenities } from "@/services/properties";

const PropertiesPage = async () => {
    const amenities = await getAmenities();

    return (
        <>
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
                    <SectionHeader
                        as="h1"
                        title="ملک مناسب خودتان را پیدا کنید"
                        description="از میان هزاران آگهی معتبر، خانه، آپارتمان و ویلای مناسب خودتان را پیدا کنید. با فیلتر قیمت، متراژ و موقعیت، سریع‌تر به ملک دلخواه برسید"
                        className="mt-3"
                    />
                </Shell>
            </div>

            <section className="py-8 lg:py-10">
                <Shell>
                    <Suspense fallback={<PropertySearchFormSkeleton />}>
                        <PropertySearchForm />
                    </Suspense>

                    <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
                        <Suspense fallback={null}>
                            <PropertyFiltersSidebar amenities={amenities} />
                        </Suspense>
                    </div>
                </Shell>
            </section>
        </>
    );
};

export default PropertiesPage;
