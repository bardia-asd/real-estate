"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CalendarX2, TriangleAlert } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { cancelAppointment } from "@/lib/actions/viewing-request";

const AppointmentCancelDialog = ({
    appointmentId,
}: {
    appointmentId: string;
}) => {
    const [open, setOpen] = useState(false);
    const [isPending, setIsPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleCancel = async () => {
        setIsPending(true);
        setError(null);

        const res = await cancelAppointment(appointmentId);

        setIsPending(false);

        if (res.error) {
            setError(res.error);
            return;
        }

        toast.success("درخواست بازدید لغو شد.");
        setOpen(false);
    };

    return (
        <AlertDialog
            open={open}
            onOpenChange={(o) => {
                if (isPending) return;
                setOpen(o);
                if (!o) setError(null);
            }}>
            <AlertDialogTrigger asChild>
                <Button
                    size="lg"
                    variant="outline"
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30">
                    <CalendarX2 />
                    لغو بازدید
                </Button>
            </AlertDialogTrigger>

            <AlertDialogContent className="sm:max-w-md">
                <AlertDialogHeader className="items-center text-center sm:text-center">
                    <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <TriangleAlert className="size-6" />
                    </div>
                    <AlertDialogTitle className="mt-2 text-lg">
                        لغو درخواست بازدید
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-right">
                        آیا از لغو این درخواست بازدید مطمئن هستید؟ پس از لغو،
                        برای بازدید دوباره باید درخواست جدیدی ثبت کنید.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                {error && (
                    <p
                        role="alert"
                        className="rounded-md bg-destructive/10 px-3 py-2 text-center text-sm text-destructive">
                        {error}
                    </p>
                )}

                <AlertDialogFooter className="gap-2 sm:justify-stretch">
                    <AlertDialogAction
                        size="lg"
                        variant="destructive"
                        onClick={(e) => {
                            e.preventDefault(); // keep the dialog open until the action finishes
                            handleCancel();
                        }}
                        disabled={isPending}
                        className="flex-1 bg-destructive text-white hover:bg-destructive/90">
                        {isPending ? "در حال لغو..." : "بله، لغو شود"}
                    </AlertDialogAction>
                    <AlertDialogCancel
                        size="lg"
                        disabled={isPending}
                        className="flex-1">
                        انصراف
                    </AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default AppointmentCancelDialog;
