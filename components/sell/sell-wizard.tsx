"use client";

import { FormProvider } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";
import { SELL_STEPS } from "@/constants/sell";
import StepNav from "./step-nav";
import { useSellWizard } from "@/hooks/use-sell-wizard";
import { Neighborhood, SellDataContext } from "@/context/sell-data-context";
import { Amenity } from "@/types/properties";
import BasicInfoStep from "./steps/basic-info-step";
import PropertyDetailStep from "./steps/property-detail-step";
import LocationStep from "./steps/location-step";
import FeaturesStep from "./steps/features-step";
import ImagesStep from "./steps/images-step";
import SellWizardFooter from "./sell-wizard-footer";
import PreviewStep from "./steps/preview-step";
import SubmitSuccess from "./submit-success";

const stepViews = [
    BasicInfoStep,
    PropertyDetailStep,
    LocationStep,
    FeaturesStep,
    ImagesStep,
    PreviewStep,
];

type Props = { neighborhoods: Neighborhood[]; amenities: Amenity[] };

const SellWizard = ({ neighborhoods, amenities }: Props) => {
    const { form, step, setStep, isFirst, isLast, back, onSubmit, submitted } =
        useSellWizard();
    const { title, description } = SELL_STEPS[step];
    const Current = stepViews[step];

    return (
        <SellDataContext
            value={{ neighborhoods, amenities, goToStep: setStep }}>
            {submitted ? (
                <SubmitSuccess
                    values={submitted}
                />
            ) : (
                <div className="space-y-5">
                    <StepNav current={step} onSelect={setStep} />

                    <FormProvider {...form}>
                        <form onSubmit={onSubmit} className="space-y-5">
                            <Card>
                                <CardHeader className="border-b">
                                    <h2 className="text-lg font-extrabold text-primary sm:text-xl">
                                        {title}
                                    </h2>
                                    <CardDescription>
                                        {description}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent>
                                    {Current && <Current />}
                                </CardContent>
                            </Card>

                            <SellWizardFooter
                                step={step}
                                isFirst={isFirst}
                                isLast={isLast}
                                onBack={back}
                            />
                        </form>
                    </FormProvider>
                </div>
            )}
        </SellDataContext>
    );
};

export default SellWizard;
