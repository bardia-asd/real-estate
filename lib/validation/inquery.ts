import { z } from "zod";

export const inquirySchema = z.object({
    name: z
        .string()
        .trim()
        .min(3, "نام باید حداقل ۳ کاراکتر باشد.")
        .max(100, "نام نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد."),

    email: z
        .string()
        .trim()
        .email("ایمیل معتبر نیست.")
        .optional()
        .or(z.literal("")),

    phone: z
        .string()
        .trim()
        .min(10, "شماره تماس معتبر نیست.")
        .max(15, "شماره تماس معتبر نیست.")
        .regex(/^[0-9۰-۹+\-\s()]+$/, "شماره تماس معتبر نیست."),

    message: z
        .string()
        .trim()
        .max(1000, "پیام نمی‌تواند بیشتر از ۱۰۰۰ کاراکتر باشد.")
        .optional()
        .or(z.literal("")),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;
