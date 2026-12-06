"use client";

import { bookAppointment } from "@/actions/viewing-request";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { TIME_SLOTS } from "@/constants/properties";
import { formatTime } from "@/lib/format";
import {
    apointmentSchema,
    AppointmentFormValues,
} from "@/lib/validation/appointment";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

type DayOption = {
    value: string;
    weekday: string;
    day: string;
    month: string;
};

const toLocalISO = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const getNextDays = () => {
    const weekdayFmt = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
    });
    const dayFmt = new Intl.DateTimeFormat("fa-IR", {
        day: "numeric",
    });
    const monthFmt = new Intl.DateTimeFormat("fa-IR", {
        month: "long",
    });

    const dates: DayOption[] = [];
    const today = new Date();

    while (dates.length < 8) {
        today.setDate(today.getDate() + 1);
        if (today.getDate() === 5) continue;

        dates.push({
            value: toLocalISO(today),
            weekday: weekdayFmt.format(today),
            day: dayFmt.format(today),
            month: monthFmt.format(today),
        });
    }

    return dates;
};

const ViewingAppointmentForm = ({ propertyId }: { propertyId: string }) => {
    const router = useRouter();
    const pathname = usePathname();
    const {
        register,
        handleSubmit,
        setError,
        control,
        reset,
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

    const days = getNextDays();

    const onSubmit = async (data: AppointmentFormValues) => {
        const res = await bookAppointment(data);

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
                        <Controller
                            name="date"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLegend>
                                        تاریخ بازدید
                                        <span className="text-destructive text-xs mr-1">
                                            (الزامی)
                                        </span>
                                    </FieldLegend>

                                    <ToggleGroup
                                        type="single"
                                        className="grid grid-cols-4"
                                        value={field.value}
                                        onValueChange={(v) =>
                                            v && field.onChange(v)
                                        }>
                                        {days.map((d) => (
                                            <ToggleGroupItem
                                                key={d.value}
                                                value={d.value}
                                                variant="outline"
                                                className="flex flex-col h-auto py-2">
                                                <span className="text-xs opacity-70">
                                                    {d.weekday}
                                                </span>
                                                <span className="font-bold text-sm">
                                                    {d.day}
                                                </span>
                                                <span className="text-xs opacity-70">
                                                    {d.month}
                                                </span>
                                            </ToggleGroupItem>
                                        ))}
                                    </ToggleGroup>
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="time"
                            control={control}
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLegend>
                                        ساعت بازدید
                                        <span className="text-destructive text-xs mr-1">
                                            (الزامی)
                                        </span>
                                    </FieldLegend>
                                    <ToggleGroup
                                        type="single"
                                        className="grid grid-cols-4"
                                        value={field.value}
                                        onValueChange={(v) =>
                                            v && field.onChange(v)
                                        }>
                                        {TIME_SLOTS.map((t) => (
                                            <ToggleGroupItem
                                                key={t}
                                                value={t}
                                                variant="outline">
                                                {formatTime(t)}
                                            </ToggleGroupItem>
                                        ))}
                                    </ToggleGroup>{" "}
                                    {fieldState.invalid && (
                                        <FieldError
                                            errors={[fieldState.error]}
                                        />
                                    )}
                                </Field>
                            )}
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
