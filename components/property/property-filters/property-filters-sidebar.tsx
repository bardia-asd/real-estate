import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import PropertyFilters from "./property-filters";
import { Amenity } from "@/types/properties";
import { Suspense } from "react";

const PropertyFiltersSidebar = ({ amenities }: { amenities: Amenity[] }) => {
    return (
        <aside className="hidden lg:block lg:sticky lg:top-20">
            <Card>
                <CardHeader className="border-b">
                    <CardTitle>فیلترها</CardTitle>
                </CardHeader>

                <Suspense fallback={null}>
                    <PropertyFilters amenities={amenities} />
                </Suspense>
            </Card>
        </aside>
    );
};

export default PropertyFiltersSidebar;
