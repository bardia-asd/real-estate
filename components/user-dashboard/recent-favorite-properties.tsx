import { getFavoriteProperties } from "@/services/favorites";
import PropertyGrid from "../property/property-gird";
import Link from "next/link";
import FavoritesEmptyState from "../empty-states/user-dashboard/favorites-empty-state";

const RecentFavoriteProperties = async () => {
    const recent = await getFavoriteProperties(3);
    const isEmpty = recent.length === 0;

    return (
        <section>
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-primary">
                    آخرین ملک‌های ذخیره‌شده
                </h2>

                {!isEmpty && (
                    <Link
                        href="/dashboard/favorites"
                        className="text-xs font-semibold text-primary transition-colors hover:text-accent">
                        مشاهده همه
                    </Link>
                )}
            </div>

            <div className="mt-4">
                {isEmpty ? (
                    <FavoritesEmptyState />
                ) : (
                    <PropertyGrid properties={recent} />
                )}
            </div>
        </section>
    );
};

export default RecentFavoriteProperties;
