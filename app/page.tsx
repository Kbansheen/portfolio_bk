import { basePath } from "@/content/portfolio";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  BrainCircuit,
  Search,
  Library,
  Code2,
  ShieldCheck,
  Workflow,
  Braces,
  Database,
} from "lucide-react";
import {
  profile as me,
  projects,
  papers,
  experience,
  education,
  skills,
} from "@/content/portfolio";
import { CopyButton, Impact, Network } from "@/components/Controls";
export const metadata = { alternates: { canonical: "/" } };
const icons = [
  BrainCircuit,
  Search,
  Library,
  Code2,
  ShieldCheck,
  Workflow,
  Braces,
  Database,
];
const schema = [
  {
    "@type": "Person",
    name: me.name,
    jobTitle: "AI Knowledge Manager",
    worksFor: { "@type": "Organization", name: "MyOperator" },
    sameAs: [me.github, me.linkedin],
  },
  ...papers.map((p) => ({
    "@type": "ScholarlyArticle",
    headline: p.title,
    author: p.authors.map((name) => ({ "@type": "Person", name })),
    publisher: { "@type": "Organization", name: p.publisher },
    datePublished: String(p.year),
    url: "https://doi.org/" + p.doi,
  })),
];
function Social() {
  return (
    <>
      <a href={me.linkedin}>
        LinkedIn <ArrowUpRight />
      </a>
      <a href={me.github}>
        GitHub <ArrowUpRight />
      </a>
    </>
  );
}
function Resume() {
  return (
    <a className="textLink" href={me.resume} download>
      Download résumé <Download />
    </a>
  );
}
function Job({ job }: { job: (typeof experience)[number] }) {
  return (
    <article className="split job">
      <div>
        <div className="eyebrow">{job.date}</div>
        <small>{job.location}</small>
      </div>
      <div>
        <h3>{job.org}</h3>
        <h4>{job.role}</h4>
        <p>{job.summary}</p>
        <details>
          <summary>Technical contributions</summary>
          <p>{job.detail}</p>
          <small>{job.stack}</small>
          {job.repo && (
            <a className="textLink" href={job.repo}>
              View code <ArrowUpRight />
            </a>
          )}
        </details>
      </div>
    </article>
  );
}
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": schema,
          }),
        }}
      />
      <section id="home">
        <div className="hero">
          <div className="bio">
            <div className="eyebrow place">{me.location}</div>
            <h1>{me.name}</h1>
            <div className="role">{me.role}</div>
            <p>{me.intro}</p>
            <div className="actions">
              <a href="#projects" className="primary">
                View selected work <ArrowRight />
              </a>
              <Resume />
            </div>
            <div className="social">
              <Social />
              <a href="#contact">
                Contact me <ArrowUpRight />
              </a>
            </div>
          </div>
          <Network />
        </div>
        <Impact />
      </section>
      <section id="about" className="band split">
        <div>
          <div className="eyebrow">01 / About</div>
          <Image
            src={basePath + "/portrait.jpg"}
            width={267}
            height={257}
            alt="Bansheen Kaur"
            className="portrait"
          />
        </div>
        <div>
          <h2 className="serif">How I got here</h2>
          {me.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
      <section id="experience" className="band">
        <div className="eyebrow">02 / Experience</div>
        <h2>Industry experience</h2>
        {experience.slice(0, 2).map((job) => (
          <Job key={job.org} job={job} />
        ))}
        <details className="older">
          <summary>Earlier experience</summary>
          {experience.slice(2).map((job) => (
            <Job key={job.org} job={job} />
          ))}
        </details>
      </section>
      <section id="projects" className="band">
        <div className="eyebrow">03 / Projects</div>
        <h2>Selected work</h2>
        <div className="workGrid">
          {projects.map((p, i) => (
            <Link className="preview" key={p.slug} href={"/work/" + p.slug}>
              <div className={"art art" + i} aria-hidden>
                {i === 0 && (
                  <span className="exampleLabel">Illustrative data</span>
                )}
                {i === 1 ? (
                  <Image
                    src={basePath + "/chat-interface.png"}
                    width={1306}
                    height={586}
                    alt=""
                  />
                ) : i === 0 ? (
                  <svg viewBox="0 0 500 160">
                    {[30, 60, 90, 120].map((v) => (
                      <path
                        key={v}
                        d={"M20 " + v + "H480"}
                        stroke="currentColor"
                        opacity=".18"
                      />
                    ))}
                    <polyline
                      points="20,38 54,33 90,29 122,50 155,46 180,40 210,80 240,121 275,109 309,95 342,85 375,79 410,69 448,61 480,53"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="3"
                    />
                    <path
                      d="M240 10V145"
                      stroke="currentColor"
                      strokeDasharray="3 4"
                    />
                    <circle cx="240" cy="121" r="6" fill="currentColor" />
                  </svg>
                ) : i === 2 ? (
                  <>
                    <Library />
                    <ArrowRight />
                    <Workflow />
                    <ArrowRight />
                    <BrainCircuit />
                  </>
                ) : (
                  <>
                    <ShieldCheck />
                    <div>ChangeShield</div>
                  </>
                )}
              </div>
              <div className="eyebrow">{p.category}</div>
              <h3>
                {p.title} <ArrowUpRight />
              </h3>
              <p>{p.summary}</p>
              <small>{p.stack.slice(0, 3).join(" · ")}</small>
            </Link>
          ))}
        </div>
      </section>
      <section className="band" id="research">
        <div className="eyebrow">04 / Research</div>
        <h2 className="serif">Selected publications</h2>
        {papers.map((p) => {
          const doi = "https://doi.org/" + p.doi;
          return (
            <article key={p.doi} className="split paper">
              <div>
                <div className="eyebrow">Published · {p.year}</div>
                <small>{p.publisher}</small>
              </div>
              <div>
                <h3 className="serif">{p.title}</h3>
                <div>{p.authors.join(", ")}</div>
                <small>
                  {p.venue} · {p.pages}
                </small>
                <p>{p.summary}</p>
                <small>{p.keywords}</small>
                <div className="actions">
                  <a href={doi} className="textLink">
                    Read paper <ArrowUpRight />
                  </a>
                  <CopyButton
                    label="Copy citation"
                    value={
                      p.authors.join(", ") +
                      ". (" +
                      p.year +
                      "). " +
                      p.title +
                      ". " +
                      p.venue +
                      ", " +
                      p.pages +
                      ". " +
                      p.publisher +
                      ". " +
                      doi
                    }
                  />
                </div>
              </div>
            </article>
          );
        })}
        <Link href="/work/zero-trust#explorer" className="dissertation">
          <div className="eyebrow">M.Tech dissertation · In progress</div>
          <h3>How should trust change after sign-in?</h3>
          <span className="textLink">
            Explore the interactive model <ArrowRight />
          </span>
        </Link>
      </section>
      <section className="band" id="skills">
        <div className="eyebrow">05 / Skills</div>
        <h2>Technical expertise</h2>
        <div className="workGrid skills">
          {skills.map(([label, tools, to], i) => {
            const Icon = icons[i] || Code2;
            return (
              <Link
                key={label}
                href={to === "experience" ? "#experience" : "/work/" + to}
              >
                <Icon />
                <div>
                  <h3>{label}</h3>
                  <small>{tools}</small>
                </div>
                <ArrowUpRight />
              </Link>
            );
          })}
        </div>
      </section>
      <section className="band" id="education">
        <div className="eyebrow">06 / Background</div>
        <h2>Education & credentials</h2>
        {education.map(([date, title, desc]) => (
          <article className="split degree" key={title}>
            <div className="eyebrow">{date}</div>
            <div>
              <h3>{title}</h3>
              <small>{desc}</small>
            </div>
          </article>
        ))}
      </section>
      <section className="band" id="contact">
        <div className="eyebrow">07 / Contact</div>
        <h2 className="serif">Let’s work together.</h2>
        <p>
          I welcome conversations about applied AI, software engineering roles
          and research collaborations in cloud security.
        </p>
        <div className="actions">
          <a className="email" href={"mailto:" + me.email}>
            {me.email}
          </a>
          <CopyButton value={me.email} label="Copy email" />
        </div>
        <div className="social">
          <Social />
          <Resume />
        </div>
      </section>
    </>
  );
}
