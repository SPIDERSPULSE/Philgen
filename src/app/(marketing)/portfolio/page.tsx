import { redirect } from "next/navigation";

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  redirect(type ? `/projects?type=${encodeURIComponent(type)}` : "/projects");
}