"use client";

import AppointmentSchedulePicker from "@/components/shared/appointment-schedule-picker";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { FieldError } from "@/components/ui/field";
import { rescheduleAppointment } from "@/lib/actions/viewing-request";
import { splitScheduledAtUTC } from "@/lib/appointment-days";
import { formatTime } from "@/lib/format";
import {
    RescheduleFormValues,
    rescheduleSchema,
} from "@/lib/validation/appointment";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { ArrowLeft, CalendarClock } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

type Props = { appointmentId: string; scheduledAt: string };

const formatDay = (date: string) =>
    new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long",
    }).format(new Date(`${date}T00:00:00`));

const AppointmentRescheduleDialog = ({ appointmentId, scheduledAt }: Props) => {
    const [open, setOpen] = useState(false);

    const { date: initialDate, time: initialTime } =
        splitScheduledAtUTC(scheduledAt);

    const {
        handleSubmit,
        setValue,
        setError,
        reset,
        control,
        formState: { errors, isSubmitting, isDirty },
    } = useForm<RescheduleFormValues>({
        resolver: zodResolver(rescheduleSchema),
        defaultValues: {
            appointmentId: appointmentId,
            date: initialDate,
            time: initialTime,
        },
    });

    const date = useWatch({ control, name: "date" });
    const time = useWatch({ control, name: "time" });

    const onSubmit = async (data: RescheduleFormValues) => {
        const res = await rescheduleAppointment(data);

        if (res.error) {
            setError("root.server", { type: "server", message: res.error });
            return;
        }

        toast.success("زمان بازدید تغییر کرد.");
        setOpen(false);
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(o) => {
                setOpen(o);
                reset({
                    appointmentId,
                    date: initialDate,
                    time: initialTime,
                });
            }}>
            <DialogTrigger asChild>
                <Button size="lg" variant="outline">
                    <CalendarClock className="size-4" />
                    تغییر زمان
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg">
                <DialogHeader className="items-center text-center sm:text-center">
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <CalendarClock className="size-6" />
                    </div>
                    <DialogTitle className="mt-2 text-lg">
                        تغییر زمان بازدید
                    </DialogTitle>
                    <DialogDescription>
                        تاریخ و ساعت جدید را انتخاب کنید.
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    {/* current vs new */}
                    <div className="flex items-center justify-between gap-2 rounded-xl border bg-muted/40 p-3 text-sm">
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">
                                زمان فعلی
                            </p>
                            <p className="truncate font-medium">
                                {formatDay(initialDate)}،{" "}
                                {formatTime(initialTime)}
                            </p>
                        </div>

                        <ArrowLeft className="size-4 shrink-0 text-muted-foreground" />

                        <div className="min-w-0 text-end">
                            <p className="text-xs text-muted-foreground">
                                زمان جدید
                            </p>
                            <p
                                className={cn(
                                    "truncate font-medium",
                                    isDirty
                                        ? "text-primary"
                                        : "text-muted-foreground",
                                )}>
                                {date && time
                                    ? `${formatDay(date)}، ${formatTime(time)}`
                                    : "—"}
                            </p>
                        </div>
                    </div>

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

                    <FieldError errors={[errors.root?.server]} />

                    <DialogFooter className="gap-2 sm:justify-stretch">
                        <Button
                            type="submit"
                            size="lg"
                            disabled={isSubmitting || !isDirty}
                            className="flex-1">
                            {isSubmitting ? "در حال ثبت..." : "ثبت زمان جدید"}
                        </Button>
                        <DialogClose asChild>
                            <Button type="button" size="lg" variant="outline">
                                انصراف
                            </Button>
                        </DialogClose>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default AppointmentRescheduleDialog;
