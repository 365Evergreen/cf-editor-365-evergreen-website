import type { Route } from "./+types/admin.categories._index";
import { data, redirect } from "react-router";
import { Button, Badge, Input } from "~/components";
import styles from "~/routes/admin.categories._index.module.css";

type CategoryRow = { id: number; name: string; slug: string; post_count: number };

export async function loader({ context }: Route.LoaderArgs) {
  const env = context.cloudflare.env;
  let categories: CategoryRow[] = [];
  try {
    const result = await env.DB.prepare(
      `SELECT c.id, c.name, c.slug, COUNT(pc.post_id) as post_count
       FROM categories c
       LEFT JOIN post_categories pc ON c.id = pc.category_id
       GROUP BY c.id
       ORDER BY c.name`
    ).all<CategoryRow>();
    categories = result.results;
  } catch { }
  return data({ categories });
}

export async function action({ context, request }: Route.ActionArgs) {
  const env = context.cloudflare.env;
  const formData = await request.formData();
  const intent = formData.get("intent") as string;

  if (intent === "create") {
    const name = formData.get("name") as string;
    const slug = (formData.get("slug") as string) || name.toLowerCase().replace(/\s+/g, "-");
    try {
      await env.DB.prepare("INSERT INTO categories (name, slug) VALUES (?, ?)").bind(name, slug).run();
    } catch {
      return data({ error: "Failed to create category. Slug may already exist." }, { status: 400 });
    }
  } else if (intent === "delete") {
    const id = Number(formData.get("id"));
    await env.DB.prepare("DELETE FROM categories WHERE id = ?").bind(id).run();
  }
  return redirect("/admin/categories");
}

export default function AdminCategories({ loaderData }: Route.ComponentProps) {
  const { categories } = loaderData;
  return (
    <div className={styles.container}>
      <div className={styles.header}><h1 className={styles.title}>Categories</h1></div>
      <form method="post" className={styles.createForm}>
        <input type="hidden" name="intent" value="create" />
        <div className={styles.createRow}>
          <Input name="name" placeholder="Category name" required />
          <Input name="slug" placeholder="slug (optional)" hint="Auto-generated from name if blank" />
          <Button type="submit" variant="primary">Add Category</Button>
        </div>
      </form>
      {categories.length > 0 ? (
        <table className={styles.table}>
          <thead><tr><th>Name</th><th>Slug</th><th>Posts</th><th>Actions</th></tr></thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className={styles.nameCell}>{cat.name}</td>
                <td><code>{cat.slug}</code></td>
                <td><Badge variant={cat.post_count > 0 ? "info" : "default"}>{cat.post_count}</Badge></td>
                <td>
                  <form method="post" className={styles.deleteForm}>
                    <input type="hidden" name="intent" value="delete" />
                    <input type="hidden" name="id" value={cat.id} />
                    <button type="submit" className={styles.deleteBtn} onClick={(e) => { if (!confirm(`Delete "${cat.name}"? This removes it from all posts.`)) { e.preventDefault(); } }}>Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className={styles.empty}>No categories yet. Add one above.</p>
      )}
    </div>
  );
}
