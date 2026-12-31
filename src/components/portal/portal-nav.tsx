import { PanelNav, type PanelGroup } from "@/components/panel/panel-nav";

export function PortalNav({ unreadNotifications = 0 }: { unreadNotifications?: number }) {
  const groups: PanelGroup[] = [
    {
      links: [
        { href: "/portal", label: "Dashboard", icon: "fa-home" },
        { href: "/portal/projects", label: "Projects", icon: "fa-hard-hat" },
        { href: "/portal/messages", label: "Messages", icon: "fa-comments" },
        { href: "/portal/billing", label: "Billing", icon: "fa-file-invoice-dollar" },
        { href: "/portal/documents", label: "Documents", icon: "fa-folder-open" },
        { href: "/portal/notifications", label: "Notifications", icon: "fa-bell", badge: unreadNotifications },
      ],
    },
    {
      title: "Help",
      links: [
        { href: "/portal/tickets", label: "Support tickets", icon: "fa-life-ring" },
        { href: "/portal/snags", label: "Report a defect", icon: "fa-exclamation-circle" },
        { href: "/portal/knowledge", label: "Guides", icon: "fa-book" },
      ],
    },
    {
      title: "More",
      links: [
        { href: "/portal/request-project", label: "Request a project", icon: "fa-plus" },
        { href: "/portal/referrals", label: "Refer a friend", icon: "fa-gift" },
      ],
    },
    {
      title: "Account",
      links: [
        { href: "/portal/profile", label: "Profile", icon: "fa-user" },
        { href: "/portal/onboarding", label: "Getting started", icon: "fa-tasks" },
        { href: "/portal/settings", label: "Settings", icon: "fa-cog" },
      ],
    },
  ];
  return <PanelNav label="Client portal" root="/portal" groups={groups} />;
}
