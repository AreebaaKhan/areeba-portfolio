import PageHeader from "@/components/layout/PageHeader";
import PageIndex from "@/components/ui/PageIndex";
import CertCard from "@/components/certifications/CertCard";
import Reveal from "@/components/ui/Reveal";
import { certifications } from "@/data/certifications";

export const metadata = {
  title: "Certifications",
  description:
    "Professional certifications, workshops and training in agentic AI, Git and GitHub, Python and IoT.",
};

function Column({ title, items }) {
  return (
    <div>
      <h2 className="mb-5 font-display text-xl font-semibold">{title}</h2>
      <div className="space-y-4">
        {items.map((cert, i) => (
          <div
            key={cert.slug}
            id={cert.slug}
            tabIndex={-1}
            className="scroll-mt-36 rounded-2xl target:focus:ring-2 target:focus:ring-accent target:focus:ring-offset-4 target:focus:ring-offset-bg lg:scroll-mt-24"
          >
            <Reveal delay={i * 0.05}>
              <CertCard cert={cert} />
            </Reveal>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CertificationsPage() {
  const entries = certifications.map((cert) => ({
    ...cert,
    slug: cert.slug ?? `${cert.title}-${cert.issuer}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
  }));
  const groups = [
    { title: "Professional Certifications", items: entries.filter((c) => c.group === "professional") },
    { title: "Workshops and Training", items: entries.filter((c) => c.group === "workshop") },
  ];

  return (
    <div className="mx-auto max-w-[88rem] px-5">
      <PageHeader
        eyebrow="Certifications"
        title="Certifications"
        description="Professional certifications, workshops and training, listed from the most recent."
      />
      <section className="grid gap-4 pb-24 lg:grid-cols-[14rem_1fr] lg:gap-8">
        <PageIndex
          label="Certifications"
          groups={groups.map(({ title, items }) => ({
            title,
            items: items.map(({ slug, title }) => ({ slug, title })),
          }))}
        />
        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-2">
          {groups.map(({ title, items }) => (
            <Column key={title} title={title} items={items} />
          ))}
        </div>
      </section>
    </div>
  );
}