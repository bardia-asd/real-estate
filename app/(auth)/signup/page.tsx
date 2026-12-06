import SignupForm from "@/components/auth/signup-form";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const SignupPage = () => {
    return (
        <div className="space-y-6">
            <div className="lg:hidden">
                <Link href="/" aria-label="صفحه اصلی">
                    <Image
                        src="/logo.svg"
                        alt="لوگو"
                        width={140}
                        height={40}
                        className="h-10 w-auto"
                    />
                </Link>
            </div>

            <header className="space-y-2">
                <h1 className="text-2xl font-bold text-primary">
                    ایجاد حساب کاربری
                </h1>
                <p className="text-sm text-muted-foreground">
                    به کاشانه بپیوندید و ملک رویایی خود را پیدا کنید، یا آگهی
                    ملک خود را ثبت کنید.
                </p>
            </header>

            <SignupForm />

            <p className="text-center text-sm text-muted-foreground">
                قبلاً ثبت‌نام کرده‌اید؟
                <Button asChild variant="link">
                    <Link href="/signin">ورود</Link>
                </Button>
            </p>
        </div>
    );
};

export default SignupPage;
