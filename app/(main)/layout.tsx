import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header/header";

export default function MainLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
        </>
    );
}
