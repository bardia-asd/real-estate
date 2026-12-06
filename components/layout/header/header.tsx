import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

import NavLinks from "../nav-links";
import MobileMenu from "./mobile-menu";
import { Button } from "../../ui/button";
import Shell from "../../ui/shell";
import UserMenu from "./user-menu";
import { getProfile } from "@/services/auth";
import { Suspense } from "react";
import HeaderUserSkeleton from "@/components/skeletons/header-user-skeleton";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 h-18 border-b bg-background backdrop-blur-xl">
            <Shell className="flex h-full items-center justify-between">
                <Link href="/" aria-label="کاشانه، صفحه اصلی">
                    {/* Mobile logo */}
                    <Image
                        src="/logo-mark.svg"
                        alt="نشان وب‌سایت املاک"
                        width={36}
                        height={36}
                        className="size-9 md:hidden"
                        priority
                    />

                    {/* Desktop logo */}
                    <Image
                        src="/logo.svg"
                        alt="لوگوی وب‌سایت املاک"
                        width={160}
                        height={40}
                        className="hidden h-10 w-auto md:block"
                        priority
                    />
                </Link>

                <NavLinks />

                <div className="flex items-center gap-2">
                    {/* Create listing: desktop only */}
                    <Button
                        size="lg"
                        asChild
                        className="hidden md:inline-flex px-3.5 rounded-full">
                        <Link href="/sell">
                            <Plus />
                            <span>ثبت آگهی</span>
                        </Link>
                    </Button>

                    <Suspense fallback={<HeaderUserSkeleton />}>
                        <HeaderUser />
                    </Suspense>
                </div>
            </Shell>
        </header>
    );
};

const HeaderUser = async () => {
    const profile = await getProfile();

    return (
        <>
            <UserMenu profile={profile} />
            <MobileMenu isAuthenticated={!!profile} />
        </>
    );
};

export default Header;
