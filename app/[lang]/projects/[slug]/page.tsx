import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionaries, type Lang } from "@/content/dictionaries";
import { projects, type ProjectSlug } from "@/content/projects";
import { projectDetailSections } from "@/content/project-details";
import PageFade from "@/components/PageFade";
import ProjectVisualCarousel from "@/components/ProjectVisualCarousel";
import Reveal from "@/components/Reveal";

type Dict = Record<string, string>;

export function generateStaticParams() {
  return (Object.keys(projects) as ProjectSlug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = projects[slug as ProjectSlug];
  if (!project) return {};
  const dict = dictionaries[lang as Lang];
  const description = dict[`projects.${project.dictKey}.desc`];
  return {
    title: project.title,
    description,
    alternates: { canonical: `/${lang}/projects/${slug}` },
    openGraph: {
      title: project.title,
      description,
      images: [{ url: project.visual, width: 1200, height: 630 }],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const dict: Dict = dictionaries[lang as Lang];
  const project = projects[slug as ProjectSlug];
  if (!project) notFound();

  const sections = projectDetailSections[slug as ProjectSlug] ?? [];
  const prefix = `projects.${project.dictKey}`;

  return (
    <main>
      <PageFade>
        <section className="work-section section-wrap">
          <div className="section-heading">
            <div>
              <div className="section-tag">
                <span>{dict["sections.selected"]}</span>
              </div>
              <h2>{project.title}</h2>
            </div>
            <p>{dict[`${prefix}.desc`]}</p>
          </div>
          <div className="project-meta">
            <span>{dict[`${prefix}.category`]}</span>
            <span>{project.company}</span>
            {project.meta !== project.company && <span>{project.meta}</span>}
          </div>
          <Reveal>
            <div className="project-visual">
              {project.visuals && project.visuals.length > 1 ? (
                <ProjectVisualCarousel
                  visuals={project.visuals}
                  alt={dict[project.altKey] ?? project.title}
                  label={dict["projects.carouselLabel"]}
                  previous={dict["carousel.previous"]}
                  next={dict["carousel.next"]}
                  showLabels={project.visuals.map(
                    (_, i) => dict[`carousel.show${i + 1}`],
                  )}
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={project.visual}
                  alt={dict[project.altKey] ?? project.title}
                  decoding="async"
                />
              )}
            </div>
          </Reveal>
          {sections.map((id) => (
            <Reveal key={id}>
              <article className="project-detail-block">
                <h3>{dict[`${prefix}.detail.${id}.title`]}</h3>
                <p>{dict[`${prefix}.detail.${id}.body`]}</p>
              </article>
            </Reveal>
          ))}
          <Reveal>
            <div className="tag-list skills-section">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {project.href && (
              <a
                className="project-link"
                href={project.href}
                target="_blank"
                rel="noreferrer"
              >
                {dict["projects.visit"]} ↗
              </a>
            )}
          </Reveal>
          <Link href={`/${lang}#work`}>← {dict["nav.work"]}</Link>
        </section>
      </PageFade>
    </main>
  );
}
