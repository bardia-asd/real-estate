"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { deleteAvatar, uploadAvatar } from "@/lib/actions/profile";
import {
    Camera,
    ImagePlus,
    Trash2,
    Upload,
    CheckCircle2,
    Loader2,
} from "lucide-react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

type Props = {
    avatarUrl: string | null;
    name: string;
};

const EXTENSIONS: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

const MAX_SIZE = 2 * 1024 * 1024;

const ChangeAvatarCard = ({ avatarUrl, name }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isPending, setIsPending] = useState(false);

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const openPicker = () => inputRef.current?.click();

    const handleSelect = (e: ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        e.target.value = "";
        if (!selected) return;

        if (!EXTENSIONS[selected.type]) return setError("فرمت فایل مجاز نیست.");
        if (selected.size > MAX_SIZE)
            return setError("حجم فایل بیشتر از ۲ مگابایت است.");

        setError(null);
        setFile(selected);
        setPreview(URL.createObjectURL(selected));
    };

    const handleSave = async () => {
        if (!file) return;

        setIsPending(true);

        try {
            const formData = new FormData();
            formData.append("avatar", file);

            const { error } = await uploadAvatar(formData);

            if (error) {
                setError(error);
                toast.error(error);
                return;
            }

            setError(null);
            setFile(null);
            toast.success("تصویر پروفایل با موفقیت تغییر کرد.");
        } catch {
            toast.error("خطایی در بارگذاری تصویر رخ داد.");
        } finally {
            setIsPending(false);
        }
    };

    const handleDelete = async () => {
        setIsPending(true);

        try {
            const { error } = await deleteAvatar();

            if (error) {
                setError(error);
                toast.error(error);
                return;
            }

            setError(null);
            setFile(null);
            setPreview(null);

            toast.success("تصویر پروفایل با موفقیت حذف شد.");
        } catch {
            toast.error("خطایی در حذف تصویر رخ داد.");
        } finally {
            setIsPending(false);
        }
    };

    return (
        <Card>
            <CardHeader className="border-b ">
                <CardTitle>تصویر پروفایل</CardTitle>
                <CardDescription>
                    تصویر حساب کاربری خود را تغییر دهید یا حذف کنید.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 pt-6">
                <div className="flex flex-col items-center gap-5 rounded-xl border border-dashed bg-muted/20 p-6 sm:flex-row sm:p-7">
                    {/* Avatar */}
                    <div className="relative shrink-0">
                        <Avatar className="size-28 border-4 border-background shadow-md ring-1 ring-border">
                            <AvatarImage
                                src={preview ?? avatarUrl ?? undefined}
                                alt={name}
                                className="object-cover"
                            />
                            <AvatarFallback className="bg-primary/10 text-3xl font-semibold text-primary">
                                {name.trim().slice(0, 1)}
                            </AvatarFallback>
                        </Avatar>

                        <button
                            type="button"
                            aria-label="انتخاب تصویر جدید"
                            onClick={openPicker}
                            disabled={isPending}
                            className="absolute bottom-0 inset-e-0 flex size-9 items-center justify-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            <Camera className="size-4" />
                        </button>
                    </div>

                    {/* Avatar information */}
                    <div className="min-w-0 flex-1 space-y-3 text-center sm:text-start">
                        <div className="space-y-1">
                            <p className="font-semibold">{name}</p>

                            <p className="text-sm text-muted-foreground">
                                {file
                                    ? "تصویر جدید آماده ذخیره است."
                                    : "یک تصویر مناسب برای پروفایل خود انتخاب کنید."}
                            </p>
                        </div>

                        <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                            {["JPG", "PNG", "WebP"].map((item) => (
                                <span
                                    key={item}
                                    className="rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground">
                                    {item}
                                </span>
                            ))}
                            <span className="rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground">
                                حداکثر ۲ مگابایت
                            </span>
                        </div>

                        {file && (
                            <div className="flex min-w-0 items-center justify-center gap-2 text-sm sm:justify-start">
                                <ImagePlus className="size-4 shrink-0 text-primary" />
                                <span className="truncate font-medium">
                                    {file.name}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Select image */}
                    <input
                        ref={inputRef}
                        type="file"
                        accept={Object.keys(EXTENSIONS).join(",")}
                        onChange={handleSelect}
                        className="hidden"
                    />

                    <Button
                        type="button"
                        variant="outline"
                        onClick={openPicker}
                        disabled={isPending}
                        className="w-full shrink-0 sm:w-auto">
                        <ImagePlus className="size-4" />
                        {file ? "تغییر تصویر" : "انتخاب تصویر"}
                    </Button>
                </div>

                {/* Error */}
                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        {error}
                    </div>
                )}

                {/* Image selection status */}
                {file && (
                    <div className="flex items-center justify-between gap-3 rounded-lg bg-primary/5 px-4 py-3">
                        <div className="flex items-center gap-2 text-sm text-primary">
                            <CheckCircle2 className="size-4 shrink-0" />
                            <span>تصویر جدید انتخاب شده است.</span>
                        </div>

                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                setFile(null);
                                setPreview(null);
                                setError(null);
                            }}
                            disabled={isPending}>
                            انصراف
                        </Button>
                    </div>
                )}
            </CardContent>

            <CardFooter className="flex-col-reverse gap-3 border-t bg-muted/10 px-6 py-4 sm:flex-row sm:justify-between">
                <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    onClick={handleDelete}
                    disabled={!avatarUrl || isPending}
                    className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive sm:w-auto">
                    <Trash2 className="size-4" />
                    حذف تصویر
                </Button>

                <Button
                    type="button"
                    size="lg"
                    onClick={handleSave}
                    disabled={!file || isPending}
                    className="w-full sm:w-auto">
                    {isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <Upload className="size-4" />
                    )}
                    {isPending ? "در حال ذخیره..." : "ذخیره تصویر"}
                </Button>
            </CardFooter>
        </Card>
    );
};

export default ChangeAvatarCard;
