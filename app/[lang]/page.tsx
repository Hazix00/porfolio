import { dictionaries, type Lang } from "@/content/dictionaries";
import CopyEmail from "@/components/CopyEmail";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import Reveal from "@/components/Reveal";

type Dict = Record<string, string>;

function ContactSection({ dict }: { dict: Dict }) {
  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-orb" aria-hidden="true"></div>
      <div className="section-tag">
        <span>06</span>
        <span>{dict["sections.contact"]}</span>
      </div>
      <p className="contact-kicker">{dict["contact.kicker"]}</p>
      <h2 dangerouslySetInnerHTML={{ __html: dict["contact.heading"] }} />
      <div className="contact-email-row">
        <a
          className="contact-email"
          href="mailto:taoussi.hamza.dev@gmail.com"
        >
          taoussi.hamza.dev@gmail.com <span>↗</span>
        </a>
        <CopyEmail dict={dict} />
      </div>
      <div className="contact-links">
        <a
          href="https://www.linkedin.com/in/hamza-taoussi-385132160"
          target="_blank"
          rel="noreferrer"
        >
          LINKEDIN ↗
        </a>
        <a href="https://github.com/Hazix00" target="_blank" rel="noreferrer">
          GITHUB ↗
        </a>
        <a href="mailto:taoussi.hamza.dev@gmail.com">
          {dict["contact.emailLink"]}
        </a>
      </div>
    </section>
  );
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = dictionaries[lang as Lang];

  return (
    <main id="top">
      <Hero lang={lang as Lang} dict={dict} />

      <Reveal>
      <section className="intro-strip section-wrap" id="about">
        <div className="section-tag">
          <span>01</span>
          <span>{dict["sections.about"]}</span>
        </div>
        <div className="intro-content">
          <h2 dangerouslySetInnerHTML={{ __html: dict["about.heading"] }} />
          <div className="intro-columns">
            <p>{dict["about.p1"]}</p>
            <p>{dict["about.p2"]}</p>
          </div>
          <div className="stat-row">
            <div className="stat">
              <strong>7+</strong>
              <span>{dict["about.statYears"]}</span>
            </div>
            <div className="stat">
              <strong>3</strong>
              <span>{dict["about.statDomains"]}</span>
            </div>
            <div className="stat">
              <strong>0 → 1</strong>
              <span>{dict["about.statMindset"]}</span>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div>
            <div className="section-tag">
              <span>02</span>
              <span>{dict["sections.selected"]}</span>
            </div>
            <h2 dangerouslySetInnerHTML={{ __html: dict["work.heading"] }} />
          </div>
          <p>{dict["work.subheading"]}</p>
        </div>
        <ProjectGrid lang={lang as Lang} dict={dict} />
        <p className="project-note">{dict["work.note"]}</p>
      </section>
      </Reveal>

      <Reveal>
      <section className="expertise-section section-wrap" id="expertise">
        <div className="section-heading">
          <div>
            <div className="section-tag">
              <span>04</span>
              <span>{dict["sections.expertise"]}</span>
            </div>
            <h2
              dangerouslySetInnerHTML={{ __html: dict["expertise.heading"] }}
            />
          </div>
          <p>{dict["expertise.subheading"]}</p>
        </div>
        <div className="expertise-grid">
          {(
            [
              ["01", "skills.backend"],
              ["02", "skills.frontend"],
              ["03", "skills.data"],
              ["04", "skills.cloud"],
              ["05", "skills.security"],
              ["06", "skills.quality"],
              ["07", "skills.other"],
              ["08", "skills.architecture"],
              ["09", "skills.ai"],
            ] as const
          ).map(([index, key]) => (
            <div className="expertise-card" key={key}>
              <span className="expertise-index">{index}</span>
              <h3>{dict[key]}</h3>
              <p>{dict[`${key}List`]}</p>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="experience-section section-wrap" id="experience">
        <div className="section-heading">
          <div>
            <div className="section-tag">
              <span>05</span>
              <span>{dict["sections.journey"]}</span>
            </div>
            <h2
              dangerouslySetInnerHTML={{ __html: dict["experience.heading"] }}
            />
          </div>
          <p>{dict["experience.subheading"]}</p>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-date">{dict["experience.flowDates"]}</div>
            <div>
              <h3>Flow Digital Transformation</h3>
              <p className="timeline-role">{dict["experience.flowrole"]}</p>
              <p>{dict["experience.flow"]}</p>
              <div className="timeline-tags">
                React · NestJS · Next.js · PostgreSQL · MongoDB · RabbitMQ ·
                Docker · CI/CD · Datadog · Grafana
              </div>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-date">{dict["experience.abaDates"]}</div>
            <div>
              <h3>ABA Technology</h3>
              <p className="timeline-role">{dict["experience.abarole"]}</p>
              <p>{dict["experience.aba"]}</p>
              <div className="timeline-tags">
                Angular · NestJS · Nx · Keycloak · WebSockets · MongoDB · Docker
                · GitLab CI/CD · Kubernetes
              </div>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-date">{dict["experience.finaDates"]}</div>
            <div>
              <h3>Finashore</h3>
              <p className="timeline-role">{dict["experience.finarole"]}</p>
              <p>{dict["experience.fina"]}</p>
              <div className="timeline-tags">
                C# · SQL Server · PowerShell · VBScript
              </div>
            </div>
          </article>
        </div>
      </section>
      </Reveal>

      <Reveal>
        <ContactSection dict={dict} />
      </Reveal>
    </main>
  );
}