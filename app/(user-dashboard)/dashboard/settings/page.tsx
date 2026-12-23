import SectionHeader from "@/components/section-header";
import ChangeAvatarCard from "@/components/user-dashboard/settings/change-avatar-card";
import ChangePasswordCard from "@/components/user-dashboard/settings/change-password-card";
import DeleteAccountCard from "@/components/user-dashboard/settings/delete-account-card";
import ProfileInformationCard from "@/components/user-dashboard/settings/profile-information-card";
import { getProfile } from "@/services/auth";
import { notFound } from "next/navigation";

const SettingsPage = async () => {
    const profile = await getProfile();

    if (!profile) return notFound();

    return (
        <>
            <SectionHeader
                eyebrow="حساب کاربری"
                title="تنظیمات"
                description="اطلاعات پروفایل و امنیت حساب خود را مدیریت کنید."
                as="h1"
                eyebrowLine={false}
            />

            <div className="mt-8 space-y-10">
                <ChangeAvatarCard
                    avatarUrl={profile.avatar_url}
                    name={profile.name}
                />
                <ProfileInformationCard profile={profile} />
                <ChangePasswordCard />
                <DeleteAccountCard />
            </div>
        </>
    );
};

export default SettingsPage;
