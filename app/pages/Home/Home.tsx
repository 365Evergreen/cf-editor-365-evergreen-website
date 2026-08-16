import { Card, Button } from "~/components";
import styles from "./Home.module.css";

type GalleryItem = {
  name: string;
  slug: string;
  type: "component" | "page";
  description: string;
};

type HomeProps = {
  components: GalleryItem[];
  pages: GalleryItem[];
};

export function Home({ components, pages }: HomeProps) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>365evergreen Editor</h1>
        <p className={styles.subtitle}>
          Component &amp; page gallery for{" "}
          <a href="https://365evergreen.com">365evergreen.com</a>
        </p>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Components</h2>
          <span className={styles.count}>{components.length}</span>
        </div>
        {components.length > 0 ? (
          <div className={styles.grid}>
            {components.map((item) => (
              <Card
                key={item.slug}
                title={item.name}
                description={item.description}
                badge="Component"
                href={`/components/${item.slug}`}
              />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>No components yet.</p>
        )}
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Pages</h2>
          <span className={styles.count}>{pages.length}</span>
        </div>
        {pages.length > 0 ? (
          <div className={styles.grid}>
            {pages.map((item) => (
              <Card
                key={item.slug}
                title={item.name}
                description={item.description}
                badge="Page"
                href={`/pages/${item.slug}`}
              />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>No pages yet.</p>
        )}
      </section>

      <footer className={styles.footer}>
        <Button variant="ghost" size="sm">
          Powered by Cloudflare Workers
        </Button>
      </footer>
    </div>
  );
}
