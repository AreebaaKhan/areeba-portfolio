import PageHeader from "@/components/layout/PageHeader";
import ProjectFilter from "@/components/projects/ProjectFilter";

export const metadata = {
  title: "Projects",
  description:
    "Backend, AI and data projects by Areeba Khan, each with a walkthrough video, screenshots and source code.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5">
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description="From backend systems to AI applications and data tools. Open any project to read the objective, the result and the tech behind it with a walkthrough to watch, visuals to browse and links to the work itself."
      />
      <section className="pb-24">
        <ProjectFilter />
      </section>
    </div>
  );
}