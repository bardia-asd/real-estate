export type DayOption = {
    value: string;
    weekday: string;
    day: string;
    month: string;
};

const toLocalISO = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const getNextDays = (count = 8): DayOption[] => {
    const weekdayFmt = new Intl.DateTimeFormat("fa-IR", { weekday: "long" });
    const dayFmt = new Intl.DateTimeFormat("fa-IR", { day: "numeric" });
    const monthFmt = new Intl.DateTimeFormat("fa-IR", { month: "long" });

    const dates: DayOption[] = [];
    const cursor = new Date();

    while (dates.length < count) {
        cursor.setDate(cursor.getDate() + 1);
        if (cursor.getDay() === 5) continue; // Friday

        dates.push({
            value: toLocalISO(cursor),
            weekday: weekdayFmt.format(cursor),
            day: dayFmt.format(cursor),
            month: monthFmt.format(cursor),
        });
    }
    return dates;
};

export const splitScheduledAtUTC = (iso: string) => {
    const s = new Date(iso).toISOString();
    return { date: s.slice(0, 10), time: s.slice(11, 16) };
};
