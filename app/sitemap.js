import { PUBLIC_PATHS, absoluteUrl } from "@/lib/seo";

export default function sitemap() {
  return PUBLIC_PATHS.map((path) => ({ url: absoluteUrl(path) }));
}
