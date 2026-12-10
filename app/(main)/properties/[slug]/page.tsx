import { MapPin } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { formatArea, formatPropertyType, toPersianNumber } from "@/lib/format";
import { getPropertyImageUrl } from "@/lib/storage";
import { getPropertyBySlug, getSimilarProperties } from "@/services/properties";

import { Badge } from "@/components/ui/badge";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Shell from "@/components/ui/shell";

import AgentListing from "@/components/property/detail/agent-contact/agent-listing";
import NeighborhoodOverview from "@/components/property/detail/neighborhood-overview/neighborhood-overview";
import PropertyDescription from "@/components/property/detail/property-description";
import PropertyDetail from "@/components/property/detail/property-detail";
import PropertyFeatures from "@/components/property/detail/property-features";
import PropertyGallery from "@/components/property/detail/property-gallery/property-gallery";
import PropertyOverview from "@/components/property/detail/property-overview";
import PropertyReference from "@/components/property/detail/property-reference";
import SharePropertyButton from "@/components/property/detail/share-property-button";
import SimilarProperties from "@/components/property/detail/similar-properties";
import ViewingAppointmentForm from "@/components/property/detail/viewing-appointment-form";
import { getFavoriteIds } from "@/services/favorites";
import FavoriteButton from "@/components/property/favourite-button";

type Props = {
    params: Promise<{ slug: string }>;
};

export const generateMetadata = async ({
    params,
}: Props): Promise<Metadata> => {
    // Resolve the property slug from the route parameters
    const { slug } = await params;
    const property = await getPropertyBySlug(decodeURIComponent(slug));

    // Return no-index metadata when the property does not exist
    if (!property) {
        return {
            title: "ملک مورد نظر پیدا نشد",
            description: "ملک مورد نظر شما در دسترس نیست.",
            robots: {
                index: false,
                follow: false,
            },
        };
    }

    // Build the page title using the property title and listing type
    const listing = property.listing_type === "sale" ? "فروش" : "اجاره";
    const title = `${property.title} | ${listing}`;

    // Generate a descriptive SEO summary using available property details
    const description = [
        property.listing_type === "sale" ? "خرید" : "اجاره",
        formatPropertyType(property.property_type),
        property.neighborhoods?.name_fa
            ? `در ${property.neighborhoods.name_fa}`
            : null,
        property.area_sqm ? formatArea(property.area_sqm) : null,
        property.bedrooms
            ? `${toPersianNumber(property.bedrooms)} اتاق خواب`
            : null,
        "با مشاهده قیمت، تصاویر و امکانات ملک.",
    ]
        .filter(Boolean)
        .join(" ");

    // Use the designated cover image, or fall back to the first gallery image
    const cover =
        property.property_images.find((img) => img.is_cover) ??
        property.property_images[0];

    // Prepare the cover image for Open Graph and Twitter metadata
    const images = cover
        ? [
              {
                  url: getPropertyImageUrl(cover.storage_path),
                  alt: cover.alt_text ?? property.title,
              },
          ]
        : undefined;

    // Build the canonical property URL
    const url = `/properties/${slug}`;

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            title,
            description,
            url,
            siteName: "کاشانه",
            locale: "fa_IR",
            type: "website",
            images,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: images?.map((i) => i.url),
        },
    };
};

const PropertyDetailPage = async ({ params }: Props) => {
    // Resolve the property slug and fetch its details
    const { slug } = await params;
    const property = await getPropertyBySlug(decodeURIComponent(slug));

    // Show the not-found page when the requested property does not exist
    if (!property) notFound();

    // Fetch similar listings based on the current property
    const [similarProperties, favoriteIds] = await Promise.all([
        getSimilarProperties(
            property.id,
            property.listing_type,
            property.property_type,
        ),
        getFavoriteIds(),
    ]);

    return (
        <Shell className="pb-24 pt-6 lg:pb-16 lg:pt-8">
            {/* Navigation breadcrumbs */}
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

                    {/* Include the neighborhood in the breadcrumb when available */}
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

            {/* Property heading, listing badges, address, and price */}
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
                        <p className="mt-2.5 flex items-start gap-1.5 text-sm text-muted-foreground">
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

                    {/* Property actions */}
                    <div className="flex items-center gap-2">
                        <FavoriteButton
                            title={property.title}
                            propertyId={property.id}
                            isFavorite={favoriteIds.has(property.id)}
                            size="icon-lg"
                            variant="outline"
                            className="rounded-full"
                        />
                        <SharePropertyButton title={property.title} />
                    </div>
                </div>
            </div>

            {/* Property image gallery and full-screen lightbox */}
            <PropertyGallery gallery={property.property_images} />

            {/* Main property information and agent sidebar */}
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
                <div className="min-w-0">
                    {/* Basic property specifications */}
                    <PropertyOverview
                        bedrooms={property.bedrooms}
                        bathrooms={property.bathrooms}
                        area={property.area_sqm}
                        propertyType={property.property_type}
                    />

                    {/* Full property description */}
                    {property.description && (
                        <PropertyDescription
                            description={property.description}
                        />
                    )}

                    {/* Property amenities and features */}
                    <PropertyFeatures
                        property={{
                            has_elevator: property.has_elevator,
                            has_parking: property.has_parking,
                            has_storage: property.has_storage,
                        }}
                        features={property.property_features}
                    />

                    {/* Neighborhood information and nearby places */}
                    <NeighborhoodOverview
                        address={property.address}
                        lat={property.latitude}
                        lon={property.longitude}
                        nearbyPlaces={property.property_nearby_places}
                    />

                    {/* Additional property details */}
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

                {/* Sticky agent information and viewing appointment form */}
                <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
                    <AgentListing
                        agent={property.agent}
                        propertyId={property.id}
                    />
                    <ViewingAppointmentForm propertyId={property.id} />
                </aside>
            </div>

            {/* Show similar properties only when matching listings exist */}
            {similarProperties.length > 0 && (
                <SimilarProperties properties={similarProperties} />
            )}
        </Shell>
    );
};

export default PropertyDetailPage;
