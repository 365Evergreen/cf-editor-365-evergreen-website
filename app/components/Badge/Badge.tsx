import styles from "./Badge.module.css";

type BadgeProps = {
  variant?: "default" | "success" | "warning" | "error" | "info";
  children: React.ReactNode;
};

export function Badge({ variant = "default", children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]}`}>
      {children}
    </span>
  );
}
