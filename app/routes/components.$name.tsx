import type { Route } from "./+types/components.$name";
import { data } from "react-router";
import { Button, Card, Input, Badge, Alert, Container, Stack, Grid, Avatar, Hero, Section, Tag } from "~/components";
import styles from "~/routes/components.$name.module.css";

type ComponentMeta = {
  name: string;
  slug: string;
  description: string;
  content: string;
};

export async function loader({ context, params }: Route.LoaderArgs) {
  const env = context.cloudflare.env;
  const slug = params.name;

  let item: ComponentMeta | null = null;

  try {
    item = await env.DB.prepare(
      `SELECT name, slug, description, content FROM components WHERE slug = ?`
    )
      .bind(slug)
      .first<ComponentMeta>();
  } catch {
    // Table may not exist yet.
  }

  if (!item) {
    throw new Response("Component not found", { status: 404 });
  }

  return data({ component: item });
}

// Each component renders its own preview block.
const previews: Record<string, React.ReactNode> = {
  button: (
    <Stack direction="row" gap="md" align="center">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="primary" disabled>Disabled</Button>
    </Stack>
  ),
  card: (
    <Grid columns={3} gap="md">
      <Card title="Default Card" description="A plain card with no link." />
      <Card title="Linked Card" description="Click to navigate." badge="New" href="/" />
      <Card title="With Children" description="Card body content slot.">
        <Badge variant="info">Custom content</Badge>
      </Card>
    </Grid>
  ),
  input: (
    <Stack direction="column" gap="lg" align="stretch">
      <Input label="Email" type="email" placeholder="you@example.com" hint="We'll never share your email." />
      <Input label="Password" type="password" placeholder="••••••••" required />
      <Input label="Username" placeholder="Enter username" error="This username is taken." />
      <Input label="Disabled" placeholder="Can't edit this" disabled />
    </Stack>
  ),
  badge: (
    <Stack direction="row" gap="sm" align="center">
      <Badge variant="default">Default</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="info">Info</Badge>
    </Stack>
  ),
  alert: (
    <Stack direction="column" gap="md" align="stretch">
      <Alert variant="info" title="Heads up">This is an informational alert with a title.</Alert>
      <Alert variant="success" title="Saved!">Your changes have been saved successfully.</Alert>
      <Alert variant="warning" title="Check your input">Some fields need attention before proceeding.</Alert>
      <Alert variant="error" title="Something went wrong">The request failed. Please try again.</Alert>
    </Stack>
  ),
  container: (
    <Stack direction="column" gap="md" align="stretch">
      <div className={styles.demoBox}><Container size="sm"><code>sm — 640px</code></Container></div>
      <div className={styles.demoBox}><Container size="md"><code>md — 768px</code></Container></div>
      <div className={styles.demoBox}><Container size="lg"><code>lg — 1024px</code></Container></div>
      <div className={styles.demoBox}><Container size="xl"><code>xl — 1200px</code></Container></div>
    </Stack>
  ),
  stack: (
    <Stack direction="column" gap="lg" align="stretch">
      <div>
        <p className={styles.previewLabel}>Row — gap sm</p>
        <Stack direction="row" gap="sm"><div className={styles.demoBox}>A</div><div className={styles.demoBox}>B</div><div className={styles.demoBox}>C</div></Stack>
      </div>
      <div>
        <p className={styles.previewLabel}>Column — gap lg</p>
        <Stack direction="column" gap="lg"><div className={styles.demoBox}>A</div><div className={styles.demoBox}>B</div><div className={styles.demoBox}>C</div></Stack>
      </div>
    </Stack>
  ),
  grid: (
    <Stack direction="column" gap="lg" align="stretch">
      <div><p className={styles.previewLabel}>2 columns</p><Grid columns={2} gap="md"><div className={styles.demoBox}>1</div><div className={styles.demoBox}>2</div><div className={styles.demoBox}>3</div><div className={styles.demoBox}>4</div></Grid></div>
      <div><p className={styles.previewLabel}>3 columns</p><Grid columns={3} gap="md"><div className={styles.demoBox}>1</div><div className={styles.demoBox}>2</div><div className={styles.demoBox}>3</div><div className={styles.demoBox}>4</div><div className={styles.demoBox}>5</div><div className={styles.demoBox}>6</div></Grid></div>
      <div><p className={styles.previewLabel}>4 columns</p><Grid columns={4} gap="sm"><div className={styles.demoBox}>1</div><div className={styles.demoBox}>2</div><div className={styles.demoBox}>3</div><div className={styles.demoBox}>4</div></Grid></div>
    </Stack>
  ),
  avatar: (
    <Stack direction="row" gap="lg" align="center">
      <Avatar name="Jane Doe" size="sm" />
      <Avatar name="John Smith" size="md" />
      <Avatar name="Alice Brown" size="lg" />
      <Avatar name="Bob Wilson" size="xl" />
      <Avatar size="lg" />
    </Stack>
  ),
  hero: (
    <Hero title="Build something great" subtitle="A centered hero section with a title, subtitle, and action buttons — perfect for landing pages.">
      <Button variant="primary">Get Started</Button>
      <Button variant="ghost">Learn More</Button>
    </Hero>
  ),
  section: (
    <Container size="lg">
      <Section title="Features" description="This section has a title and description.">
        <Grid columns={3} gap="md">
          <Card title="Fast" description="Edge-rendered for instant load." />
          <Card title="Secure" description="Built on Cloudflare's network." />
          <Card title="Scalable" description="Grows with your needs." />
        </Grid>
      </Section>
      <Section title="Get Started" description="Ready to begin?">
        <Button variant="primary">Sign Up</Button>
      </Section>
    </Container>
  ),
  tag: (
    <Stack direction="row" gap="sm" align="center">
      <Tag label="React" />
      <Tag label="TypeScript" />
      <Tag label="Cloudflare" />
      <Tag label="Workers" onRemove={() => {}} />
      <Tag label="D1" onRemove={() => {}} />
    </Stack>
  ),
};

export default function ComponentPreview({ loaderData }: Route.ComponentProps) {
  const { component } = loaderData;
  const preview = previews[component.slug];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <a href="/" className={styles.back}>← Back to gallery</a>
        <h1 className={styles.title}>{component.name}</h1>
        <p className={styles.description}>{component.description}</p>
      </header>

      <section className={styles.preview}>
        <h2 className={styles.sectionLabel}>Preview</h2>
        <div className={styles.previewCanvas}>
          {preview || <p className={styles.empty}>No preview available for this component yet.</p>}
        </div>
      </section>

      <section className={styles.metadata}>
        <h2 className={styles.sectionLabel}>Details</h2>
        <dl className={styles.metaList}>
          <div className={styles.metaRow}>
            <dt>Slug</dt>
            <dd><code>{component.slug}</code></dd>
          </div>
          <div className={styles.metaRow}>
            <dt>Description</dt>
            <dd>{component.description}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
