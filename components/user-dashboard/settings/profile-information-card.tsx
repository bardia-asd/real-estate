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
import { Input } from "@/components/ui/input";
import { updateProfile } from "@/lib/actions/profile";
import { profileSchema, ProfileValues } from "@/lib/validation/auth";
import { UserProfile } from "@/types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ProfileInformationCard = ({ profile }: { profile: UserProfile }) => {
    const {
        register,
        handleSubmit,
        setError,
        reset,
        formState: { errors, isSubmitting, isDirty },
    } = useForm({
        defaultValues: {
            name: profile.name,
            phone: profile.phone ?? "",
            email: profile.email,
        },
        resolver: zodResolver(profileSchema),
    });

    const onSubmit = async (data: ProfileValues) => {
        const res = await updateProfile(data);

        if (res.error) {
            setError("root.server", {
                type: "server",
                message: res.error,
            });
            return;
        }

        toast.success("تغییرات ذخیره شد.");
        reset(data);
    };

    return (
        <Card>
            <CardHeader className="border-b">
                <CardTitle>اطلاعات شخصی</CardTitle>
                <CardDescription>
                    نام، شماره موبایل و ایمیل حساب شما.
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <FieldGroup className="grid sm:grid-cols-2">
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

                            <Field data-invalid={!!errors.phone}>
                                <FieldLabel htmlFor="phone">
                                    شماره تماس
                                </FieldLabel>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="09123456789"
                                    className="h-10 rounded-md"
                                    dir="ltr"
                                    aria-invalid={!!errors.phone}
                                    {...register("phone")}
                                />
                                <FieldError errors={[errors.phone]} />
                            </Field>
                        </FieldGroup>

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

                        <FieldError
                            className="mt-4"
                            errors={[errors.root?.server]}
                        />
                    </FieldGroup>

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

export default ProfileInformationCard;
