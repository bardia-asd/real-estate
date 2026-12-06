import Image from "next/image";
import Link from "next/link";
import SigninForm from "@/components/auth/signin-form";
import { Button } from "@/components/ui/button";

const SigninPage = () => {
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
                    ورود به حساب کاربری
                </h1>
                <p className="text-sm text-muted-foreground">
                    برای ادامه، ایمیل و رمز عبور خود را وارد کنید.
                </p>
            </header>

            <SigninForm />

            <p className="text-center text-sm text-muted-foreground">
                حساب کاربری ندارید؟
                <Button asChild variant="link">
                    <Link href="/signup">ثبت‌نام کنید</Link>
                </Button>
            </p>
        </div>
    );
};

export default SigninPage;
