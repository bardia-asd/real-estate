import { LogoutDialog } from "@/components/auth/logout-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { USER_MENU_LINKS } from "@/constants/navigation";
import { UserProfile } from "@/types/auth";
import { ChevronDown, SquareArrowRightEnter } from "lucide-react";
import Link from "next/link";

const UserMenu = async ({ profile }: { profile: UserProfile | null }) => {
    return profile ? (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    className="w-36 justify-between hidden md:inline-flex rounded-full"
                    size="lg"
                    variant="outline">
                    <span className="inline-flex items-center gap-1">
                        <Avatar size="sm">
                            <AvatarImage
                                src={profile.avatar_url ?? undefined}
                                alt={profile.name}
                            />
                            <AvatarFallback>
                                {profile.name.slice(0, 1)}
                            </AvatarFallback>
                        </Avatar>
                        <span className="truncate">{profile.name}</span>
                    </span>

                    <ChevronDown />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
                {USER_MENU_LINKS.map(({ title, href, icon: Icon }) => (
                    <DropdownMenuItem
                        key={href}
                        asChild
                        className="h-10 cursor-pointer">
                        <Link href={href}>
                            <Icon />
                            {title}
                        </Link>
                    </DropdownMenuItem>
                ))}

                <DropdownMenuSeparator />

                <LogoutDialog />
            </DropdownMenuContent>
        </DropdownMenu>
    ) : (
        <Button
            variant="outline"
            size="lg"
            asChild
            className="hidden md:inline-flex rounded-full">
            <Link href="/signin">
                <SquareArrowRightEnter className="rotate-180" />
                ورود | ثبت‌نام
            </Link>
        </Button>
    );
};

export default UserMenu;
