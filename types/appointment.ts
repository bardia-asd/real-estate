import { Agent, AgentProfile } from "./agent";
import { Property, PropertyImage } from "./properties";

export type AppointmentStatus =
    | "pending"
    | "confirmed"
    | "cancelled"
    | "completed";

export type AppointmentProperty = Pick<
    Property,
    "title" | "address" | "price" | "listing_type" | "slug"
> & {
    property_images: Pick<
        PropertyImage,
        "storage_path" | "alt_text" | "is_cover"
    >[];
};

export type AppointmentAgent = Pick<Agent, "name" | "avatar_url"> & {
    email: string | null;
    phone: string | null;
    agent_profiles: Pick<AgentProfile, "agency_name"> | null;
};

export interface Appointment {
    id: string;
    name: string;
    phone: string;
    email: string | null;
    scheduled_at: string;
    status: AppointmentStatus;

    property: AppointmentProperty;
    agent: AppointmentAgent | null;
}
