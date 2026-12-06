import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getAgentImageUrl } from "@/lib/storage";
import { Agent } from "@/types/properties";
import { BadgeCheck, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import PropertyInquiryForm from "./property-inquiry-form";

type Props = { agent: Agent; propertyId: string };

const AgentListing = ({ agent, propertyId }: Props) => {
    return (
        <Card>
            <CardHeader>
                <h3 className="text-lg font-bold text-primary">
                    مشاور این ملک
                </h3>
            </CardHeader>

            <CardContent>
                <div className="mt-3.5 flex items-center gap-3.5">
                    <Image
                        src={getAgentImageUrl(agent.agent_profiles?.photo_url)}
                        alt={agent.name}
                        width={64}
                        height={64}
                        className="size-16 object-cover"
                    />

                    <div className="min-w-0">
                        <p className="truncate font-bold text-primary">
                            {agent.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                            {agent.agent_profiles?.agency_name}
                        </p>
                        {agent.agent_profiles?.is_verified && (
                            <Badge
                                variant="secondary"
                                className="gap-1 text-accent h-6 mt-1 bg-accent/10">
                                <BadgeCheck aria-hidden size={12} />
                                تأیید شده
                            </Badge>
                        )}
                    </div>
                </div>

                <div className="mt-4 space-y-1.5">
                    <Link
                        href={`tel:${agent.agent_profiles?.contact_phone}`}
                        className="flex items-center gap-2.5 rounded-xl px-1 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
                        <Phone size={14} aria-hidden className="text-accent" />
                        {agent.agent_profiles?.contact_phone}
                    </Link>

                    <Link
                        href={`mailto:${agent.agent_profiles?.contact_email}`}
                        className="flex items-center gap-2.5 rounded-xl px-1 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:text-primary">
                        <Mail size={14} aria-hidden className="text-accent" />
                        {agent.agent_profiles?.contact_email}
                    </Link>
                </div>

                <PropertyInquiryForm propertyId={propertyId} />
            </CardContent>
        </Card>
    );
};

export default AgentListing;
