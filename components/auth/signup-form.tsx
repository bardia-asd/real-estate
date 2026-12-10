"use client";

import { signupSchema, SignupValues } from "@/lib/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import Link from "next/link";
import { signup } from "@/lib/actions/auth";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "../ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";

const SignupForm = () => {
    const {
        register,
        handleSubmit,
        control,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<SignupValues>({
        resolver: zodResolver(signupSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            acceptTerms: false,
        },
    });
    const { redirectAfterSignin } = useAuthRedirect();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const onSubmit = async (data: SignupValues) => {
        const res = await signup(data);

        if (res.error) {
            setError("root.server", {
                type: "server",
                message: res.error,
            });
            return;
        }

        redirectAfterSignin();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
                <Field data-invalid={!!errors.name}>
                    <FieldLabel htmlFor="name">نام</FieldLabel>
                    <Input
                        id="name"
                        type="text"
                        autoComplete="given-name"
                        placeholder="نام خود را وارد کنید"
                        className="h-12"
                        aria-invalid={!!errors.name}
                        {...register("name")}
                    />
                    <FieldError errors={[errors.name]} />
                </Field>

                <Field data-invalid={!!errors.email}>
                    <FieldLabel htmlFor="email">ایمیل</FieldLabel>
                    <Input
                        id="email"
                        type="email"
                        dir="ltr"
                        autoComplete="email"
                        placeholder="example@email.com"
                        className="h-12"
                        aria-invalid={!!errors.email}
                        {...register("email")}
                    />
                    <FieldError errors={[errors.email]} />
                </Field>

                <Field data-invalid={!!errors.password}>
                    <FieldLabel htmlFor="password">رمز عبور</FieldLabel>

                    <InputGroup className="h-12 pr-1">
                        <InputGroupInput
                            id="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="رمز عبور خود را وارد کنید"
                            aria-invalid={!!errors.password}
                            {...register("password")}
                        />

                        <InputGroupAddon align="inline-end">
                            <InputGroupButton
                                type="button"
                                className="size-8"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={
                                    showPassword
                                        ? "مخفی کردن رمز عبور"
                                        : "نمایش رمز عبور"
                                }
                                aria-pressed={showPassword}>
                                {showPassword ? <EyeOff /> : <Eye />}
                            </InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>

                    <FieldError errors={[errors.password]} />
                </Field>

                <Field data-invalid={!!errors.confirmPassword}>
                    <FieldLabel htmlFor="confirmPassword">
                        تکرار رمز عبور
                    </FieldLabel>

                    <InputGroup className="h-12 pr-1">
                        <InputGroupInput
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            autoComplete="new-password"
                            placeholder="رمز عبور خود را مجدداً وارد کنید"
                            aria-invalid={!!errors.confirmPassword}
                            {...register("confirmPassword")}
                        />

                        <InputGroupAddon align="inline-end">
                            <InputGroupButton
                                type="button"
                                className="size-8"
                                onClick={() =>
                                    setShowConfirmPassword((prev) => !prev)
                                }
                                aria-label={
                                    showConfirmPassword
                                        ? "مخفی کردن تکرار رمز عبور"
                                        : "نمایش تکرار رمز عبور"
                                }
                                aria-pressed={showConfirmPassword}>
                                {showConfirmPassword ? <EyeOff /> : <Eye />}
                            </InputGroupButton>
                        </InputGroupAddon>
                    </InputGroup>

                    <FieldError errors={[errors.confirmPassword]} />
                </Field>

                <Field data-invalid={!!errors.acceptTerms}>
                    <div className="flex items-start sm:items-center gap-2">
                        <Controller
                            name="acceptTerms"
                            control={control}
                            render={({ field }) => (
                                <Checkbox
                                    id="acceptTerms"
                                    className="rounded-full size-4.5"
                                    checked={field.value}
                                    onCheckedChange={(checked) =>
                                        field.onChange(checked === true)
                                    }
                                    onBlur={field.onBlur}
                                    aria-invalid={!!errors.acceptTerms}
                                />
                            )}
                        />
                        <FieldLabel
                            htmlFor="acceptTerms"
                            className="font-normal leading-6 w-full min-w-0 flex-wrap">
                            با{" "}
                            <Link
                                href="/terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline">
                                قوانین و مقررات
                            </Link>{" "}
                            و{" "}
                            <Link
                                href="/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline">
                                سیاست حفظ حریم خصوصی
                            </Link>{" "}
                            موافقم.
                        </FieldLabel>
                    </div>
                    <FieldError errors={[errors.acceptTerms]} />
                </Field>

                <FieldError errors={[errors.root?.server]} />

                <Button
                    type="submit"
                    size="lg"
                    className="h-12"
                    disabled={isSubmitting}>
                    {isSubmitting ? "در حال ثبت‌نام..." : "ایجاد حساب کاربری"}
                </Button>
            </FieldGroup>
        </form>
    );
};

export default SignupForm;
