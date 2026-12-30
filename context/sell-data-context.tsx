// sell-data-context.tsx
"use client";
import { Amenity } from "@/types/properties";
import { createContext, useContext } from "react";

export type Neighborhood = { id: string; name_fa: string };

type SellData = {
    neighborhoods: Neighborhood[];
    amenities: Amenity[];
    goToStep: (step: number) => void;
};

export const SellDataContext = createContext<SellData | null>(null);

export const useSellData = () => {
    const data = useContext(SellDataContext);
    if (!data) throw new Error("useSellData must be used inside SellWizard");
    return data;
};
