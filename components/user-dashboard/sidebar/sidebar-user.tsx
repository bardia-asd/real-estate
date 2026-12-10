import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getProfile } from "@/services/auth";

const SidebarUser = async () => {
    const profile = await getProfile();

    if (!profile) return null;

    return (
        <div className="flex items-center gap-3 p-1.5">
            <Avatar>
                <AvatarImage
                    src={profile.avatar_url ?? undefined}
                    alt={profile.name}
                />
                <AvatarFallback>{profile.name.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
                <p className="truncate text-sm font-medium">{profile.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                    {profile.email}
                </p>
            </div>
        </div>
    );
};

export default SidebarUser;
