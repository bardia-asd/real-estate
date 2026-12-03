const SUPABASE_STORAGE_URL = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public`;

export const getPropertyImageUrl = (path: string) =>
    `${SUPABASE_STORAGE_URL}/property-images/${path}`;

export const getAgentImageUrl = (path?: string | null) => {
    if (!path) return "/avatar_man.webp";

    return `${SUPABASE_STORAGE_URL}/agent-images/${path}`;
};
