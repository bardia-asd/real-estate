"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { SellInput, SellValues } from "@/lib/validation/sell";
import { cn } from "cn";
import { CloudUpload, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

const fileKey = (f: File) => `${f.name}-${f.size}-${f.lastModified}`;

export const Preview = ({ file }: { file: File }) => {
    const [src, setSrc] = useState<string>();

    useEffect(() => {
        const url = URL.createObjectURL(file);
        setSrc(url);
        return () => URL.revokeObjectURL(url);
    }, [file]);

    if (!src) return null;

    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={file.name} className="size-full object-cover" />;
};

const ImagesStep = () => {
    const { control, trigger } = useFormContext<
        SellInput,
        unknown,
        SellValues
    >();
    const [isDragging, setIsDragging] = useState(false);

    return (
        <Controller
            name="images"
            control={control}
            render={({ field, fieldState }) => {
                const files = field.value ?? [];

                const update = (next: File[]) => {
                    field.onChange(next);
                    void trigger("images");
                };

                const addFiles = (list: FileList | null) => {
                    const keys = new Set(files.map(fileKey));
                    const added = Array.from(list ?? []).filter(
                        (f) => !keys.has(fileKey(f)),
                    );
                    if (added.length) update([...files, ...added]);
                };

                const errors = Array.isArray(fieldState.error)
                    ? fieldState.error.filter(Boolean)
                    : [fieldState.error];

                return (
                    <Field data-invalid={fieldState.invalid}>
                        <div
                            onDragOver={(e) => {
                                e.preventDefault();
                                setIsDragging(true);
                            }}
                            onDragLeave={(e) => {
                                if (
                                    !e.currentTarget.contains(
                                        e.relatedTarget as Node,
                                    )
                                )
                                    setIsDragging(false);
                            }}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                addFiles(e.dataTransfer.files);
                            }}
                            className={cn(
                                "flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/25 bg-muted/10 px-5 py-9 text-center",
                                isDragging && "border-primary bg-primary/5",
                            )}>
                            <CloudUpload className="mb-3 size-6" />
                            <h3 className="text-sm font-semibold">
                                تصاویر ملک را اینجا رها کنید
                            </h3>
                            <p className="mt-2 text-xs text-muted-foreground">
                                JPG، PNG یا WebP، حداکثر ۵ مگابایت. اولین تصویر،
                                تصویر اصلی است.
                            </p>

                            <input
                                id="property-images"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                className="sr-only"
                                onChange={(e) => {
                                    addFiles(e.target.files);
                                    e.target.value = "";
                                }}
                            />
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                                className="mt-4">
                                <label htmlFor="property-images">
                                    انتخاب فایل
                                </label>
                            </Button>
                        </div>

                        <FieldError errors={errors} />

                        {files.length > 0 && (
                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                                {files.map((file, index) => (
                                    <div
                                        key={fileKey(file)}
                                        className="relative aspect-square overflow-hidden rounded-lg border">
                                        <Preview file={file} />

                                        {index === 0 && (
                                            <Badge className="absolute bottom-2 inset-s-2">
                                                تصویر اصلی
                                            </Badge>
                                        )}

                                        <Button
                                            type="button"
                                            variant="secondary"
                                            size="icon"
                                            aria-label="حذف تصویر"
                                            className="absolute inset-e-2 top-2 size-7"
                                            onClick={() =>
                                                update(
                                                    files.filter(
                                                        (f) => f !== file,
                                                    ),
                                                )
                                            }>
                                            <X className="size-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Field>
                );
            }}
        />
    );
};

export default ImagesStep;
