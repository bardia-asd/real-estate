import { PropertySummary } from "@/types/properties";
import PropertyGrid from "../property-gird";

const SimilarProperties = ({
    properties,
}: {
    properties: PropertySummary[];
}) => {
    return (
        <section className="mt-14 border-t pt-10">
            <div>
                <span className="text-sm font-semibold text-muted-foreground">
                    گزینه‌های بیشتری برای پیدا کردن خانه ایده‌آل خود بررسی کنید.
                </span>

                <h2 className="mt-2 text-xl font-bold text-primary">
                    املاک مشابه
                </h2>
            </div>

            <PropertyGrid
                properties={properties}
                columns={4}
                className="mt-6"
            />
        </section>
    );
};

export default SimilarProperties;
