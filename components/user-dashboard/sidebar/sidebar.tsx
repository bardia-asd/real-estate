import { Separator } from "@/components/ui/separator";
import SidebarNav from "./sidebar-nav";
import { LogoutDialog } from "@/components/auth/logout-dialog";
import SidebarUser from "./sidebar-user";

const Sidebar = () => {
    return (
        <aside className="bg-card border rounded-2xl p-2 space-y-1.5 lg:sticky lg:top-24 lg:self-start">
            <SidebarUser />
            <Separator />
            <SidebarNav />
            <Separator />
            <LogoutDialog />
        </aside>
    );
};

export default Sidebar;
