import { Card } from "@/components/ui/card";
import { formatArea, formatPropertyType, toPersianNumber } from "@/lib/format";
import { PropertyType } from "@/types/properties";
import { Bath, BedDouble, Building2, Ruler } from "lucide-react";

type PropertyOverviewProps = {
    bedrooms: number | null;
    bathrooms: number | null;
    area: number | null;
    propertyType: PropertyType;
};

const PropertyOverview = ({
    bedrooms,
    bathrooms,
    area,
    propertyType,
}: PropertyOverviewProps) => {
    const details = [
        {
            label: "اتاق خواب",
            value: bedrooms != null ? toPersianNumber(bedrooms) : "-",
            icon: BedDouble,
        },
        {
            label: "حمام",
            value: bathrooms != null ? toPersianNumber(bathrooms) : "-",
            icon: Bath,
        },
        {
            label: "متراژ",
            value: area != null ? formatArea(area) : "-",
            icon: Ruler,
        },
        {
            label: "نوع ملک",
            value: formatPropertyType(propertyType),
            icon: Building2,
        },
    ];

    return (
        <Card className="grid gap-0 grid-cols-2 divide-y divide-x divide-border sm:grid-cols-4 sm:divide-y-0 p-0">
            {details.map(({ label, value, icon: Icon }) => (
                <div key={label} className="p-4">
                    <Icon size={16} aria-hidden className="text-accent" />
                    <p className="mt-2.5 text-xs text-muted-foreground font-semibold">
                        {label}
                    </p>
                    <p className="mt-1 font-bold text-primary">{value}</p>
                </div>
            ))}
        </Card>
    );
};

export default PropertyOverview;
