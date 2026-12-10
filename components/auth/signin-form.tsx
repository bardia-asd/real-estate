"use client";

import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { signinSchema, SigninValues } from "@/lib/validation/auth";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { signin } from "@/lib/actions/auth";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";

const SigninForm = () => {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<SigninValues>({ resolver: zodResolver(signinSchema) });
    const { redirectAfterSignin } = useAuthRedirect();

    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = async (data: SigninValues) => {
        const res = await signin(data);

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
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="فرم ورود">
            <FieldGroup>
                {/* Email or phone */}
                <Field data-invalid={!!errors.email}>
                    <FieldLabel htmlFor="email">ایمیل</FieldLabel>

                    <Input
                        dir="ltr"
                        id="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="example@email.com"
                        className="h-12"
                        aria-invalid={!!errors.email}
                        aria-describedby={
                            errors.email ? "email-error" : undefined
                        }
                        {...register("email")}
                    />

                    <FieldError errors={[errors.email]} />
                </Field>

                {/* Password */}
                <Field data-invalid={!!errors.password}>
                    <FieldLabel
                        htmlFor="password"
                        className="flex items-center justify-between">
                        رمز عبور
                    </FieldLabel>

                    <InputGroup className="h-12 ps-1">
                        <InputGroupInput
                            id="password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="current-password"
                            placeholder="رمز عبور خود را وارد کنید"
                            aria-invalid={!!errors.password}
                            aria-describedby={
                                errors.password ? "password-error" : undefined
                            }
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

                <FieldError errors={[errors.root?.server]} />

                <Button
                    type="submit"
                    size="lg"
                    className="h-12"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}>
                    {isSubmitting ? "در حال ورود..." : "ورود"}
                </Button>
            </FieldGroup>
        </form>
    );
};

export default SigninForm;
