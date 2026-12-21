import { getSiteContent, getAllProjects } from "@/lib/content";
import { PortfolioShell } from "@/components/PortfolioShell";

export default function HomePage() {
  const site = getSiteContent();
  const projects = getAllProjects();

  return <PortfolioShell site={site} projects={projects} />;
}
