import { Amenity, Property } from "@/types/properties";
import { cn } from "cn";
import { Car, Check, MoveVertical, Warehouse } from "lucide-react";

type Props = {
    property: Pick<Property, "has_parking" | "has_elevator" | "has_storage">;
    features: Property["property_features"];
};

const CORE_FEATURES = [
    { key: "has_parking", label: "پارکینگ", icon: Car },
    { key: "has_elevator", label: "آسانسور", icon: MoveVertical },
    { key: "has_storage", label: "انباری", icon: Warehouse },
] as const;

const PropertyFeatures = ({ property, features }: Props) => {
    return (
        <section className="mt-9 border-t pt-8">
            <h2 className="text-lg font-bold text-primary">
                ویژگی‌ها و امکانات ملک
            </h2>

            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CORE_FEATURES.map(({ key, label, icon: Icon }) => {
                    const hasFeature = property[key];

                    return (
                        <li
                            key={key}
                            className={cn(
                                "flex items-center gap-3 rounded-xl border bg-card px-3.5 py-3",
                                !hasFeature && "opacity-60",
                            )}>
                            <Icon
                                size={16}
                                aria-hidden
                                className="text-accent"
                            />
                            <span className="text-sm font-medium">{label}</span>
                            {!hasFeature && (
                                <span className="sr-only">ندارد</span>
                            )}
                        </li>
                    );
                })}

                {features.map(({ feature }) =>
                    feature ? (
                        <li
                            key={feature.id}
                            className="flex items-center gap-3 rounded-xl border bg-card px-3.5 py-3">
                            <Check
                                size={16}
                                aria-hidden
                                className="text-accent"
                            />
                            <span className="text-sm font-medium">
                                {feature.name_fa}
                            </span>
                        </li>
                    ) : null,
                )}
            </ul>
        </section>
    );
};

export default PropertyFeatures;
