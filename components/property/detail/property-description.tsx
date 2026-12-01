"use client";

import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const PropertyDescription = ({ description }: { description: string }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <section className="mt-9 border-t pt-8 sp">
            <h2 className="text-lg font-bold text-primary">توضیحات ملک</h2>

            <p
                className={cn(
                    "mt-3.5 leading-7 text-muted-foreground",
                    !expanded && "line-clamp-4",
                )}>
                {description}
            </p>

            <Button
                variant="link"
                aria-expanded={expanded}
                aria-controls="property-description"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-4 px-0 hover:text-accent">
                {expanded ? (
                    <>
                        نمایش کمتر
                        <ChevronUp className="size-4" />
                    </>
                ) : (
                    <>
                        نمایش بیشتر
                        <ChevronDown className="size-4" />
                    </>
                )}
            </Button>
        </section>
    );
};

export default PropertyDescription;
