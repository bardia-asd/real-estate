import { Property, PropertyImage } from "./properties";

export type InquiryStatus = "new" | "contacted" | "closed";

export interface InquiryProperty extends Pick<Property, "title" | "slug"> {
    neighborhoods: { name_fa: string } | null;
    property_images: Pick<
        PropertyImage,
        "storage_path" | "alt_text" | "is_cover"
    >[];
}

export interface InquiryAgent {
    name: string;
    avatar_url: string | null;
}

export interface Inquiry {
    id: string;
    status: InquiryStatus;
    name: string;
    message: string;
    updated_at: Date;
    property: InquiryProperty;
    agent: InquiryAgent;
}

export interface InquiriesStats {
    total: number;
    newCount: number;
    contactedCount: number;
    closedCount: number;
}
