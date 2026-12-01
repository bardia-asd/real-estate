"use client";

import { toPersianNumber } from "@/lib/format";
import { getPropertyImageUrl } from "@/lib/storage";
import { PropertyImage } from "@/types/properties";
import Image from "next/image";
import { useState } from "react";
import GalleryLightbox from "./gallery-lightbox";

const MAX_THUMBS = 4;

const PropertyGallery = ({ gallery }: { gallery: PropertyImage[] }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    // Use the designated cover image, or fall back to the first available image
    const cover = gallery.find((img) => img.is_cover) ?? gallery[0];

    // Exclude the cover image from the thumbnail collection
    const others = gallery.filter((img) => img !== cover);

    // Limit the number of visible thumbnails
    const thumbs = others.slice(0, MAX_THUMBS);

    // Keep the cover first so lightbox indexes match the displayed gallery order
    const ordered = [cover, ...others];

    // Calculate how many images are hidden behind the final thumbnail
    const hiddenCount = others.length - MAX_THUMBS;

    return (
        <>
            {/* Main gallery layout with a large cover image and smaller thumbnails */}
            <div className="mt-6 grid gap-2 lg:h-115 lg:grid-cols-[1.85fr_1fr]">
                {/* Cover image */}
                <button
                    type="button"
                    onClick={() => setOpenIndex(0)}
                    className="group relative aspect-16/10 cursor-zoom-in overflow-hidden rounded-2xl lg:aspect-auto">
                    <Image
                        src={getPropertyImageUrl(cover.storage_path)}
                        alt={cover.alt_text ?? ""}
                        fill
                        priority
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </button>

                {/* Additional gallery thumbnails */}
                {thumbs.length > 0 && (
                    <div className="grid grid-cols-4 gap-2 lg:grid-cols-2 lg:grid-rows-2">
                        {thumbs.map((img, i) => {
                            // Check whether this is the last visible thumbnail
                            const isLast = i === thumbs.length - 1;

                            // Show the remaining image count on the last thumbnail
                            const showMore = isLast && hiddenCount > 0;

                            return (
                                <button
                                    key={img.id}
                                    type="button"
                                    onClick={() => setOpenIndex(i + 1)}
                                    className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-xl lg:aspect-auto">
                                    <Image
                                        src={getPropertyImageUrl(
                                            img.storage_path,
                                        )}
                                        alt={img.alt_text ?? ""}
                                        fill
                                        sizes="(min-width: 1024px) 20vw, 25vw"
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {showMore && (
                                        <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-sm font-semibold text-white lg:text-base">
                                            +{toPersianNumber(hiddenCount)}
                                            تصویر
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Full-screen lightbox for browsing all gallery images */}
            <GalleryLightbox
                images={ordered}
                index={openIndex}
                onClose={() => setOpenIndex(null)}
            />
        </>
    );
};

export default PropertyGallery;
