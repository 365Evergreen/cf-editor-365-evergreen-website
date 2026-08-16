import styles from "./Alert.module.css";

type AlertProps = {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
};

export function Alert({ variant = "info", title, children }: AlertProps) {
  return (
    <div className={`${styles.alert} ${styles[variant]}`}>
      {title && <p className={styles.title}>{title}</p>}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
