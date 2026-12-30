"use client";

import "leaflet/dist/leaflet.css";
import L, { type LatLngExpression } from "leaflet";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";

const pinIcon = L.divIcon({
    className: "",
    html: renderToStaticMarkup(
        <MapPin className="size-10 fill-primary text-white drop-shadow-md" />,
    ),
    iconSize: [40, 40],
    iconAnchor: [20, 40],
});

const PropertyMap = ({ lat, lon }: { lat: number; lon: number }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted) {
        return <div className="mt-4 h-80 animate-pulse rounded-2xl bg-muted" />;
    }

    const position: LatLngExpression = [lat, lon];

    return (
        <MapContainer
            center={position}
            zoom={13}
            scrollWheelZoom={true}
            className="mt-4 h-80 w-full rounded-2xl z-0">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} icon={pinIcon} />
        </MapContainer>
    );
};

export default PropertyMap;
