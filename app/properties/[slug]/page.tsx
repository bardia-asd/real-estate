import AgentList from "@/components/property/detail/agent-contact/agent-list";
import NeighborhoodOverview from "@/components/property/detail/neighborhood-overview/neighborhood-overview";
import PropertyDescription from "@/components/property/detail/property-description";
import PropertyDetail from "@/components/property/detail/property-detail";
import PropertyFeatures from "@/components/property/detail/property-features";
import PropertyGallery from "@/components/property/detail/property-gallery/property-gallery";
import PropertyOverview from "@/components/property/detail/property-overview";
import PropertyReference from "@/components/property/detail/property-reference";
import SharePropertyButton from "@/components/property/detail/share-property-button";
import { Badge } from "@/components/ui/badge";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import Shell from "@/components/ui/shell";
import { toPersianNumber } from "@/lib/format";
import { getPropertyBySlug } from "@/services/properties";
import { Heart, MapPin } from "lucide-react";
import { notFound } from "next/navigation";

const PropertyDetailPage = async ({
    params,
}: {
    params: Promise<{ slug: string }>;
}) => {
    const { slug } = await params;
    const property = await getPropertyBySlug(decodeURIComponent(slug));

    if (!property) notFound();

    console.log(property);

    return (
        <Shell className="pb-24 pt-6 lg:pb-16 lg:pt-8">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">خانه</BreadcrumbLink>
                    </BreadcrumbItem>

                    <BreadcrumbSeparator />

                    <BreadcrumbItem>
                        <BreadcrumbLink href="/properties">
                            املاک
                        </BreadcrumbLink>
                    </BreadcrumbItem>

                    {property.neighborhoods?.name_fa && (
                        <>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbLink
                                    href={`/properties?location=${encodeURIComponent(property.neighborhoods.name_fa)}`}>
                                    {property.neighborhoods.name_fa}
                                </BreadcrumbLink>
                            </BreadcrumbItem>

                            <BreadcrumbSeparator />
                        </>
                    )}

                    <BreadcrumbItem>
                        <BreadcrumbPage>{property.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <div className="mt-5 flex flex-col gap-6 border-b pb-7 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                        <Badge className="h-6">
                            {property.listing_type === "sale"
                                ? "فروش"
                                : "اجاره"}
                        </Badge>
                        {property.is_featured ? (
                            <Badge className="h-6 bg-accent text-accent-foreground">
                                ملک ویژه
                            </Badge>
                        ) : (
                            <span />
                        )}
                        {property.reference_code && (
                            <PropertyReference
                                refrenceCode={property.reference_code}
                            />
                        )}
                    </div>
                    <h1 className="mt-3 text-2xl font-bold leading-[1.15] text-primary sm:text-3xl">
                        {property.title}
                    </h1>
                    {property.address && (
                        <p className="text-sm text-muted-foreground flex items-start mt-2.5 gap-1.5">
                            <MapPin aria-hidden size={14} />
                            {property.address}
                        </p>
                    )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-5 lg:flex-col lg:items-end lg:gap-4">
                    <p className="text-xl font-bold leading-none text-primary sm:text-2xl">
                        {toPersianNumber(property.price)}
                        <span className="mr-1 text-sm font-medium text-muted-foreground">
                            تومان
                            {property.listing_type === "rent" && " / ماهانه"}
                        </span>
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            size="icon-lg"
                            variant="outline"
                            className="rounded-full">
                            <Heart />
                        </Button>
                        <SharePropertyButton title={property.title} />
                    </div>
                </div>
            </div>

            <PropertyGallery gallery={property.property_images} />

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
                <div className="min-w-0">
                    <PropertyOverview
                        bedrooms={property.bedrooms}
                        bathrooms={property.bathrooms}
                        area={property.area_sqm}
                        propertyType={property.property_type}
                    />

                    {property.description && (
                        <PropertyDescription
                            description={property.description}
                        />
                    )}

                    <PropertyFeatures
                        property={{
                            has_elevator: property.has_elevator,
                            has_parking: property.has_parking,
                            has_storage: property.has_storage,
                        }}
                        features={property.property_features}
                    />

                    <NeighborhoodOverview
                        address={property.address}
                        lat={property.latitude}
                        lon={property.longitude}
                        nearbyPlaces={property.property_nearby_places}
                    />

                    <PropertyDetail
                        referenceCode={property.reference_code}
                        propertyType={property.property_type}
                        listingStatus={property.listing_type}
                        yearBuilt={property.year_built}
                        area={property.area_sqm}
                        floorNumber={property.floor}
                        heatingType={property.heating_type}
                        furnishingStatus={property.furnishing_status}
                        energyRating={property.energy_rating}
                    />
                </div>

                <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
                    <AgentList agent={property.agent} />
                </aside>
            </div>
        </Shell>
    );
};

export default PropertyDetailPage;
