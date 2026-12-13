import { Award } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/Icons";
import PageHeader from "@/components/layout/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { teaching } from "@/data/teaching";

export const metadata = {
  title: "Global Classroom",
  description:
    "Volunteer teaching and mentoring with Stanford Code in Place, and private tutoring in mathematics, physics and computer science.",
};

export default function GlobalClassroomPage() {
  return (
    <div className="mx-auto max-w-4xl px-5">
      <PageHeader
        eyebrow="Stanford Code in Place"
        title="Global Classroom"
        description="Volunteer teaching and mentoring with Stanford's Code in Place, along with private tutoring in mathematics, physics and computer science."
      />
      <section className="space-y-6 pb-24">
        {teaching.map((item, i) => (
          <Reveal key={item.role + item.program} delay={i * 0.05}>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold leading-snug md:text-xl">
                    {item.role}
                  </h2>
                  {item.program && <p className="mt-1 text-muted">{item.program}</p>}
                </div>
                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <p className="text-sm text-muted">{item.dates}</p>
                  {item.status && <Badge>{item.status}</Badge>}
                </div>
              </div>

              <ul className="mt-5 space-y-3">
                {item.bullets.map((text, j) => (
                  <li key={j} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              {(item.certificate || item.post || item.badge) && (
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {item.certificate && (
                    <Button href={item.certificate} variant="outline">
                      <Award size={16} /> View Certificate
                    </Button>
                  )}
                  {item.post && (
                    <Button href={item.post} variant="outline">
                      <LinkedinIcon size={16} /> View LinkedIn Post
                    </Button>
                  )}
                  {item.badge && (
                    <img
                      src={item.badge}
                      alt={`${item.role} badge, ${item.program}`}
                      className="h-24 w-24 shrink-0"
                    />
                  )}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}