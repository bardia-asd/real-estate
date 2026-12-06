import FeaturedProperties from "@/components/home/featured-properties";
import Hero from "@/components/home/hero";
import { MortgageCalculatorSection } from "@/components/home/mortgage/mortgage-calculator-section";
import PopularLocation from "@/components/home/popular-location";
import PropertyCallToAction from "@/components/home/property-call-to-action";
import PropertyCategorySection from "@/components/home/property-category-section";
import TrustSection from "@/components/home/trust-section";
import { PropertyGridSkeleton } from "@/components/skeletons/property-card-skeleton";
import Shell from "@/components/ui/shell";
import { Suspense } from "react";

const HomePage = () => {
    return (
        <>
            <Hero />
            <Suspense
                fallback={
                    <Shell className="py-14 lg:py-28">
                        <PropertyGridSkeleton />
                    </Shell>
                }>
                <FeaturedProperties />
            </Suspense>
            <MortgageCalculatorSection />
            <PropertyCategorySection />
            <TrustSection />
            <PopularLocation />
            <PropertyCallToAction />
        </>
    );
};

export default HomePage;
