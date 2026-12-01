"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    type CarouselApi,
} from "@/components/ui/carousel";
import { getPropertyImageUrl } from "@/lib/storage";
import { toPersianNumber } from "@/lib/format";
import { PropertyImage } from "@/types/properties";

type Props = {
    images: PropertyImage[];
    index: number | null;
    onClose: () => void;
};

const GalleryLightbox = ({ images, index, onClose }: Props) => {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    // Initialize the counter with the image that was clicked
    useEffect(() => {
        if (index !== null) setCurrent(index);
    }, [index]);

    // Keep the displayed image counter synchronized with carousel navigation
    useEffect(() => {
        if (!api) return;

        const onSelect = () => setCurrent(api.selectedScrollSnap());

        // Set the initial counter and listen for slide changes
        onSelect();
        api.on("select", onSelect);

        // Remove the event listener when the carousel API changes or unmounts
        return () => {
            api.off("select", onSelect);
        };
    }, [api]);

    // Get the total number of gallery images
    const total = images.length;

    return (
        <Dialog open={index !== null} onOpenChange={(o) => !o && onClose()}>
            <DialogContent
                showCloseButton={false}
                aria-describedby={undefined}
                className="inset-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-none bg-black/90 p-0 text-white sm:max-w-none">
                <DialogTitle className="sr-only">گالری تصاویر ملک</DialogTitle>

                {/* Top bar with image counter and close button */}
                <div className="flex items-center justify-between px-4 py-3">
                    {/* Spacer keeps the image counter centered */}
                    <div className="w-9" />

                    <p className="text-sm">
                        {`تصویر ${toPersianNumber(current + 1)} از ${toPersianNumber(total)}`}
                    </p>

                    <DialogClose asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-white hover:bg-white/10 hover:text-white"
                            aria-label="بستن">
                            <X className="size-5" />
                        </Button>
                    </DialogClose>
                </div>

                {/* Main image viewing area */}
                {index !== null && (
                    <div className="flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
                        <div className="relative h-[70vh] max-h-180 w-full max-w-5xl">
                            <Carousel
                                setApi={setApi}
                                opts={{
                                    direction: "rtl",
                                    startIndex: index,
                                    loop: true,
                                }}
                                className="h-full w-full [&>div]:h-full">
                                <CarouselContent className="ml-0 h-full">
                                    {images.map((img) => (
                                        <CarouselItem
                                            key={img.id}
                                            className="h-full pl-0">
                                            <div className="relative h-full w-full">
                                                <Image
                                                    src={getPropertyImageUrl(
                                                        img.storage_path,
                                                    )}
                                                    alt={img.alt_text ?? ""}
                                                    fill
                                                    sizes="(min-width: 1024px) 1024px, 100vw"
                                                    className="object-contain"
                                                />
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                            </Carousel>

                            {/* Navigation controls, shown only when multiple images exist */}
                            {total > 1 && (
                                <>
                                    {/* In RTL layouts, previous is on the right and next is on the left */}
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="icon"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white text-black hover:bg-white/90"
                                        onClick={() => api?.scrollPrev()}
                                        aria-label="تصویر قبلی">
                                        <ChevronRight className="size-5" />
                                    </Button>

                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="icon"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white text-black hover:bg-white/90"
                                        onClick={() => api?.scrollNext()}
                                        aria-label="تصویر بعدی">
                                        <ChevronLeft className="size-5" />
                                    </Button>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default GalleryLightbox;
