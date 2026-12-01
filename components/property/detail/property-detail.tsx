import { Card } from "@/components/ui/card";
import {
    formatArea,
    formatFurnishingStatus,
    formatPropertyType,
    formatYear,
    toPersianNumber,
} from "@/lib/format";

type PropertyDetailsProps = {
    referenceCode: string;
    propertyType: string;
    listingStatus: string;
    yearBuilt: number | null;
    area: number;
    floorNumber: number | null;
    heatingType: string | null;
    furnishingStatus: string | null;
    energyRating: string | null;
};

const PropertyDetail = ({
    referenceCode,
    propertyType,
    listingStatus,
    yearBuilt,
    area,
    floorNumber,
    heatingType,
    furnishingStatus,
    energyRating,
}: PropertyDetailsProps) => {
    const details = [
        { label: "شناسه ملک", value: referenceCode ?? "ثبت نشده" },
        {
            label: "نوع ملک",
            value: propertyType ? formatPropertyType(propertyType) : "ثبت نشده",
        },
        {
            label: "وضعیت آگهی",
            value: listingStatus === "sale" ? "برای فروش" : "برای اجاره",
        },
        {
            label: "سال ساخت",
            value: yearBuilt ? formatYear(yearBuilt) : "ثبت نشده",
        },
        {
            label: "متراژ کل",
            value: area != null ? formatArea(area) : "ثبت نشده",
        },
        {
            label: "شماره طبقه",
            value:
                floorNumber == null
                    ? "ثبت نشده"
                    : floorNumber === 0
                      ? "همکف"
                      : toPersianNumber(floorNumber),
        },
        { label: "سیستم گرمایشی", value: heatingType ?? "ثبت نشده" },
        {
            label: "وضعیت مبله",
            value: formatFurnishingStatus(furnishingStatus) ?? "ثبت نشده",
        },
        { label: "رتبه انرژی", value: energyRating ?? "ثبت نشده" },
    ];

    console.log(details);

    return (
        <Card className="grid gap-0 sm:grid-cols-2 divide-y divide-x divide-border lg:grid-cols-3 p-0 bg-muted">
            {details.map(({ label, value }) => (
                <div key={label} className="px-4 py-3.5 bg-card">
                    <p className="mt-2.5 text-xs text-muted-foreground font-semibold">
                        {label}
                    </p>
                    <p className="mt-1 font-bold text-primary">{value}</p>
                </div>
            ))}
        </Card>
    );
};

export default PropertyDetail;
