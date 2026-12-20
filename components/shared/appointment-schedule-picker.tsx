"use client";

import { getNextDays } from "@/lib/appointment-days";
import { Field, FieldError, FieldGroup, FieldLegend } from "../ui/field";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";
import { TIME_SLOTS } from "@/constants/properties";
import { formatTime } from "@/lib/format";

type Props = {
    date: string;
    time: string;
    onDateChange: (value: string) => void;
    onTimeChange: (value: string) => void;
    dateError?: string;
    timeError?: string;
};

const AppointmentSchedulePicker = ({
    date,
    time,
    onDateChange,
    onTimeChange,
    dateError,
    timeError,
}: Props) => {
    const days = getNextDays();

    return (
        <FieldGroup>
            <Field data-invalid={!!dateError}>
                <FieldLegend>
                    تاریخ بازدید
                    <span className="text-destructive text-xs mr-1">
                        (الزامی)
                    </span>
                </FieldLegend>
                <ToggleGroup
                    type="single"
                    className="grid grid-cols-4"
                    value={date}
                    onValueChange={(v) => v && onDateChange(v)}>
                    {days.map((d) => (
                        <ToggleGroupItem
                            key={d.value}
                            value={d.value}
                            variant="outline"
                            className="flex flex-col h-auto py-2">
                            <span className="text-xs opacity-70">
                                {d.weekday}
                            </span>
                            <span className="font-bold text-sm">{d.day}</span>
                            <span className="text-xs opacity-70">
                                {d.month}
                            </span>
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>
                {dateError && <FieldError errors={[{ message: dateError }]} />}
            </Field>

            <Field data-invalid={!!timeError}>
                <FieldLegend>
                    ساعت بازدید
                    <span className="text-destructive text-xs mr-1">
                        (الزامی)
                    </span>
                </FieldLegend>
                <ToggleGroup
                    type="single"
                    className="grid grid-cols-4"
                    value={time}
                    onValueChange={(v) => v && onTimeChange(v)}>
                    {TIME_SLOTS.map((t) => (
                        <ToggleGroupItem key={t} value={t} variant="outline">
                            {formatTime(t)}
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>
                {timeError && <FieldError errors={[{ message: timeError }]} />}
            </Field>
        </FieldGroup>
    );
};

export default AppointmentSchedulePicker;
