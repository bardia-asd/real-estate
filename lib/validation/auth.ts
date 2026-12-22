import z from "zod";

const name = z
    .string()
    .trim()
    .min(2, "نام باید حداقل ۲ حرف باشد.")
    .max(50, "نام نباید بیشتر از ۵۰ حرف باشد.");

const email = z.email("ایمیل معتبر نیست.");

const password = z
    .string()
    .min(1, "لطفاً رمز عبور را وارد کنید.")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد.")
    .max(72, "رمز عبور نباید بیشتر از ۷۲ کاراکتر باشد.")
    .regex(/[a-z]/, "رمز عبور باید شامل حداقل یک حرف کوچک انگلیسی باشد.")
    .regex(/[A-Z]/, "رمز عبور باید شامل حداقل یک حرف بزرگ انگلیسی باشد.")
    .regex(/\d/, "رمز عبور باید شامل حداقل یک عدد انگلیسی باشد.")
    .regex(/^\S+$/, "رمز عبور نباید شامل فاصله باشد.");

export const signinSchema = z.object({
    email,
    password,
});

export const signupSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(2, "نام باید حداقل ۲ حرف باشد.")
            .max(50, "نام نباید بیشتر از ۵۰ حرف باشد."),
        email,
        password,
        confirmPassword: z
            .string()
            .min(1, "لطفاً تکرار رمز عبور را وارد کنید."),
        acceptTerms: z.boolean().refine((value) => value === true, {
            message:
                "برای ادامه باید قوانین و مقررات و سیاست حریم خصوصی را بپذیرید.",
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "رمز عبور و تکرار آن یکسان نیستند.",
    });

export const profileSchema = z.object({
    name,
    email,
    phone: z
        .string()
        .trim()
        .refine(
            (value) => value === "" || /^[0-9۰-۹+\-\s()]{10,15}$/.test(value),
            "شماره تماس معتبر نیست.",
        ),
});

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(1, "لطفاً رمز عبور فعلی را وارد کنید."),
        newPassword: password,
        confirmPassword: z
            .string()
            .min(1, "لطفاً تکرار رمز عبور را وارد کنید."),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "رمز عبور و تکرار آن یکسان نیستند.",
    })
    .refine((data) => data.newPassword !== data.currentPassword, {
        path: ["newPassword"],
        message: "رمز عبور جدید باید با رمز فعلی متفاوت باشد.",
    });

export type SigninValues = z.infer<typeof signinSchema>;
export type SignupValues = z.infer<typeof signupSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
