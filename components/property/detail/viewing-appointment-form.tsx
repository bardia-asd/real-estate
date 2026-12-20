"use client";

import { bookAppointment } from "@/lib/actions/viewing-request";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuthRedirect } from "@/hooks/use-auth-redirect";
import {
    apointmentSchema,
    AppointmentFormValues,
} from "@/lib/validation/appointment";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import AppointmentSchedulePicker from "@/components/shared/appointment-schedule-picker";

const ViewingAppointmentForm = ({ propertyId }: { propertyId: string }) => {
    const {
        register,
        handleSubmit,
        setError,
        reset,
        control,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<AppointmentFormValues>({
        resolver: zodResolver(apointmentSchema),
        defaultValues: {
            propertyId,
            date: "",
            time: "",
            name: "",
            phone: "",
            email: "",
        },
    });
    const { redirectToSignin } = useAuthRedirect();

    const date = useWatch({ control, name: "date" });
    const time = useWatch({ control, name: "time" });

    const onSubmit = async (data: AppointmentFormValues) => {
        const res = await bookAppointment(data);

        if (res.error === "unauthenticated") {
            redirectToSignin();
            return;
        }

        if (res.error) {
            setError("root.server", { type: "server", message: res.error });
            return;
        }

        reset({
            propertyId,
            name: data.name,
            phone: data.phone,
            email: data.email,
            date: data.date,
            time: data.time,
        });
        toast.success("درخواست شما با موفقیت ثبت شد.");
    };

    return (
        <Card>
            <CardHeader>
                <h3 className="text-lg font-bold text-primary">
                    درخواست بازدید از ملک
                </h3>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <AppointmentSchedulePicker
                            date={date}
                            time={time}
                            onDateChange={(v) =>
                                setValue("date", v, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                            onTimeChange={(v) =>
                                setValue("time", v, {
                                    shouldValidate: true,
                                    shouldDirty: true,
                                })
                            }
                            dateError={errors.date?.message}
                            timeError={errors.time?.message}
                        />

                        <FieldGroup className="pt-3.5 border-t">
                            <Field data-invalid={!!errors.name}>
                                <FieldLabel htmlFor="name">
                                    نام و نام خانوادگی
                                    <span className="text-destructive text-xs">
                                        (الزامی)
                                    </span>
                                </FieldLabel>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="علی محمدی"
                                    className="h-10 rounded-md"
                                    aria-invalid={!!errors.name}
                                    {...register("name")}
                                />
                                <FieldError errors={[errors.name]} />
                            </Field>

                            <Field data-invalid={!!errors.phone}>
                                <FieldLabel htmlFor="phone">
                                    شماره تماس
                                    <span className="text-destructive text-xs">
                                        (الزامی)
                                    </span>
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

                            <Field data-invalid={!!errors.email}>
                                <FieldLabel htmlFor="email">ایمیل</FieldLabel>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="example@email.com"
                                    className="h-10 rounded-md"
                                    dir="ltr"
                                    aria-invalid={!!errors.email}
                                    {...register("email")}
                                />
                                <FieldError errors={[errors.email]} />
                            </Field>
                        </FieldGroup>

                        <FieldError errors={[errors.root?.server]} />

                        <Button size="lg" type="submit" disabled={isSubmitting}>
                            {isSubmitting
                                ? "در حال ثبت درخواست..."
                                : "ثبت درخواست بازدید"}
                        </Button>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    );
};

export default ViewingAppointmentForm;
