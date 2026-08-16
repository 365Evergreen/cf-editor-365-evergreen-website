import styles from "./Avatar.module.css";

type AvatarProps = {
  src?: string;
  alt?: string;
  name?: string;
  size?: "sm" | "md" | "lg" | "xl";
};

export function Avatar({ src, alt, name, size = "md" }: AvatarProps) {
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "";

  return (
    <div className={`${styles.avatar} ${styles[size]}`}>
      {src ? (
        <img src={src} alt={alt || name || "Avatar"} className={styles.image} />
      ) : (
        <span className={styles.fallback}>{initials || "?"}</span>
      )}
    </div>
  );
}
