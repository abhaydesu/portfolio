import { order, slug } from "../../../v2/work";
import { car } from "../../serve";

// the Work page, opened at one project
export const dynamic = "force-static";
export const revalidate = 60;
export const generateStaticParams = () =>
  order.map((p) => ({ slug: slug(p) }));

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug: name } = await params;
  if (!order.some((p) => slug(p) === name))
    return new Response("Not found", { status: 404 });
  return car("work", name);
}
