import { projects } from "@/content/portfolio";
import { origin } from "@/content/site";
export default function sitemap() {
  return ["/", ...projects.map((p) => "/work/" + p.slug)].map((path) => ({
    url: origin + path,
  }));
}
