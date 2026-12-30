"use client";

import { SELL_STEPS } from "@/constants/sell";
import { SellInput, sellSchema, SellValues } from "@/lib/validation/sell";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormEvent, useState } from "react";
import { useForm } from "react-hook-form";

const DEFAULT_VALUES: Partial<SellInput> = {
    listingType: "sale",
    title: "",
    propertyType: "apartment",
    price: undefined,
    description: "",
    area: undefined,
    yearBuilt: undefined,
    bedrooms: undefined,
    bathrooms: undefined,
    floor: undefined,
    totalFloors: undefined,
    furnishing: undefined,
    heatingType: undefined,
    energyRating: null,
    neighborhoodId: undefined,
    address: "",
    location: undefined,
    has_parking: false,
    has_elevator: false,
    has_storage: false,
    featureIds: [],
};

export const useSellWizard = () => {
    const form = useForm<SellInput, unknown, SellValues>({
        resolver: zodResolver(sellSchema),
        defaultValues: DEFAULT_VALUES,
    });
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState<SellValues | null>(null);

    const isFirst = step === 0;
    const isLast = step === SELL_STEPS.length - 1;

    const publish = (data: SellValues) => setSubmitted(data);
    const back = () => setStep((prev) => prev - 1);

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isLast) return form.handleSubmit(publish)(e);

        const isValid = await form.trigger(SELL_STEPS[step].fields, {
            shouldFocus: true,
        });
        if (isValid) setStep((prev) => prev + 1);
    };

    return { form, step, setStep, isFirst, isLast, back, onSubmit, submitted };
};
