import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { AppointmentAgent } from "@/types/appointment";
import { Building2, Mail, Phone, UserRound } from "lucide-react";

const AppointmentAgentDialog = ({ agent }: { agent: AppointmentAgent }) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button size="lg" variant="outline">
                    <UserRound />
                    اطلاعات مشاور
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
                <DialogHeader className="items-center text-center sm:text-center">
                    <Avatar className="size-20 ring-4 ring-primary/10">
                        <AvatarImage
                            src={agent.avatar_url ?? undefined}
                            alt={agent.name}
                            className="object-cover"
                        />
                        <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
                            {agent.name.slice(0, 1)}
                        </AvatarFallback>
                    </Avatar>

                    <DialogTitle className="mt-3 text-lg">
                        {agent.name}
                    </DialogTitle>

                    <DialogDescription asChild>
                        <div className="flex flex-col items-center gap-2">
                            {agent.agent_profiles?.agency_name && (
                                <Badge
                                    variant="secondary"
                                    className="gap-1.5 font-normal">
                                    <Building2 className="size-3.5" />
                                    {agent.agent_profiles.agency_name}
                                </Badge>
                            )}
                            <span className="text-xs">
                                مشاور مسئول این بازدید
                            </span>
                        </div>
                    </DialogDescription>
                </DialogHeader>

                <Separator />

                <div className="space-y-2">
                    {agent.phone && (
                        <a
                            href={`tel:${agent.phone}`}
                            className="group flex items-center gap-3 rounded-xl border bg-card p-3 transition-all duration-200 hover:border-primary/30 hover:bg-primary/4 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary/15">
                                <Phone className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs text-muted-foreground">
                                    شماره تماس
                                </p>
                                <p
                                    className="truncate text-sm font-medium text-start transition-colors group-hover:text-primary"
                                    dir="ltr">
                                    {agent.phone}
                                </p>
                            </div>
                        </a>
                    )}

                    {agent.email && (
                        <a
                            href={`mailto:${agent.email}`}
                            className="group flex items-center gap-3 rounded-xl border bg-card p-3 transition-all duration-200 hover:border-primary/30 hover:bg-primary/4 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary/15">
                                <Mail className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs text-muted-foreground">
                                    ایمیل
                                </p>
                                <p
                                    className="truncate text-sm font-medium text-start transition-colors group-hover:text-primary"
                                    dir="ltr">
                                    {agent.email}
                                </p>
                            </div>
                        </a>
                    )}
                </div>

                <DialogFooter className="gap-2 sm:justify-stretch">
                    {agent.phone && (
                        <Button asChild size="lg" className="flex-1">
                            <a href={`tel:${agent.phone}`}>
                                <Phone className="size-4" />
                                تماس با مشاور
                            </a>
                        </Button>
                    )}
                    {agent.email && (
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="flex-1">
                            <a href={`mailto:${agent.email}`}>
                                <Mail className="size-4" />
                                ارسال ایمیل
                            </a>
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AppointmentAgentDialog;
