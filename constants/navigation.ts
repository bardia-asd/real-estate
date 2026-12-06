import {
    CalendarDays,
    Heart,
    LayoutDashboard,
    LucideIcon,
    MessageSquare,
    Settings,
    UserRound,
} from "lucide-react";

export type UserMenuLink = {
    title: string;
    href: string;
    icon: LucideIcon;
};

export type NavLink = {
    title: string;
    href: string;
};

export type FooterLinkGroup = {
    title: string;
    links: NavLink[];
};

export const NAV_LINKS: NavLink[] = [
    { title: "خانه", href: "/" },
    { title: "خرید ملک", href: "/properties?listing=sale" },
    { title: "اجاره ملک", href: "/properties?listing=rent" },
    { title: "مشاورین املاک", href: "/agents" },
];

export const MOBILE_NAV_LINKS: NavLink[] = [
    ...NAV_LINKS,
    { title: "درباره ما", href: "/about" },
    { title: "تماس با ما", href: "/contact" },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
    {
        title: "کاوش",
        links: [...NAV_LINKS],
    },
    {
        title: "ابزارها",
        links: [
            { title: "محاسبه‌گر وام مسکن", href: "/mortgage-calculator" },
            { title: "مقایسه املاک", href: "/compare" },
            { title: "علاقه‌مندی‌ها", href: "/favorites" },
        ],
    },
    {
        title: "شرکت",
        links: [
            { title: "درباره ما", href: "/about" },
            { title: "تماس با ما", href: "/contact" },
            { title: "سوالات متداول", href: "/faq" },
            { title: "قوانین و مقررات", href: "/terms" },
            { title: "حریم خصوصی", href: "/privacy" },
        ],
    },
];

export const USER_MENU_LINKS: UserMenuLink[] = [
    { title: "داشبورد", href: "/dashboard", icon: LayoutDashboard },
    { title: "پروفایل من", href: "/profile", icon: UserRound },
    { title: "ذخیره‌شده‌ها", href: "/dashboard/saved", icon: Heart },
    {
        title: "درخواست‌های من",
        href: "/dashboard/inquiries",
        icon: MessageSquare,
    },
    {
        title: "قرارهای بازدید من",
        href: "/dashboard/appointments",
        icon: CalendarDays,
    },
    { title: "تنظیمات", href: "/dashboard/settings", icon: Settings },
];
