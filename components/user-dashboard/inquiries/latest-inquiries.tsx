import { getMyInquiries } from "@/services/inquiries";
import Link from "next/link";
import { InquiryListItem } from "./inquiry-list-item";
import { InquiriesEmptyState } from "@/components/empty-states/user-dashboard/inquiries-empty-state";

const LatestInquiries = async () => {
    const latest = await getMyInquiries({ limit: 5 });
    const isEmpty = latest.length === 0;
    console.log(latest);

    return (
        <section>
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-primary">
                    آخرین درخواست‌ها
                </h2>

                {!isEmpty && (
                    <Link
                        href="/dashboard/favorites"
                        className="text-xs font-semibold text-primary transition-colors hover:text-accent">
                        مشاهده همه
                    </Link>
                )}
            </div>

            <div className="mt-4">
                {isEmpty ? (
                    <InquiriesEmptyState />
                ) : (
                    <ul className="bg-card shadow-card rounded-2xl border divide-y">
                        {latest.map((item) => (
                            <InquiryListItem key={item.id} inquiry={item} />
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
};

export default LatestInquiries;
