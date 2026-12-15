import { InquiriesEmptyState } from "@/components/empty-states/user-dashboard/inquiries-empty-state";
import SectionHeader from "@/components/section-header";
import InquiriesStats from "@/components/user-dashboard/inquiries/inquiries-stats";
import InquiriesToolbar from "@/components/user-dashboard/inquiries/inquiries-toolbar";
import { InquiryListItem } from "@/components/user-dashboard/inquiries/inquiry-list-item";
import { getMyInquiries, getMyInquiriesStats } from "@/services/inquiries";
import { InquiryStatus } from "@/types/inquiries";

type Props = {
    searchParams: Promise<{ status?: InquiryStatus }>;
};

const InquiriesPage = async ({ searchParams }: Props) => {
    const { status } = await searchParams;

    const [inquiries, stats] = await Promise.all([
        getMyInquiries({ status }),
        getMyInquiriesStats(),
    ]);

    console.log(inquiries);

    return (
        <>
            <SectionHeader
                eyebrowLine={false}
                as="h1"
                eyebrow="درخواست‌ها"
                title="درخواست‌های من"
                description="تمام پیام‌هایی که برای آگهی‌ها ارسال کرده‌اید را اینجا ببینید و پیگیری کنید."
            />

            <div className="space-y-10 mt-8">
                <InquiriesStats {...stats} />
                <InquiriesToolbar />
                {inquiries.length === 0 ? (
                    <InquiriesEmptyState />
                ) : (
                    <ul className="bg-card shadow-card rounded-2xl border divide-y">
                        {inquiries.map((item) => (
                            <InquiryListItem key={item.id} inquiry={item} />
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
};

export default InquiriesPage;
