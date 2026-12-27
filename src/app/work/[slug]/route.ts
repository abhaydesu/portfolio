import { withAgentation } from "../../v2/agentation";
import { withBar } from "../../v2/bar";
import { projectPage } from "../../v2/project";
import { order, slug } from "../../v2/work";

// nothing here changes between deploys
export const dynamic = "force-static";
export const generateStaticParams = () =>
  order.map((p) => ({ slug: slug(p) }));

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const html = await projectPage(slug);
  if (!html) return new Response("Not found", { status: 404 });
  return new Response(withAgentation(withBar(html)), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
