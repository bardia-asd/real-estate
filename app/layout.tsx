import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { RTLProvider } from "@/providers/direction-provider";
import { vazirmatn } from "./fonts";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
    metadataBase: new URL("https://real-estate-gold-six-66.vercel.app/"),
    title: {
        default: "کاشانه | خرید، فروش و اجاره ملک",
        template: "%s | کاشانه",
    },
    description:
        "در کاشانه به‌راحتی خانه، آپارتمان و ملک مورد نظر خود را برای خرید، فروش یا اجاره پیدا کنید. جستجوی هوشمند املاک و ارتباط با مشاوران حرفه‌ای.",

    applicationName: "کاشانه",

    authors: [{ name: "Bardia Asadi" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="fa"
            dir="rtl"
            className={`${vazirmatn.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <RTLProvider>
                    <Header />
                    <main className="flex-1 flex flex-col">{children}</main>
                    <Footer />
                    <Toaster position="bottom-right" />
                </RTLProvider>
            </body>
        </html>
    );
}
