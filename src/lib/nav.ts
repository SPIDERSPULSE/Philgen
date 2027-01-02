export const mainNav = [
  { href: "/", label: "Home", icon: "fa-home" },
  {
    id: "services",
    label: "Services",
    icon: "fa-tools",
    children: [
      { href: "/services", label: "All Services", thumb: "/img/pg/hero-home.jpg" },
      {
        href: "/services/consultation",
        label: "Consultation",
        thumb: "/img/pg/consultation.jpg",
      },
      {
        href: "/services/supervision",
        label: "Site Supervision",
        thumb: "/img/pg/supervision.jpg",
      },
      {
        href: "/services/project-management",
        label: "Project Management",
        thumb: "/img/pg/project-management.jpg",
      },
      {
        href: "/services/construction",
        label: "Construction & Renovation",
        thumb: "/img/pg/construction.jpg",
      },
      {
        href: "/services/drawings",
        label: "Project Drawings",
        thumb: "/img/pg/design.jpg",
      },
      { href: "/estimator", label: "Cost Estimator", thumb: "/img/pg/design.jpg" },
      { href: "/process", label: "Our Process", thumb: "/img/pg/civil.jpg" },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    icon: "fa-building",
    children: [
      { href: "/projects", label: "Overview", thumb: "/img/pg/hero-commercial.jpg" },
      {
        href: "/projects/case-studies",
        label: "Case Studies",
        thumb: "/img/portfolio-1.jpg",
      },
      {
        href: "/projects/current",
        label: "Current Projects",
        thumb: "/img/pg/fitout-during.jpg",
      },
      { href: "/projects/past", label: "Past Projects", thumb: "/img/portfolio-4.jpg" },
      {
        href: "/projects/future",
        label: "Future Projects",
        thumb: "/img/pg/development.jpg",
      },
      {
        href: "/projects/site-reports",
        label: "Site Reports",
        thumb: "/img/pg/supervision.jpg",
      },
      {
        href: "/projects/quality-assurance",
        label: "Quality Assurance",
        thumb: "/img/about.jpg",
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    icon: "fa-info-circle",
    children: [
      {
        href: "/about",
        label: "Our Story",
        thumb: "/img/about.jpg",
        icon: "fa-book-open",
      },
      { href: "/team", label: "Our Team", thumb: "/img/team/phillip.jpg", icon: "fa-users" },
      {
        href: "/why-philgen",
        label: "Why Philgen",
        thumb: "/img/pg/hero-interior.jpg",
        icon: "fa-award",
      },
      {
        href: "/locations",
        label: "Locations",
        thumb: "/img/pg/roads.jpg",
        icon: "fa-map-marker-alt",
      },
      {
        href: "/contact",
        label: "Contact",
        thumb: "/img/pg/consultation.jpg",
        icon: "fa-envelope",
      },
    ],
  },
  {
    id: "insights",
    label: "Insights",
    icon: "fa-lightbulb",
    children: [
      { href: "/blog", label: "Blog", thumb: "/img/blog-1.jpg", icon: "fa-newspaper" },
      { href: "/faq", label: "FAQ", thumb: "/img/blog-2.jpg", icon: "fa-question-circle" },
      {
        href: "/resources",
        label: "Resources",
        thumb: "/img/blog-3.jpg",
        icon: "fa-folder-open",
      },
      {
        href: "/testimonials",
        label: "Testimonials",
        thumb: "/img/testimonial-1.jpg",
        icon: "fa-star",
      },
    ],
  },
] as const;
