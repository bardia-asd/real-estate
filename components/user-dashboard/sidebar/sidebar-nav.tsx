"use client";

import { Button } from "@/components/ui/button";
import { USER_MENU_LINKS } from "@/constants/navigation";
import { useIsActive } from "@/hooks/use-is-active";
import Link from "next/link";

const SidebarNav = () => {
    const isActive = useIsActive();

    return (
        <nav aria-label="منوی داشبورد">
            <ul className="space-y-0.5">
                {USER_MENU_LINKS.map(({ href, title, icon: Icon, exact }) => {
                    const active = isActive(href, { exact });

                    return (
                        <li key={href}>
                            <Button
                                asChild
                                size="lg"
                                variant={active ? "default" : "ghost"}
                                className="w-full justify-start">
                                <Link
                                    href={href}
                                    aria-current={active ? "page" : undefined}>
                                    <Icon />
                                    {title}
                                </Link>
                            </Button>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
};

export default SidebarNav;
