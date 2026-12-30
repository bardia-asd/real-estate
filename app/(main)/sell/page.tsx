import SectionHeader from "@/components/section-header";
import SellWizard from "@/components/sell/sell-wizard";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Shell from "@/components/ui/shell";
import { getNeighborhoods } from "@/services/neighborhoods";
import { getAmenities } from "@/services/properties";

const SellPage = async () => {
    const [neighborhoods, amenities] = await Promise.all([
        getNeighborhoods(),
        getAmenities(),
    ]);

    return (
        <>
            <div className="border-b bg-muted">
                <Shell className="py-8 lg:py-10">
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbLink href="/">خانه</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>ثبت آگهی</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    {/* Main page title and description */}
                    <SectionHeader
                        as="h1"
                        title="ثبت آگهی ملک"
                        description="ملک خود را در کاشانه ثبت کنید و آن را به هزاران خریدار و مستأجر معرفی کنید."
                        className="mt-3"
                    />
                </Shell>
            </div>

            <Shell className="my-5 xl:max-w-4xl">
                <SellWizard
                    neighborhoods={neighborhoods}
                    amenities={amenities}
                />
            </Shell>
        </>
    );
};

export default SellPage;
