import { PanelNav, type PanelGroup } from "@/components/panel/panel-nav";

export function AdminNav({
  newLeads,
  bookingsToConfirm,
  openTickets,
  unreadNotifications,
}: {
  newLeads: number;
  bookingsToConfirm: number;
  openTickets: number;
  unreadNotifications: number;
}) {
  const groups: PanelGroup[] = [
    {
      links: [
        { href: "/admin", label: "Dashboard", icon: "fa-home" },
        { href: "/admin/beryl", label: "Ask Beryl", icon: "fa-comment-dots" },
        { href: "/admin/notifications", label: "Notifications", icon: "fa-bell", badge: unreadNotifications },
      ],
    },
    {
      title: "Sales",
      links: [
        { href: "/admin/bookings", label: "Bookings", icon: "fa-calendar-check", badge: bookingsToConfirm },
        { href: "/admin/leads", label: "Leads", icon: "fa-user-plus", badge: newLeads },
        { href: "/admin/chats", label: "Beryl chats", icon: "fa-comments" },
        { href: "/admin/quotes", label: "Quotes", icon: "fa-file-signature" },
      ],
    },
    {
      title: "Work",
      links: [
        { href: "/admin/projects", label: "Projects", icon: "fa-hard-hat" },
        { href: "/admin/clients", label: "Clients", icon: "fa-users" },
        { href: "/admin/tickets", label: "Tickets", icon: "fa-life-ring", badge: openTickets },
        { href: "/admin/canned-replies", label: "Saved replies", icon: "fa-reply" },
        { href: "/admin/vendors", label: "Vendors", icon: "fa-truck" },
      ],
    },
    {
      title: "Money",
      links: [
        { href: "/admin/invoices", label: "Invoices", icon: "fa-file-invoice-dollar" },
        { href: "/admin/expenses", label: "Expenses", icon: "fa-receipt" },
        { href: "/admin/analytics", label: "Analytics", icon: "fa-chart-line" },
      ],
    },
    {
      title: "Website",
      links: [
        { href: "/admin/content", label: "Reviews and FAQs", icon: "fa-star" },
        { href: "/admin/services", label: "Services", icon: "fa-tools" },
        { href: "/admin/team", label: "Team", icon: "fa-id-badge" },
        { href: "/admin/blog", label: "Blog", icon: "fa-pen" },
        { href: "/admin/blog/calendar", label: "Blog calendar", icon: "fa-calendar-alt" },
        { href: "/admin/media", label: "Media", icon: "fa-image" },
        { href: "/admin/redirects", label: "Redirects", icon: "fa-directions" },
      ],
    },
    {
      title: "Settings",
      links: [
        { href: "/admin/settings", label: "Site settings", icon: "fa-cog" },
        { href: "/admin/users", label: "Users and roles", icon: "fa-user-shield" },
        { href: "/admin/audit", label: "Audit log", icon: "fa-history" },
      ],
    },
  ];
  return <PanelNav label="Admin" root="/admin" groups={groups} />;
}
