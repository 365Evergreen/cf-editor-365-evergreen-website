import type { Route } from "./+types/pages.$name";
import { data } from "react-router";
import { Button, Card } from "~/components";
import styles from "~/routes/pages.$name.module.css";

type PageMeta = {
  name: string;
  slug: string;
  description: string;
  content: string;
};

export async function loader({ context, params }: Route.LoaderArgs) {
  const env = context.cloudflare.env;
  const slug = params.name;

  let item: PageMeta | null = null;

  try {
    item = await env.DB.prepare(
      `SELECT name, slug, description, content FROM pages WHERE slug = ?`
    )
      .bind(slug)
      .first<PageMeta>();
  } catch {
    // Table may not exist yet.
  }

  if (!item) {
    throw new Response("Page not found", { status: 404 });
  }

  return data({ page: item });
}

export default function PagePreview({ loaderData }: Route.ComponentProps) {
  const { page } = loaderData;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <a href="/" className={styles.back}>← Back to gallery</a>
        <h1 className={styles.title}>{page.name}</h1>
        <p className={styles.description}>{page.description}</p>
      </header>

      <section className={styles.preview}>
        <h2 className={styles.sectionLabel}>Page Preview</h2>
        <div className={styles.previewCanvas}>
          {/* Full page composition goes here.
              Import components and arrange them as the page layout. */}
          <Card title="Sample Card" description="This page renders composed components." badge="Demo" />
          <div className={styles.actions}>
            <Button variant="primary">Get Started</Button>
            <Button variant="ghost">Learn More</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
