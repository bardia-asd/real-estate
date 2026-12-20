import z from "zod";

export const scheduleSchema = z.object({
    date: z.string().min(1, "لطفاً تاریخ بازدید را انتخاب کنید."),
    time: z.string().min(1, "لطفاً ساعت بازدید را انتخاب کنید."),
});

export const apointmentSchema = scheduleSchema.extend({
    propertyId: z.uuid(),

    name: z
        .string()
        .trim()
        .min(3, "نام باید حداقل ۳ کاراکتر باشد.")
        .max(100, "نام نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد."),

    email: z.email("ایمیل معتبر نیست.").optional().or(z.literal("")),

    phone: z
        .string()
        .trim()
        .min(10, "شماره تماس معتبر نیست.")
        .max(15, "شماره تماس معتبر نیست.")
        .regex(/^[0-9۰-۹+\-\s()]+$/, "شماره تماس معتبر نیست."),
});

export const rescheduleSchema = scheduleSchema.extend({
    appointmentId: z.string(),
});

export type AppointmentFormValues = z.infer<typeof apointmentSchema>;
export type RescheduleFormValues = z.infer<typeof rescheduleSchema>;
