"use client";

import { PropertyNearbyPlace } from "@/types/properties";
import { MapPin } from "lucide-react";
import { NEARBY_PLACE_CATEGORIES } from "@/constants/properties";
import { formatDistance, toPersianNumber } from "@/lib/format";
import dynamic from "next/dynamic";

const PropertyMap = dynamic(() => import("./property-map"), {
    ssr: false,
    loading: () => (
        <div className="mt-4 h-80 animate-pulse rounded-2xl bg-muted" />
    ),
});

type Props = {
    address: string | null;
    lat: number | null;
    lon: number | null;
    nearbyPlaces: PropertyNearbyPlace[];
};

const NeighborhoodOverview = ({ address, lat, lon, nearbyPlaces }: Props) => {
    return (
        <section className="mt-9 border-t pt-8">
            <h2 className="text-xl font-bold text-primary">محله را بشناسید</h2>

            {address && (
                <p className="text-sm text-muted-foreground flex items-start mt-2.5 gap-1.5">
                    <MapPin aria-hidden size={14} />
                    {address}
                </p>
            )}

            {lat && lon && <PropertyMap lat={lat} lon={lon} />}

            {nearbyPlaces.length > 0 && (
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {nearbyPlaces.map((place) => {
                        const { label, icon: Icon } =
                            NEARBY_PLACE_CATEGORIES[place.category];

                        return (
                            <li
                                key={place.id}
                                className="flex items-center gap-3 rounded-xl border bg-card px-3.5 py-3">
                                <Icon
                                    size={16}
                                    aria-hidden
                                    className="text-accent"
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-foreground/85">
                                        {label}
                                    </p>
                                    <span className="text-xs text-muted-foreground">
                                        {toPersianNumber(place.place_count)}{" "}
                                        مکان
                                    </span>
                                </div>

                                <span className="shrink-0 text-[11.5px] font-semibold text-primary/70">
                                    {formatDistance(place.nearest_distance_m)}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
};

export default NeighborhoodOverview;
