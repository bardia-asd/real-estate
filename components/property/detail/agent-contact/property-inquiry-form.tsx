"use client";

import { Button } from "@/components/ui/button";
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InquiryFormValues, inquirySchema } from "@/lib/validation/inquery";

const PropertyInquiryForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(inquirySchema),
        defaultValues: {
            name: "",
            phone: "",
            email: "",
            message:
                "سلام، من به این ملک علاقه‌مند هستم. لطفاً برای ارائه اطلاعات بیشتر و هماهنگی بازدید با من تماس بگیرید.",
        },
    });

    const onSubmit = (data: InquiryFormValues) => {};

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 border-t pt-5">
            <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="inquiry-name">
                        نام و نام خانوادگی
                        <span className="text-destructive text-xs">
                            (الزامی)
                        </span>
                    </FieldLabel>
                    <Input
                        id="inquiry-name"
                        type="text"
                        autoComplete="name"
                        autoCapitalize="words"
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={
                            errors.name ? "inquiry-name-error" : undefined
                        }
                        placeholder="مثلاً علی محمدی"
                        className="h-10 rounded-md"
                        {...register("name")}
                    />
                    {errors.name && (
                        <FieldError id="inquiry-name-error">
                            {errors.name.message}
                        </FieldError>
                    )}
                </Field>

                <FieldGroup className="grid items-start gap-3 sm:grid-cols-2">
                    <Field>
                        <FieldLabel htmlFor="inquiry-phone">
                            شماره تماس
                            <span className="text-destructive text-xs">
                                (الزامی)
                            </span>
                        </FieldLabel>
                        <Input
                            id="inquiry-phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            dir="ltr"
                            required
                            aria-invalid={!!errors.phone}
                            aria-describedby={
                                errors.phone ? "inquiry-phone-error" : undefined
                            }
                            placeholder="09123456789"
                            className="h-10 rounded-md"
                            {...register("phone")}
                        />
                        {errors.phone && (
                            <FieldError id="inquiry-phone-error">
                                {errors.phone.message}
                            </FieldError>
                        )}
                    </Field>

                    <Field>
                        <FieldLabel htmlFor="inquiry-email">ایمیل</FieldLabel>
                        <Input
                            id="inquiry-email"
                            type="email"
                            autoComplete="email"
                            inputMode="email"
                            dir="ltr"
                            aria-invalid={!!errors.email}
                            aria-describedby={
                                errors.email ? "inquiry-email-error" : undefined
                            }
                            placeholder="example@email.com"
                            className="h-10 rounded-md"
                            {...register("email")}
                        />
                        {errors.email && (
                            <FieldError id="inquiry-email-error">
                                {errors.email.message}
                            </FieldError>
                        )}
                    </Field>
                </FieldGroup>

                <Field>
                    <FieldLabel htmlFor="inquiry-message">پیام</FieldLabel>
                    <Textarea
                        id="inquiry-message"
                        autoComplete="off"
                        maxLength={1000}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                            errors.message
                                ? "inquiry-message-error inquiry-message-hint"
                                : "inquiry-message-hint"
                        }
                        placeholder="پیام خود را بنویسید..."
                        className="min-h-24 resize-none rounded-md"
                        {...register("message")}
                    />

                    {errors.message && (
                        <FieldError id="inquiry-message-error">
                            {errors.message.message}
                        </FieldError>
                    )}

                    <FieldDescription id="inquiry-message-hint">
                        حداکثر ۱۰۰۰ کاراکتر
                    </FieldDescription>
                </Field>

                <Button size="lg" type="submit" className="w-full">
                    ارسال درخواست
                </Button>
            </FieldGroup>
        </form>
    );
};

export default PropertyInquiryForm;
