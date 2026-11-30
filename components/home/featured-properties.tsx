import { getFeaturedProperties } from "@/services/properties";
import SectionHeader from "../section-header";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Shell from "../ui/shell";
import PropertyGrid from "../property/property-gird";

const FeaturedProperties = async () => {
    const properties = await getFeaturedProperties();

    return (
        <section className="py-14 lg:py-28" aria-labelledby="featured-heading">
            <Shell>
                <SectionHeader
                    id="featured-heading"
                    eyebrow="املاک ویژه"
                    title="جدیدترین ملک‌های منتخب"
                    description="مجموعه‌ای از بهترین ملک‌ها که توسط تیم ما انتخاب شده‌اند."
                    action={
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="rounded-full px-5">
                            <Link href="/properties">
                                مشاهده همه
                                <ArrowLeft
                                    aria-hidden="true"
                                    className="size-4"
                                />
                            </Link>
                        </Button>
                    }
                />
                <PropertyGrid
                    properties={properties}
                    columns={4}
                    className="mt-10 lg:mt-12"
                />
            </Shell>
        </section>
    );
};

export default FeaturedProperties;
