"use client";

import { useState } from "react";
import { GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import FavoriteButton from "./favourite-button";

type Props = {
    title: string;
    isFavorite: boolean;
    propertyId: string;
};

const PropertyActions = ({ title, isFavorite, propertyId }: Props) => {
    const [compare, setCompare] = useState(false);

    return (
        <div className="flex gap-2 opacity-100 transition-opacity motion-reduce:transition-none md:opacity-0 md:group-hover/card:opacity-100 md:group-focus-within/card:opacity-100">
            <FavoriteButton
                title={title}
                isFavorite={isFavorite}
                propertyId={propertyId}
            />

            <Button
                size="icon"
                variant="secondary"
                aria-pressed={compare}
                aria-label={`مقایسه ${title}`}
                onClick={() => setCompare((v) => !v)}>
                <GitCompare
                    aria-hidden="true"
                    className={cn("size-4", compare && "text-accent")}
                />
            </Button>
        </div>
    );
};

export default PropertyActions;
