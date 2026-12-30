"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";
import { renderToStaticMarkup } from "react-dom/server";
import L from "leaflet";
import { MapPin } from "lucide-react";

type Point = { lat: number; lng: number };
type Props = {
    value: Point | undefined;
    onChange?: (point: Point) => void;
};

const TEHRAN: Point = { lat: 35.6892, lng: 51.389 };

const pinIcon = L.divIcon({
    className: "",
    html: renderToStaticMarkup(
        <MapPin className="size-10 fill-primary text-white drop-shadow-md" />,
    ),
    iconSize: [40, 40],
    iconAnchor: [20, 40],
});

const ClickHandler = ({ onChange }: Required<Pick<Props, "onChange">>) => {
    useMapEvents({
        click: (e) => {
            const { lat, lng } = e.latlng.wrap();
            onChange({ lat, lng });
        },
    });

    return null;
};

const LocationPicker = ({ value, onChange }: Props) => {
    const editable = !!onChange;

    return (
        <MapContainer
            center={value ?? TEHRAN}
            zoom={value ? 15 : 11}
            dragging={editable}
            scrollWheelZoom={editable}
            doubleClickZoom={editable}
            touchZoom={editable}
            keyboard={editable}
            zoomControl={editable}
            className="mt-4 h-80 w-full rounded-2xl z-0">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {onChange && <ClickHandler onChange={onChange} />}
            {value && (
                <Marker
                    position={value}
                    icon={pinIcon}
                    interactive={editable}
                />
            )}
        </MapContainer>
    );
};

export default LocationPicker;
