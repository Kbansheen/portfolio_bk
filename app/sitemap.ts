import { projects } from "@/content/portfolio";
import { origin } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", ...projects.map((p) => "/work/" + p.slug + "/")].map((path) => ({
    url: origin + path,
  }));
}
