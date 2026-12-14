import FavoritesEmptyState from "@/components/empty-states/user-dashboard/favorites-empty-state";
import PropertyGrid from "@/components/property/property-gird";
import SectionHeader from "@/components/section-header";
import FavoriteToolbar from "@/components/user-dashboard/favorite-toolbar";
import { getFavoriteProperties } from "@/services/favorites";

type Props = {
    searchParams: Promise<{ view?: string }>;
};

const FavoritePage = async ({ searchParams }: Props) => {
    const { view } = await searchParams;
    const currentView = view === "list" ? "list" : "grid";
    const favorites = await getFavoriteProperties();

    return (
        <>
            <SectionHeader
                eyebrowLine={false}
                as="h1"
                eyebrow="علاقه‌مندی‌ها"
                title="ملک‌های ذخیره‌شده شما"
                description="همه ملک‌هایی که ذخیره کرده‌اید، یک‌جا و آماده برای بررسی دوباره."
            />

            {favorites.length === 0 ? (
                <FavoritesEmptyState />
            ) : (
                <div className="space-y-8 mt-8">
                    <FavoriteToolbar count={favorites.length} />
                    <PropertyGrid properties={favorites} view={currentView} />
                </div>
            )}
        </>
    );
};

export default FavoritePage;
