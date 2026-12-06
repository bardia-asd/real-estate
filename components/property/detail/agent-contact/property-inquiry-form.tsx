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
import { sendInquiry } from "@/actions/inquiries";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

const PropertyInquiryForm = ({ propertyId }: { propertyId: string }) => {
    const router = useRouter();
    const pathname = usePathname();
    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: zodResolver(inquirySchema),
        defaultValues: {
            propertyId,
            name: "",
            phone: "",
            email: "",
            message:
                "سلام، من به این ملک علاقه‌مند هستم. لطفاً برای ارائه اطلاعات بیشتر و هماهنگی بازدید با من تماس بگیرید.",
        },
    });

    const onSubmit = async (data: InquiryFormValues) => {
        const res = await sendInquiry(data);

        if (res.error === "unauthenticated") {
            router.push(`/signin?next=${encodeURIComponent(pathname)}`);
            return;
        }

        if (res.error) {
            setError("root.server", { type: "server", message: res.error });
            return;
        }

        reset({
            propertyId,
            name: data.name,
            email: data.email,
            phone: data.phone,
            message: "",
        });
        toast.success("درخواست شما با موفقیت ثبت شد.");
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 border-t pt-5">
            <FieldGroup>
                <Field data-invalid={!!errors.name}>
                    <FieldLabel htmlFor="inquiry-name">
                        نام و نام خانوادگی
                        <span className="text-destructive text-xs">
                            (الزامی)
                        </span>
                    </FieldLabel>
                    <Input
                        id="inquiry-name"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        placeholder="مثلاً علی محمدی"
                        className="h-10"
                        {...register("name")}
                    />
                    <FieldError errors={[errors.name]} />
                </Field>

                <FieldGroup className="grid items-start gap-3 sm:grid-cols-2">
                    <Field data-invalid={!!errors.phone}>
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
                            dir="ltr"
                            aria-invalid={!!errors.phone}
                            placeholder="09123456789"
                            className="h-10"
                            {...register("phone")}
                        />
                        <FieldError errors={[errors.phone]} />
                    </Field>

                    <Field data-invalid={!!errors.email}>
                        <FieldLabel htmlFor="inquiry-email">ایمیل</FieldLabel>
                        <Input
                            id="inquiry-email"
                            type="email"
                            autoComplete="email"
                            dir="ltr"
                            aria-invalid={!!errors.email}
                            placeholder="example@email.com"
                            className="h-10"
                            {...register("email")}
                        />
                        <FieldError errors={[errors.email]} />
                    </Field>
                </FieldGroup>

                <Field data-invalid={!!errors.message}>
                    <FieldLabel htmlFor="inquiry-message">پیام</FieldLabel>
                    <Textarea
                        id="inquiry-message"
                        maxLength={1000}
                        aria-invalid={!!errors.message}
                        placeholder="پیام خود را بنویسید..."
                        className="min-h-24 resize-none"
                        {...register("message")}
                    />
                    <FieldDescription>حداکثر ۱۰۰۰ کاراکتر</FieldDescription>
                    <FieldError errors={[errors.message]} />
                </Field>

                <FieldError errors={[errors.root?.server]} />

                <Button size="lg" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "در حال ارسال..." : "ارسال درخواست"}
                </Button>
            </FieldGroup>
        </form>
    );
};

export default PropertyInquiryForm;
