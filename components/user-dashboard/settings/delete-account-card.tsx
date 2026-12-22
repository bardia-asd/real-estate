"use client";

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { deleteAccount } from "@/lib/actions/auth";
import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

const CONFIRM_PHRASE = "حذف حساب";

const DeleteAccountCard = () => {
    const [confirmText, setConfirmText] = useState("");
    const [error, setError] = useState("");
    const [isPending, startTransition] = useTransition();

    const isConfirmed = confirmText.trim() === CONFIRM_PHRASE;

    const handleDelete = () => {
        if (!isConfirmed) return;

        setError("");

        startTransition(async () => {
            const res = await deleteAccount();
            if (res?.error) setError(res.error);
        });
    };

    return (
        <Card className="overflow-hidden border-destructive/60">
            <CardHeader className="space-y-2">
                <div className="flex items-center gap-2">
                    <div className="flex size-9 items-center justify-center rounded-lg border border-destructive/30 text-destructive">
                        <Trash2 className="size-5" />
                    </div>
                    <CardTitle className="text-destructive">حذف حساب</CardTitle>
                </div>

                <CardDescription>
                    حساب کاربری و تمام اطلاعات مرتبط با آن برای همیشه حذف خواهند
                    شد. این عملیات قابل بازگشت نیست.
                </CardDescription>
            </CardHeader>

            <CardFooter className="border-t border-destructive/20 pt-4">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-destructive hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive">
                            <Trash2 />
                            حذف حساب
                        </Button>
                    </AlertDialogTrigger>

                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>مطمئن هستید؟</AlertDialogTitle>
                            <AlertDialogDescription>
                                این کار قابل بازگشت نیست. برای تأیید، رمز عبور
                                خود را وارد کنید.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <Field data-invalid={!!error}>
                            <FieldLabel
                                htmlFor="delete-confirm"
                                className="block">
                                برای تأیید، عبارت زیر را وارد کنید:{" "}
                                <span className="font-bold text-destructive">
                                    {CONFIRM_PHRASE}
                                </span>
                            </FieldLabel>
                            <Input
                                id="delete-confirm"
                                autoComplete="off"
                                className="h-11"
                                placeholder={CONFIRM_PHRASE}
                                aria-invalid={!!error}
                                value={confirmText}
                                onChange={(e) => setConfirmText(e.target.value)}
                            />
                            {error && <FieldError>{error}</FieldError>}
                        </Field>

                        <AlertDialogFooter>
                            <AlertDialogCancel size="lg" disabled={isPending}>
                                انصراف
                            </AlertDialogCancel>
                            <Button
                                size="lg"
                                variant="outline"
                                className="text-destructive hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
                                onClick={handleDelete}
                                disabled={!confirmText || isPending}>
                                {isPending ? "در حال حذف..." : "حذف دائمی"}
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardFooter>
        </Card>
    );
};

export default DeleteAccountCard;
