"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { changePassword } from "@/lib/actions/auth";
import {
    changePasswordSchema,
    ChangePasswordValues,
} from "@/lib/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { ComponentProps, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type PasswordFieldProps = ComponentProps<typeof InputGroupInput> & {
    id: string;
    label: string;
    error?: { message?: string };
};

const PasswordField = ({ id, label, error, ...props }: PasswordFieldProps) => {
    const [show, setShow] = useState(false);

    return (
        <Field data-invalid={!!error}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>

            <InputGroup className="h-12 ps-1">
                <InputGroupInput
                    {...props}
                    id={id}
                    type={show ? "text" : "password"}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                />
                <InputGroupAddon align="inline-end">
                    <InputGroupButton
                        type="button"
                        className="size-8"
                        onClick={() => setShow((v) => !v)}
                        aria-label={
                            show ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                        }
                        aria-pressed={show}>
                        {show ? <EyeOff /> : <Eye />}
                    </InputGroupButton>
                </InputGroupAddon>
            </InputGroup>

            <FieldError id={`${id}-error`} errors={[error]} />
        </Field>
    );
};

const ChangePasswordCard = () => {
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting, isDirty },
    } = useForm<ChangePasswordValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const onSubmit = async (data: ChangePasswordValues) => {
        const res = await changePassword(data);

        if ("error" in res) {
            setError("root.server", { type: "server", message: res.error });
            return;
        }

        reset();
        toast.success("رمز عبور با موفقیت تغییر کرد.");
    };

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>تغییر رمز عبور</CardTitle>
                <CardDescription>
                    برای امنیت بیشتر از رمزی قوی و منحصربه‌فرد استفاده کنید.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <PasswordField
                            id="currentPassword"
                            label="رمز عبور فعلی"
                            autoComplete="current-password"
                            placeholder="رمز عبور فعلی"
                            error={errors.currentPassword}
                            {...register("currentPassword")}
                        />

                        <FieldGroup className="grid sm:grid-cols-2">
                            <PasswordField
                                id="newPassword"
                                label="رمز عبور جدید"
                                autoComplete="new-password"
                                placeholder="رمز عبور جدید"
                                error={errors.newPassword}
                                {...register("newPassword")}
                            />
                            <PasswordField
                                id="confirmPassword"
                                label="تکرار رمز جدید"
                                autoComplete="new-password"
                                placeholder="تکرار رمز عبور جدید"
                                error={errors.confirmPassword}
                                {...register("confirmPassword")}
                            />
                        </FieldGroup>
                    </FieldGroup>

                    <FieldError
                        className="mt-4"
                        errors={[errors.root?.server]}
                    />

                    <CardFooter className="mt-7">
                        <Button
                            type="submit"
                            size="lg"
                            disabled={!isDirty || isSubmitting}>
                            {isSubmitting ? "در حال ذخیره..." : "ذخیره تغییرات"}
                        </Button>
                    </CardFooter>
                </form>
            </CardContent>
        </Card>
    );
};

export default ChangePasswordCard;
