import { PropertySummary } from "@/types/properties";
import PropertyCard from "./property-card";
import { cn } from "cn";

export const GRID_COLUMNS = {
    3: "lg:grid-cols-2 xl:grid-cols-3",
    4: "lg:grid-cols-4",
} as const;

export type GridColumns = keyof typeof GRID_COLUMNS;

type PropertyGridProps = {
    properties: PropertySummary[];
    view?: "grid" | "list";
    columns?: GridColumns;
    className?: string;
};

const PropertyGrid = ({
    properties,
    view = "grid",
    columns = 3,
    className,
}: PropertyGridProps) => {
    return (
        <div
            className={cn(
                "grid",
                view === "list"
                    ? "grid-cols-1 gap-4"
                    : cn(
                          "grid-cols-1 sm:grid-cols-2 gap-6",
                          GRID_COLUMNS[columns],
                      ),
                className,
            )}>
            {properties.map((property) => (
                <PropertyCard
                    key={property.id}
                    property={property}
                    view={view}
                />
            ))}
        </div>
    );
};

export default PropertyGrid;
