import type { Route } from "./+types/admin.tags._index";
import { data, redirect } from "react-router";
import { Button, Badge, Input } from "~/components";
import styles from "~/routes/admin.tags._index.module.css";

type TagRow = { id: number; name: string; slug: string; post_count: number };

export async function loader({ context }: Route.LoaderArgs) {
  const env = context.cloudflare.env;
  let tags: TagRow[] = [];
  try {
    const result = await env.DB.prepare(
      `SELECT t.id, t.name, t.slug, COUNT(pt.post_id) as post_count
       FROM tags t
       LEFT JOIN post_tags pt ON t.id = pt.tag_id
       GROUP BY t.id
       ORDER BY t.name`
    ).all<TagRow>();
    tags = result.results;
  } catch { }
  return data({ tags });
}

export async function action({ context, request }: Route.ActionArgs) {
  const env = context.cloudflare.env;
  const formData = await request.formData();
  const intent = formData.get("intent") as string;

  if (intent === "create") {
    const name = formData.get("name") as string;
    const slug = (formData.get("slug") as string) || name.toLowerCase().replace(/\s+/g, "-");
    try {
      await env.DB.prepare("INSERT INTO tags (name, slug) VALUES (?, ?)").bind(name, slug).run();
    } catch {
      return data({ error: "Failed to create tag. Slug may already exist." }, { status: 400 });
    }
  } else if (intent === "delete") {
    const id = Number(formData.get("id"));
    await env.DB.prepare("DELETE FROM tags WHERE id = ?").bind(id).run();
  }
  return redirect("/admin/tags");
}

export default function AdminTags({ loaderData }: Route.ComponentProps) {
  const { tags } = loaderData;
  return (
    <div className={styles.container}>
      <div className={styles.header}><h1 className={styles.title}>Tags</h1></div>
      <form method="post" className={styles.createForm}>
        <input type="hidden" name="intent" value="create" />
        <div className={styles.createRow}>
          <Input name="name" placeholder="Tag name" required />
          <Input name="slug" placeholder="slug (optional)" hint="Auto-generated from name if blank" />
          <Button type="submit" variant="primary">Add Tag</Button>
        </div>
      </form>
      {tags.length > 0 ? (
        <table className={styles.table}>
          <thead><tr><th>Name</th><th>Slug</th><th>Posts</th><th>Actions</th></tr></thead>
          <tbody>
            {tags.map((tag) => (
              <tr key={tag.id}>
                <td className={styles.nameCell}>{tag.name}</td>
                <td><code>{tag.slug}</code></td>
                <td><Badge variant={tag.post_count > 0 ? "info" : "default"}>{tag.post_count}</Badge></td>
                <td>
                  <form method="post" className={styles.deleteForm}>
                    <input type="hidden" name="intent" value="delete" />
                    <input type="hidden" name="id" value={tag.id} />
                    <button type="submit" className={styles.deleteBtn} onClick={(e) => { if (!confirm(`Delete "${tag.name}"? This removes it from all posts.`)) { e.preventDefault(); } }}>Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className={styles.empty}>No tags yet. Add one above.</p>
      )}
    </div>
  );
}
