export type ListingType = "sale" | "rent";

export type PropertyType =
    | "apartment"
    | "house"
    | "villa"
    | "townhouse"
    | "commercial"
    | "land";

export type PropertyStatus =
    | "draft"
    | "published"
    | "sold"
    | "rented"
    | "archived";

export type FurnishingStatus = "furnished" | "semi_furnished" | "unfurnished";

export type EnergyRating = "A" | "B" | "C" | "D" | "E" | "F" | "G";

export type NearbyPlaceCategory =
    | "schools"
    | "transport"
    | "supermarkets"
    | "hospitals"
    | "restaurants"
    | "parks";

export interface PropertyImage {
    id: string;
    storage_path: string;
    alt_text: string;
    is_cover: boolean;
}

export interface PropertyNearbyPlace {
    id: string;
    category: NearbyPlaceCategory;
    place_count: number;
    nearest_distance_m: number | null;
}

export interface Feature {
    id: string;
    name_fa: string;
}

export interface PropertyFeature {
    feature: Feature | null;
}

export interface Amenity {
    id: number;
    slug: string;
    name_fa: string;
}

export interface AgentProfile {
    agency_name: string | null;
    photo_url: string | null;
    contact_phone: string | null;
    contact_email: string | null;
    is_verified: boolean;
}

export interface Agent {
    id: string;
    full_name: string;
    agent_profiles: AgentProfile | null;
}

export interface Property {
    id: string;
    agent_id: string;
    neighborhood_id: string | null;

    // Basic info
    title: string;
    slug: string;
    description: string | null;
    reference_code: string | null;

    // Listing
    listing_type: ListingType;
    property_type: PropertyType;
    status: PropertyStatus;
    price: number;
    is_featured: boolean;

    // Specs
    bedrooms: number | null;
    bathrooms: number | null;
    area_sqm: number | null;
    floor: number | null;
    total_floors: number | null;
    year_built: number | null;
    heating_type: string | null;
    furnishing_status: FurnishingStatus | null;
    energy_rating: EnergyRating | null;

    // Facilities
    has_parking: boolean;
    has_elevator: boolean;
    has_storage: boolean;

    // Location
    address: string | null;
    latitude: number | null;
    longitude: number | null;

    // Timestamps
    published_at: string | null;
    created_at: string;
    updated_at: string;

    // Relations
    agent: Agent;
    property_images: PropertyImage[];
    neighborhoods: { name_fa: string } | null;
    property_nearby_places: PropertyNearbyPlace[];
    property_features: PropertyFeature[];
}

export type PropertySummary = Pick<
    Property,
    | "id"
    | "title"
    | "slug"
    | "price"
    | "is_featured"
    | "listing_type"
    | "property_type"
    | "address"
    | "bedrooms"
    | "bathrooms"
    | "area_sqm"
> & {
    property_images: Pick<
        PropertyImage,
        "storage_path" | "alt_text" | "is_cover"
    >[];
};
