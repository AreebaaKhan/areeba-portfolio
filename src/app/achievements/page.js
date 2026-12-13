import { ArrowDown, Award } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import PageIndex from "@/components/ui/PageIndex";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Slideshow from "@/components/achievements/Slideshow";
import { LinkedinIcon } from "@/components/ui/Icons";
import { achievements, linkedinPosts } from "@/data/achievements";

export const metadata = {
  title: "Achievements",
  description:
    "Global Nominee at the 2026 NASA International Space Apps Challenge, 3rd place at World Space Week Pakistan and winner of the Sync x Skkillo Backend and AI Engineering Challenge.",
};

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-5">
      <PageHeader
        eyebrow="Achievements"
        title="Achievements"
        description="Competition results and recognition, with links to the related posts on LinkedIn."
      />

      <section className="grid gap-4 pb-16 lg:grid-cols-[14rem_1fr] lg:gap-8">
        <PageIndex label="Achievements" items={achievements.map(({ slug, title }) => ({ slug, title }))} />
        <div className="min-w-0 space-y-8">
          {achievements.map((item, i) => (
            <div key={item.slug} id={item.slug} tabIndex={-1} className="scroll-mt-36 rounded-2xl target:focus:ring-2 target:focus:ring-accent target:focus:ring-offset-4 target:focus:ring-offset-bg lg:scroll-mt-24">
              <Reveal delay={i * 0.05}>
                <article className="rounded-2xl border border-line bg-surface p-6 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge>{item.label}</Badge>
                    {linkedinPosts.some((post) => post.slug === item.slug && post.url) && (
                      <a
                        href={`#linkedin-${item.slug}`}
                        aria-label={`Jump to LinkedIn post for ${item.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs font-medium text-fg transition-colors hover:bg-accent-soft"
                      >
                        <LinkedinIcon size={14} /> LinkedIn post
                        <ArrowDown size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug md:text-2xl">
                    {item.title}
                  </h2>
                  {item.event && <p className="mt-2 text-muted">{item.event}</p>}

                  {item.details && (
                    <p className="mt-4 text-sm leading-relaxed text-muted">{item.details}</p>
                  )}

                  {item.idea && (
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      <span className="font-medium text-fg">Idea: </span>
                      {item.idea}
                    </p>
                  )}

                  {item.tags && item.tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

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

                  {item.images && item.images.length > 0 && (
                    <div className="mt-6">
                      <Slideshow images={item.images} title={item.title} />
                    </div>
                  )}

                  {item.links?.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {item.links.map((link) => (
                        <Button key={link.href} href={link.href} variant="outline">
                          {link.label}
                        </Button>
                      ))}
                    </div>
                  )}

                  {item.certificate && (
                    <div className="mt-6">
                      <Button href={item.certificate} variant="outline">
                        <Award size={16} /> View Certificate
                      </Button>
                    </div>
                  )}
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <h2 className="mb-5 font-display text-xl font-semibold">On LinkedIn</h2>
        <div className="grid gap-2 md:grid-cols-3">
          {linkedinPosts.map((post) => (
            <article
              key={post.slug}
              id={`linkedin-${post.slug}`}
              tabIndex={-1}
              aria-labelledby={`linkedin-title-${post.slug}`}
              className="flex min-w-0 scroll-mt-24 flex-col justify-between gap-3 rounded-2xl border border-line bg-surface p-4 target:focus:ring-2 target:focus:ring-accent target:focus:ring-offset-2 target:focus:ring-offset-bg"
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-accent">{post.note}</p>
                <h3 id={`linkedin-title-${post.slug}`} className="mt-1.5 font-display text-base font-semibold leading-snug">
                  {post.title}
                </h3>
              </div>
              {post.url && (
                <Button href={post.url} variant="outline" className="w-full" aria-label={`Open ${post.title} on LinkedIn`}>
                  <LinkedinIcon size={15} /> View on LinkedIn
                </Button>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}