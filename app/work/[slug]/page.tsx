import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import { projects, papers, profile } from "@/content/portfolio";
const Trust = dynamic(() => import("@/components/Trust"), {
  loading: () => <p role="status">Loading trust explorer…</p>,
});
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function findProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await findProject(props);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: "/work/" + p.slug + "/" },
    openGraph: {
      title: p.title,
      description: p.summary,
      images: ["/social.png"],
    },
  };
}
export default async function CaseStudy(props: Props) {
  const p = await findProject(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="study">
      <Link href="/#projects" className="textLink">
        <ArrowLeft /> Selected work
      </Link>
      <div className="eyebrow">{p.category}</div>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <small>{p.stack.join(" · ")}</small>
      <div className="actions">
        {p.repo && (
          <a className="textLink" href={profile.github + "/" + p.repo}>
            GitHub <ArrowUpRight />
          </a>
        )}
        {p.paper !== undefined && (
          <a
            href={"https://doi.org/" + papers[p.paper].doi}
            className="textLink"
          >
            Related {papers[p.paper].publisher} paper <ArrowUpRight />
          </a>
        )}
        {!p.repo && (
          <Link href="/#contact" className="textLink">
            Discuss this work <ArrowRight />
          </Link>
        )}
      </div>
      <h2>The problem</h2>
      <p>{p.problem}</p>
      <h2>What I built</h2>
      <p>{p.approach}</p>
      <ol className="flow" aria-label="System flow">
        {p.flow.map((item, i) => (
          <li key={item}>
            {i > 0 && <ArrowRight aria-hidden />}
            {item}
          </li>
        ))}
      </ol>
      <h2>Engineering challenge</h2>
      <p>{p.challenge}</p>
      <h2>Results</h2>
      <p>{p.result}</p>
      {p.image && (
        <figure>
          <a href={p.image}>
            <Image
              alt={p.alt || ""}
              width={p.slug === "zero-trust" ? 1782 : 1306}
              height={p.slug === "zero-trust" ? 731 : 586}
              src={p.image}
              unoptimized
            />
          </a>
          <figcaption>{p.alt} Open image for full detail.</figcaption>
        </figure>
      )}
      {p.slug === "zero-trust" && (
        <div id="explorer">
          <Trust />
        </div>
      )}
      <Link className="nextProject" href={"/work/" + next.slug}>
        <span className="eyebrow">Next case study</span>
        {next.title} <ArrowRight />
      </Link>
    </article>
  );
}
