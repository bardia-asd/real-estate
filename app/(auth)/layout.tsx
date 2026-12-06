import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr]">
            <div className="relative hidden lg:block">
                <Image
                    src="/hero.webp"
                    alt="ویلای مدرن با استخر و چشم‌انداز دریا و شهر هنگام غروب"
                    fill
                    priority
                    sizes="40vw"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-l from-primary/90 via-primary/50 to-transparent" />

                {/* Overlay content */}
                <div className="absolute inset-0 flex flex-col justify-between p-10 text-primary-foreground">
                    {/* Logo: top right */}
                    <Link href="/" aria-label="صفحه اصلی">
                        <Image
                            src="/logo-footer.svg"
                            alt="لوگو"
                            width={140}
                            height={40}
                            className="h-10 w-auto"
                        />
                    </Link>

                    {/* Text: bottom right */}
                    <div className="max-w-sm space-y-3">
                        <p className="text-sm font-medium opacity-80">
                            {/* subtitle */}
                            خانه رویاهایتان را پیدا کنید
                        </p>
                        <h2 className="text-3xl font-bold leading-snug">
                            {/* title */}
                            اولین قدم برای ساختن یک زندگی بهتر
                        </h2>
                        <p className="text-sm leading-7 opacity-90">
                            {/* description */}
                            با ثبت‌نام در کاشانه، به هزاران ملک معتبر دسترسی
                            پیدا کنید، آگهی‌های مورد علاقه‌تان را ذخیره کنید و
                            مستقیم با مشاوران املاک در ارتباط باشید.
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-center p-6">
                <div className="w-full max-w-md">{children}</div>
            </div>
        </main>
    );
}
