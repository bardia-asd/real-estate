export interface AgentProfile {
    agency_name: string | null;
    photo_url: string | null;
    contact_phone: string | null;
    contact_email: string | null;
    is_verified: boolean;
}

export interface Agent {
    id: string;
    name: string;
    agent_profiles: AgentProfile | null;
    avatar_url?: string | null;
}
