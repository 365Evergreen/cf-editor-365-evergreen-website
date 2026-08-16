import type { Route } from "./+types/_index";
import { data } from "react-router";
import { Home } from "~/pages/Home/Home";

type GalleryItem = {
  name: string;
  slug: string;
  type: "component" | "page";
  description: string;
};

export async function loader({ context }: Route.LoaderArgs) {
  const env = context.cloudflare.env;

  let components: GalleryItem[] = [];
  let pages: GalleryItem[] = [];

  try {
    const result = await env.DB.prepare(
      `SELECT name, slug, type, description FROM gallery_items ORDER BY type, name`
    ).all<GalleryItem>();

    for (const row of result.results) {
      if (row.type === "component") components.push(row);
      else pages.push(row);
    }
  } catch {
    // Table may not exist yet — run `npm run db:migrate` then `npm run db:seed`.
  }

  return data({ components, pages });
}

export default function Index({ loaderData }: Route.ComponentProps) {
  return <Home components={loaderData.components} pages={loaderData.pages} />;
}
