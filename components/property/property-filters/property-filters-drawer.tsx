"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Drawer,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";
import { Amenity } from "@/types/properties";
import PropertyFilters from "./property-filters";

const PropertyFiltersDrawer = ({ amenities }: { amenities: Amenity[] }) => {
    const [open, setOpen] = useState(false);

    return (
        <Drawer open={open} onOpenChange={setOpen}>
            <DrawerTrigger asChild>
                <Button
                    variant="outline"
                    className="bg-white lg:hidden px-3.5 h-9 rounded-full">
                    <SlidersHorizontal className="size-4" aria-hidden="true" />
                    فیلترها
                </Button>
            </DrawerTrigger>

            <DrawerContent className="pb-4">
                <DrawerHeader>
                    <DrawerTitle>فیلترها</DrawerTitle>
                </DrawerHeader>
                <PropertyFilters
                    amenities={amenities}
                    onApply={() => setOpen(false)}
                />
            </DrawerContent>
        </Drawer>
    );
};

export default PropertyFiltersDrawer;
