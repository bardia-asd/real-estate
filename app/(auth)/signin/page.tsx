import Image from "next/image";
import Link from "next/link";
import SigninForm from "@/components/auth/signin-form";
import { Button } from "@/components/ui/button";
import { Suspense } from "react";

type SearchParams = { searchParams: Promise<{ next?: string }> };

const SigninPage = ({ searchParams }: SearchParams) => {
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

            <Suspense>
                <SigninForm />
            </Suspense>

            <Suspense fallback={<SignupLink href="/signup" />}>
                <SignupLinkWithNext searchParams={searchParams} />
            </Suspense>
        </div>
    );
};

async function SignupLinkWithNext({ searchParams }: SearchParams) {
    const { next } = await searchParams;
    const safeNext = next
        ? `/signup?next=${encodeURIComponent(next)}`
        : "/signup";
    return <SignupLink href={safeNext} />;
}

function SignupLink({ href }: { href: string }) {
    return (
        <p className="text-center text-sm text-muted-foreground">
            حساب کاربری ندارید؟{" "}
            <Button variant="link">
                <Link href={href}>ثبت نام</Link>
            </Button>
        </p>
    );
}

export default SigninPage;
