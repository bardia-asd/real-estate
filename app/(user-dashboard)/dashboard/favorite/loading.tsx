import SectionHeader from "@/components/section-header";
import { PropertyGridSkeleton } from "@/components/skeletons/property-card-skeleton";

const FavoriteLoading = () => {
    return (
        <>
            <SectionHeader
                eyebrowLine={false}
                as="h1"
                eyebrow="علاقه‌مندی‌ها"
                title="ملک‌های ذخیره‌شده شما"
                description="همه ملک‌هایی که ذخیره کرده‌اید، یک‌جا و آماده برای بررسی دوباره."
            />
            <div className="mt-8">
                <PropertyGridSkeleton columns={3} count={3} />
            </div>
        </>
    );
};

export default FavoriteLoading;
