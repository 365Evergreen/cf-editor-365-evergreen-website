import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("components/:name", "routes/components.$name.tsx"),
  route("pages/:name", "routes/pages.$name.tsx"),
  route("media/*", "routes/media.$.tsx"),
  route("admin", "routes/admin.tsx", [
    index("routes/admin._index.tsx"),
    route("upload", "routes/admin.upload.tsx"),
    route("pages", "routes/admin.pages._index.tsx"),
    route("pages/new", "routes/admin.pages.new.tsx"),
    route("pages/:slug/edit", "routes/admin.pages.$slug.edit.tsx"),
    route("posts", "routes/admin.posts._index.tsx"),
    route("posts/new", "routes/admin.posts.new.tsx"),
    route("posts/:slug/edit", "routes/admin.posts.$slug.edit.tsx"),
    route("categories", "routes/admin.categories._index.tsx"),
    route("tags", "routes/admin.tags._index.tsx"),
  ]),
] satisfies RouteConfig;
